
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers':
        'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!
const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const appUrl = Deno.env.get('APP_URL')!

function jsonResponse(data: unknown, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
        },
    })
}

function validateUser(values: Record<string, unknown>) {
    const full_name =
        typeof values.full_name === 'string'
            ? values.full_name.trim()
            : ''

    const email =
        typeof values.email === 'string'
            ? values.email.trim().toLowerCase()
            : ''

    if (!full_name || full_name.length < 2 || full_name.length > 100) {
        throw new Error('Please provide a valid full name.')
    }

    if (
        !email ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        throw new Error('Please provide a valid email address.')
    }

    if (typeof values.is_admin !== 'boolean') {
        throw new Error('Invalid account role.')
    }

    return {
        full_name,
        email,
        is_admin: values.is_admin,
    }
}

async function main(req: Request): Promise<Response> {
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    if (req.method !== 'POST') {
        return jsonResponse(
            { error: 'Method not allowed.' },
            405
        )
    }

    const authorization = req.headers.get('Authorization')

    if (!authorization?.startsWith('Bearer ')) {
        return jsonResponse(
            { error: 'Authentication required.' },
            401
        )
    }

    try {
        if (!supabaseUrl || !anonKey || !serviceKey || !appUrl) {
            throw new Error('Server configuration is incomplete.')
        }

        const accessToken = authorization.substring(7)

        const authClient = createClient(
            supabaseUrl,
            anonKey,
            {
                auth: {
                    persistSession: false,
                    autoRefreshToken: false,
                },
            }
        )

        const {
            data: { user },
            error: authError,
        } = await authClient.auth.getUser(accessToken)

        if (authError || !user) {
            return jsonResponse(
                { error: 'Invalid or expired session.' },
                401
            )
        }

        const adminClient = createClient(
            supabaseUrl,
            serviceKey,
            {
                auth: {
                    persistSession: false,
                    autoRefreshToken: false,
                },
            }
        )

        const { data: profile, error: profileError } =
            await adminClient
                .from('ems-users')
                .select('id, is_admin')
                .eq('id', user.id)
                .maybeSingle()

        if (profileError) throw profileError

        if (!profile || profile.is_admin !== true) {
            return jsonResponse(
                { error: 'Administrator access required.' },
                403
            )
        }

        const body = await req.json()

        if (body.action === 'update_role') {
            const targetUserId = body.user_id
            const isAdmin = body.is_admin

            if (
                typeof targetUserId !== 'string' ||
                !targetUserId.trim() ||
                typeof isAdmin !== 'boolean'
            ) {
                return jsonResponse(
                    { error: 'Invalid user ID or account role.' },
                    400
                )
            }

            if (targetUserId === user.id) {
                return jsonResponse(
                    { error: 'You cannot change your own account role.' },
                    403
                )
            }

            const { data: targetUser, error: targetError } =
                await adminClient
                    .from('ems-users')
                    .select('id, is_admin')
                    .eq('id', targetUserId)
                    .maybeSingle()

            if (targetError) throw targetError

            if (!targetUser) {
                return jsonResponse(
                    { error: 'User account not found.' },
                    404
                )
            }

            if (targetUser.is_admin === true && isAdmin === false) {
                const { count, error: countError } =
                    await adminClient
                        .from('ems-users')
                        .select('id', {
                            count: 'exact',
                            head: true,
                        })
                        .eq('is_admin', true)

                if (countError) throw countError

                if ((count ?? 0) <= 1) {
                    return jsonResponse(
                        { error: 'At least one administrator must remain.' },
                        400
                    )
                }
            }

            const { data: updatedUser, error: updateError } =
                await adminClient
                    .from('ems-users')
                    .update({ is_admin: isAdmin })
                    .eq('id', targetUserId)
                    .select('id, full_name, email, is_admin')
                    .single()

            if (updateError) throw updateError

            return jsonResponse({
                success: true,
                message: 'User role updated successfully.',
                user: updatedUser,
            })
        }

        if (body.action !== 'create') {
            return jsonResponse(
                { error: 'Unknown action.' },
                400
            )
        }

        const values = validateUser(body.values ?? {})

        const redirectUrl =
            `${appUrl.replace(/\/+$/, '')}/setup-account`

        const { data: inviteData, error: inviteError } =
            await adminClient.auth.admin.generateLink({
                type: 'invite',
                email: values.email,
                options: {
                    data: {
                        full_name: values.full_name,
                    },
                    redirectTo: redirectUrl,
                },
            })

        if (inviteError) {
            console.error('Setup link generation failed:', {
                message: inviteError.message,
                code: inviteError.code,
                status: inviteError.status,
            })

            return jsonResponse(
                {
                    error: inviteError.message,
                    code: inviteError.code,
                },
                inviteError.status || 400
            )
        }

        if (
            !inviteData.user ||
            !inviteData.properties.action_link
        ) {
            throw new Error('Unable to generate account setup link.')
        }

        const newUserId = inviteData.user.id

        const { data: newProfile, error: insertError } =
            await adminClient
                .from('ems-users')
                .insert({
                    id: newUserId,
                    full_name: values.full_name,
                    email: values.email,
                    is_admin: values.is_admin,
                })
                .select('id, full_name, email, is_admin, created_at')
                .single()

        if (insertError) {
            console.error('User profile creation error:', insertError)

            const { error: rollbackError } =
                await adminClient.auth.admin.deleteUser(newUserId)

            if (rollbackError) {
                console.error('Account rollback error:', rollbackError)
            }

            throw new Error('Unable to create the user profile.')
        }

        return jsonResponse({
            success: true,
            message: 'User account created successfully.',
            user: newProfile,
            setup_link: inviteData.properties.action_link,
        })

    } catch (error) {
    console.error('User management error:', error)

    const errorMessage =
        error instanceof Error
            ? error.message
            : typeof error === 'object' &&
                error !== null &&
                'message' in error &&
                typeof error.message === 'string'
                ? error.message
                : JSON.stringify(error)

    return jsonResponse(
        {
            error: errorMessage || 'An unexpected server error occurred.',
        },
        500
    )
}
}

Deno.serve(main)

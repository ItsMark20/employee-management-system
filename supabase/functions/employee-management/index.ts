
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
const encryptionKey = Deno.env.get('PHONE_ENCRYPTION_KEY')!

const encoder = new TextEncoder()
const decoder = new TextDecoder()

function jsonResponse(data: unknown, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
        },
    })
}

function base64Encode(bytes: Uint8Array): string {
    let binary = ''

    for (const byte of bytes) {
        binary += String.fromCharCode(byte)
    }

    return btoa(binary)
}

function base64Decode(value: string): Uint8Array {
    return Uint8Array.from(atob(value), (char) =>
        char.charCodeAt(0)
    )
}

async function getEncryptionCryptoKey(): Promise<CryptoKey> {
    const rawKey = base64Decode(encryptionKey)

    if (rawKey.length !== 32) {
        throw new Error('Invalid phone encryption key.')
    }

    return crypto.subtle.importKey(
        'raw',
        rawKey,
        { name: 'AES-GCM' },
        false,
        ['encrypt', 'decrypt']
    )
}

async function encryptPhone(phone: string): Promise<string> {
    const key = await getEncryptionCryptoKey()
    const iv = crypto.getRandomValues(new Uint8Array(12))

    const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        key,
        encoder.encode(phone)
    )

    const combined = new Uint8Array(
        iv.length + encrypted.byteLength
    )

    combined.set(iv)
    combined.set(new Uint8Array(encrypted), iv.length)

    return base64Encode(combined)
}

async function decryptPhone(value: string): Promise<string> {
    const key = await getEncryptionCryptoKey()
    const combined = base64Decode(value)

    if (combined.length <= 12) {
        throw new Error('Invalid encrypted phone data.')
    }

    const iv = combined.slice(0, 12)
    const encrypted = combined.slice(12)

    const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv },
        key,
        encrypted
    )

    return decoder.decode(decrypted)
}

// ADMIN VALIDATION
function validateEmployee(values: Record<string, unknown>) {
    const requiredFields = ['f_name', 'l_name', 'email', 'phone']

    for (const field of requiredFields) {
        if (
            typeof values[field] !== 'string' ||
            !values[field].trim()
        ) {
            throw new Error(`${field} is required.`)
        }
    }

    if (
        typeof values.email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
        throw new Error('Please provide a valid email address.')
    }

    if (
        typeof values.phone !== 'string' ||
        !/^09\d{9}$/.test(values.phone.trim())
    ) {
        throw new Error('Please provide a valid phone number.')
    }

    const allowedFields = [
        'f_name',
        'm_name',
        'l_name',
        'ext_name',
        'email',
        'phone',
    ]

    const result: Record<string, string> = {}

    for (const field of allowedFields) {
        const value = values[field]

        result[field] =
            typeof value === 'string' ? value.trim() : ''
    }

    return result
}

// REGULAR USER VALIDATION
function validateEmployeeNames(values: Record<string, unknown>) {
    const requiredFields = ['f_name', 'l_name']

    for (const field of requiredFields) {
        if (
            typeof values[field] !== 'string' ||
            !values[field].trim()
        ) {
            throw new Error(`${field} is required.`)
        }
    }

    const allowedFields = [
        'f_name',
        'm_name',
        'l_name',
        'ext_name',
    ]

    const result: Record<string, string> = {}

    for (const field of allowedFields) {
        const value = values[field]

        result[field] =
            typeof value === 'string' ? value.trim() : ''
    }

    return result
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
        if (
            !supabaseUrl ||
            !anonKey ||
            !serviceKey ||
            !encryptionKey
        ) {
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

        if (!profile) {
            return jsonResponse(
                { error: 'Employee profile not found.' },
                403
            )
        }

        const isAdmin = profile.is_admin === true
        const body = await req.json()
        const action = body.action

        // LIST EMPLOYEES
        if (action === 'list') {
            if (!isAdmin) {
                const { data, error } = await adminClient
                    .from('ems_employee_directory')
                    .select('*')
                    .order('f_name', { ascending: true })

                if (error) throw error

                return jsonResponse({
                    employees: data ?? [],
                    isAdmin: false,
                })
            }

            const { data, error } = await adminClient
                .from('ems-employees')
                .select(
                    'id, f_name, m_name, l_name, ext_name, email, phone_encrypted, created_at'
                )
                .order('f_name', { ascending: true })

            if (error) throw error

            const employees = await Promise.all(
                (data ?? []).map(async (employee) => ({
                    id: employee.id,
                    f_name: employee.f_name,
                    m_name: employee.m_name,
                    l_name: employee.l_name,
                    ext_name: employee.ext_name,
                    email: employee.email,
                    phone: employee.phone_encrypted
                        ? await decryptPhone(employee.phone_encrypted)
                        : '',
                    created_at: employee.created_at,
                }))
            )

            return jsonResponse({
                employees,
                isAdmin: true,
            })
        }

        // DELETE EMPLOYEE - ADMIN ONLY
        if (action === 'delete') {
            if (!isAdmin) {
                return jsonResponse(
                    { error: 'Administrator access required to delete employees.' },
                    403
                )
            }

            const id = body.id

            if (typeof id !== 'string' || !id) {
                throw new Error('Employee ID is required.')
            }

            const { data, error } = await adminClient
                .from('ems-employees')
                .delete()
                .eq('id', id)
                .select('id')
                .maybeSingle()

            if (error) throw error

            if (!data) {
                return jsonResponse(
                    { error: 'Employee not found.' },
                    404
                )
            }

            return jsonResponse({ success: true })
        }

        // CREATE EMPLOYEE
        if (action === 'create') {
            if (!isAdmin) {
                // Regular Users can only submit employee names.
                const values = validateEmployeeNames(
                    body.values ?? {}
                )

                const { data, error } = await adminClient
                    .from('ems-employees')
                    .insert(values)
                    .select(
                        'id, f_name, m_name, l_name, ext_name, created_at'
                    )
                    .single()

                if (error) throw error

                return jsonResponse({
                    employee: data,
                    isAdmin: false,
                })
            }

            // Admins can submit complete employee information.
            const values = validateEmployee(body.values ?? {})
            const encryptedPhone = await encryptPhone(values.phone)

            const { data, error } = await adminClient
                .from('ems-employees')
                .insert({
                    ...values,
                    phone: '[encrypted]',
                    phone_encrypted: encryptedPhone,
                })
                .select(
                    'id, f_name, m_name, l_name, ext_name, email, phone_encrypted, created_at'
                )
                .single()

            if (error) throw error

            return jsonResponse({
                employee: {
                    id: data.id,
                    f_name: data.f_name,
                    m_name: data.m_name,
                    l_name: data.l_name,
                    ext_name: data.ext_name,
                    email: data.email,
                    phone: values.phone,
                    created_at: data.created_at,
                },
                isAdmin: true,
            })
        }

        // UPDATE EMPLOYEE
        if (action === 'update') {
            const id = body.id

            if (typeof id !== 'string' || !id) {
                throw new Error('Employee ID is required.')
            }

            if (!isAdmin) {
                // Regular Users can only update employee names.
                const values = validateEmployeeNames(
                    body.values ?? {}
                )

                const { data, error } = await adminClient
                    .from('ems-employees')
                    .update(values)
                    .eq('id', id)
                    .select(
                        'id, f_name, m_name, l_name, ext_name, created_at'
                    )
                    .maybeSingle()

                if (error) throw error

                if (!data) {
                    return jsonResponse(
                        { error: 'Employee not found.' },
                        404
                    )
                }

                return jsonResponse({
                    employee: data,
                    isAdmin: false,
                })
            }

            // Admins can update all employee information.
            const values = validateEmployee(body.values ?? {})
            const encryptedPhone = await encryptPhone(values.phone)

            const { data, error } = await adminClient
                .from('ems-employees')
                .update({
                    ...values,
                    phone: '[encrypted]',
                    phone_encrypted: encryptedPhone,
                })
                .eq('id', id)
                .select(
                    'id, f_name, m_name, l_name, ext_name, email, created_at'
                )
                .maybeSingle()

            if (error) throw error

            if (!data) {
                return jsonResponse(
                    { error: 'Employee not found.' },
                    404
                )
            }

            return jsonResponse({
                employee: {
                    ...data,
                    phone: values.phone,
                },
                isAdmin: true,
            })
        }

        return jsonResponse(
            { error: 'Unknown action.' },
            400
        )

    } catch (error) {
        console.error('Employee management error:', error)

        return jsonResponse(
            {
                error: error instanceof Error
                    ? error.message
                    : 'An unexpected server error occurred.',
            },
            500
        )
    }
}

Deno.serve(main)

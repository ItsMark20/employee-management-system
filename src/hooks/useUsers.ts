
import { useCallback, useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'

import { supabase } from '@/lib/supabase'
import { type AppUser, type UserFormValues } from '@/types/user'
import { notifyTransaction } from '@/utils/notify'

const sortByFullName = (list: AppUser[]) =>
    [...list].sort((a, b) => a.full_name.localeCompare(b.full_name))

export function useUsers() {
    const [users, setUsers] = useState<AppUser[]>([])
    const [loading, setLoading] = useState(true)

    const fetchUsers = useCallback(async () => {
        setLoading(true)

        try {
            const { data, error } = await supabase
                .from('ems-users')
                .select('*')
                .order('full_name', { ascending: true })

            if (error) throw error

            if (data) {
                setUsers(sortByFullName(data as AppUser[]))
            }
        } catch (error) {
            console.error('Failed to fetch users:', error)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        let active = true

        const loadUsers = async () => {
            try {
                const { data, error } = await supabase
                    .from('ems-users')
                    .select('*')
                    .order('full_name', { ascending: true })

                if (!active) return

                if (error) throw error

                if (data) {
                    setUsers(sortByFullName(data as AppUser[]))
                }
            } catch (error) {
                if (active) {
                    console.error('Failed to fetch users:', error)
                }
            } finally {
                if (active) {
                    setLoading(false)
                }
            }
        }

        loadUsers()

        return () => {
            active = false
        }
    }, [])

    const addUser = async (values: UserFormValues): Promise<string> => {
        try {
            const { data: sessionData } = await supabase.auth.getSession()
            const session: Session | null = sessionData.session

            if (!session) {
                throw new Error(
                    'Your session has expired. Please log in again.'
                )
            }

            const response = await fetch(
                `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/user-management`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
                        Authorization: `Bearer ${session.access_token}`,
                    },
                    body: JSON.stringify({
                        action: 'create',
                        values,
                    }),
                }
            )

            const result = await response.json()

            if (!response.ok) {
                throw new Error(
                    result.error || 'Failed to create user account.'
                )
            }

            if (
                typeof result.setup_link !== 'string' ||
                !result.setup_link
            ) {
                throw new Error(
                    'Account created, but the setup link was not returned. Contact your administrator.'
                )
            }

            await fetchUsers()

            notifyTransaction(
                true,
                'User created',
                'Failed to create user account'
            )

            return result.setup_link

        } catch (error) {
            console.error('Add user error:', error)

            notifyTransaction(
                false,
                'User creation failed',
                error instanceof Error
                    ? error.message
                    : 'Failed to create user account'
            )

            throw error
        }
    }

    const updateUserRole = async (
        userId: string,
        isAdmin: boolean
    ): Promise<void> => {
        try {
            const { data: sessionData } = await supabase.auth.getSession()
            const session: Session | null = sessionData.session

            if (!session) {
                throw new Error(
                    'Your session has expired. Please log in again.'
                )
            }

            const response = await fetch(
                `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/user-management`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
                        Authorization: `Bearer ${session.access_token}`,
                    },
                    body: JSON.stringify({
                        action: 'update_role',
                        user_id: userId,
                        is_admin: isAdmin,
                    }),
                }
            )

            const result = await response.json()

            if (!response.ok) {
                throw new Error(
                    result.error || 'Failed to update user role.'
                )
            }

            await fetchUsers()

            notifyTransaction(
                true,
                'User role updated',
                'Failed to update user role'
            )
        } catch (error) {
            console.error('Update user role error:', error)

            notifyTransaction(
                false,
                'Role update failed',
                error instanceof Error
                    ? error.message
                    : 'Failed to update user role'
            )

            throw error
        }
    }

    return {
        users,
        loading,
        addUser,
        updateUserRole,
        refreshUsers: fetchUsers,
    }
}

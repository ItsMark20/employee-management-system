
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react'

import type { Session, User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import type { AppUser } from '@/types/user'

interface AuthContextType {
    session: Session | null
    user: User | null
    profile: AppUser | null
    loading: boolean
    profileLoading: boolean
    signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [session, setSession] = useState<Session | null>(null)
    const [profile, setProfile] = useState<AppUser | null>(null)
    const [loading, setLoading] = useState(true)
    const [profileLoading, setProfileLoading] = useState(false)

    useEffect(() => {
        let mounted = true

        const initializeAuth = async () => {
            const { data, error } = await supabase.auth.getSession()

            if (!mounted) return

            if (error) {
                console.error(error.message)
            }

            setSession(data.session)
            setLoading(false)
        }

        initializeAuth()

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, newSession) => {
            setSession(newSession)
            setLoading(false)
        })

        return () => {
            mounted = false
            subscription.unsubscribe()
        }
    }, [])

    const user = session?.user ?? null

    useEffect(() => {
        let mounted = true

        const loadProfile = async () => {
            if (!user) {
                setProfile(null)
                setProfileLoading(false)
                return
            }

            setProfileLoading(true)

            const { data, error } = await supabase
                .from('ems-users')
                .select('id, full_name, email, is_admin')
                .eq('id', user.id)
                .maybeSingle()

            if (!mounted) return

            if (error) {
                console.error('Profile error:', error.message)
                setProfile(null)
            } else {
                setProfile(data as AppUser | null)
            }

            setProfileLoading(false)
        }

        loadProfile()

        return () => {
            mounted = false
        }
    }, [user?.id])

    const signOut = async () => {
        const { error } = await supabase.auth.signOut()

        if (error) throw error

        setProfile(null)
    }

    return (
        <AuthContext.Provider
            value={{
                session,
                user,
                profile,
                loading,
                profileLoading,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider')
    }

    return context
}

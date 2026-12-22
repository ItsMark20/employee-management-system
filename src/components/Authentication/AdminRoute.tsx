
import { Navigate, Outlet } from 'react-router-dom'
import { Center, Spinner, Text, VStack } from '@chakra-ui/react'
import { useAuth } from '@/contexts/AuthContext'

export default function AdminRoute() {
    const { profile, profileLoading, loading } = useAuth()

    if (loading || profileLoading) {
        return (
            <Center minH="100vh">
                <VStack gap={3}>
                    <Spinner size="xl" color="#713343" />
                    <Text color="fg.muted">
                        Verifying administrator access...
                    </Text>
                </VStack>
            </Center>
        )
    }

    if (!profile?.is_admin) {
        return <Navigate to="/dashboard" replace />
    }

    return <Outlet />
}

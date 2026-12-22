import { Navigate, Outlet } from 'react-router-dom'
import { Center, Spinner, Text, VStack } from '@chakra-ui/react'
import { useAuth } from '@/contexts/AuthContext'

export default function ProtectedRoute() {
    const { user, loading } = useAuth()

    if (loading) {
        return (
            <Center minH="100vh">
                <VStack gap={3}>
                    <Spinner size="xl" color="red.700" />
                    <Text color="fg.muted">Checking authentication...</Text>
                </VStack>
            </Center>
        )
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}

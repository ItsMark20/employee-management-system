
import { Box, Flex } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'
import Header from '@/components/Layout/Header'

export default function ProtectedLayout() {
    return (
        <Flex
            direction="column"
            minH="100vh"
            w="100%"
            bg="linear-gradient(135deg, #241018 0%, #351820 55%, #492431 100%)"
        >
            <Header />

            <Box
                as="main"
                flex="1"
                w="100%"
                maxW="1600px"
                mx="auto"
                px={{ base: 4, md: 6, lg: 8 }}
                py={{ base: 5, md: 7 }}
                color="#F7EEE9"
            >
                <Outlet />
            </Box>
        </Flex>
    )
}

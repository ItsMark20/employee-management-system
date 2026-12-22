
import { Box, Button, Flex, HStack, Text } from '@chakra-ui/react'
import { BiLogOut } from 'react-icons/bi'
import {
    LuBuilding2,
    LuChevronRight,
    LuLayoutDashboard,
    LuUsers,
    LuUserRound,
} from 'react-icons/lu'
import { useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'

const NAV_ITEMS = [
    {
        label: 'Dashboard',
        path: '/dashboard',
        icon: LuLayoutDashboard,
    },
    {
        label: 'Employees',
        path: '/employees',
        icon: LuUsers,
    },
    {
        label: 'Users',
        path: '/users',
        icon: LuUserRound,
    },
]

export default function Header() {
    const navigate = useNavigate()
    const { pathname } = useLocation()

    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut()

        if (error) {
            console.error('Logout failed:', error.message)
            return
        }

        navigate('/login', { replace: true })
    }

    return (
        <Box
            as="header"
            w="100%"
            bg="#1D1018"
            borderBottom="1px solid"
            borderColor="#594149"
            position="sticky"
            top="0"
            zIndex="100"
            boxShadow="0 8px 30px rgba(0, 0, 0, 0.18)"
        >
            {/* Decorative top accent */}
            <Box
                h="2px"
                w="100%"
                bg="linear-gradient(90deg, transparent 0%, #713343 25%, #DDAF9F 50%, #713343 75%, transparent 100%)"
            />

            <Flex
                maxW="1600px"
                mx="auto"
                minH={{ base: '4.5rem', md: '5rem' }}
                px={{ base: 3, md: 6, lg: 8 }}
                align="center"
                justify="space-between"
                gap={{ base: 2, md: 5 }}
            >
                {/* EMS BRANDING */}
                <HStack
                    gap={3}
                    flexShrink={0}
                    cursor="pointer"
                    onClick={() => navigate('/dashboard')}
                    role="button"
                >
                    <Box position="relative">
                        <Flex
                            boxSize={{ base: '40px', md: '44px' }}
                            align="center"
                            justify="center"
                            bg="linear-gradient(145deg, #713343, #3D2930)"
                            border="1px solid"
                            borderColor="#8A5361"
                            borderRadius="xl"
                            color="#DDAF9F"
                            boxShadow="0 4px 15px rgba(113, 51, 67, 0.3)"
                            transition="all 0.25s ease"
                            _hover={{
                                transform: 'translateY(-2px)',
                                boxShadow: '0 6px 20px rgba(221, 175, 159, 0.2)',
                            }}
                        >
                            <LuBuilding2 size={21} />
                        </Flex>

                        <Box
                            position="absolute"
                            w="8px"
                            h="8px"
                            bg="#DDAF9F"
                            borderRadius="full"
                            border="2px solid #1D1018"
                            bottom="-1px"
                            right="-1px"
                        />
                    </Box>

                    <Box display={{ base: 'none', sm: 'block' }}>
                        <Text
                            color="#F8EDE5"
                            fontSize="md"
                            fontWeight="800"
                            letterSpacing="0.14em"
                            lineHeight="1.2"
                        >
                            EMS
                        </Text>

                        <Text
                            color="#C5B4B0"
                            fontSize="2xs"
                            letterSpacing="0.08em"
                            mt="1"
                        >
                            EMPLOYEE MANAGEMENT
                        </Text>
                    </Box>
                </HStack>

                {/* NAVIGATION */}
                <HStack
                    gap={{ base: 0, md: 2 }}
                    flex="1"
                    justify="center"
                >
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.path
                        const Icon = item.icon

                        return (
                            <Button
                                key={item.path}
                                size="sm"
                                variant="ghost"
                                position="relative"
                                color={isActive ? '#F8EDE5' : '#C5B4B0'}
                                bg={isActive ? '#3D2930' : 'transparent'}
                                fontWeight={isActive ? '700' : '500'}
                                fontSize={{ base: 'xs', md: 'sm' }}
                                px={{ base: 2, md: 4 }}
                                py="5"
                                borderRadius="lg"
                                onClick={() => navigate(item.path)}
                                transition="all 0.25s ease"
                                _hover={{
                                    bg: '#3D2930',
                                    color: '#F8EDE5',
                                    transform: 'translateY(-2px)',
                                }}
                                _active={{
                                    transform: 'scale(0.97)',
                                }}
                                _after={{
                                    content: '""',
                                    position: 'absolute',
                                    bottom: '0',
                                    left: '20%',
                                    width: '60%',
                                    height: '2px',
                                    borderRadius: 'full',
                                    bg: '#DDAF9F',
                                    transform: isActive
                                        ? 'scaleX(1)'
                                        : 'scaleX(0)',
                                    transformOrigin: 'center',
                                    transition: 'transform 0.25s ease',
                                }}
                            >
                                <HStack gap={{ base: 1, md: 2 }}>
                                    <Icon
                                        size={16}
                                        color={isActive ? '#DDAF9F' : 'currentColor'}
                                    />

                                    <Box display={{ base: 'none', sm: 'block' }}>
                                        {item.label}
                                    </Box>
                                </HStack>
                            </Button>
                        )
                    })}
                </HStack>

                {/* LOGOUT */}
                <Button
                    size="sm"
                    variant="outline"
                    border="1px solid"
                    borderColor="#594149"
                    bg="linear-gradient(145deg, #3D2930, #261820)"
                    color="#F8EDE5"
                    borderRadius="lg"
                    px={{ base: 2, md: 4 }}
                    fontSize="xs"
                    fontWeight="600"
                    transition="all 0.25s ease"
                    onClick={handleLogout}
                    _hover={{
                        bg: 'linear-gradient(145deg, #713343, #492431)',
                        borderColor: '#DDAF9F',
                        color: '#F8EDE5',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 5px 16px rgba(113, 51, 67, 0.3)',
                    }}
                    _active={{
                        transform: 'scale(0.97)',
                    }}
                >
                    <BiLogOut size={17} />

                    <Box display={{ base: 'none', sm: 'inline' }}>
                        Log out
                    </Box>

                    <Box display={{ base: 'none', lg: 'inline' }}>
                        <LuChevronRight size={14} />
                    </Box>
                </Button>
            </Flex>
        </Box>
    )
}

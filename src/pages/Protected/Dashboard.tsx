
import { useEffect, useState } from 'react'

import {
    Box,
    Flex,
    Grid,
    GridItem,
    Heading,
    HStack,
    Stack,
    Text,
} from '@chakra-ui/react'

import {
    LuUsers,
    LuUserCog,
    LuShieldCheck,
    LuBuilding2,
    LuArrowUpRight,
    LuSparkles,
} from 'react-icons/lu'

import { supabase } from '@/lib/supabase'

export default function Dashboard() {
    const [systemUsers, setSystemUsers] = useState<number | null>(null)

    
useEffect(() => {
    let active = true

    const fetchSystemUsers = async () => {
        const { data, error } = await supabase.rpc(
            'get_system_users_count'
        )

        if (!active) return

        if (error) {
            console.error('Failed to fetch system users:', error)
            setSystemUsers(null)
            return
        }

        setSystemUsers(Number(data ?? 0))
    }

    fetchSystemUsers()

    return () => {
        active = false
    }
}, [])


    const stats = [
        {
            label: 'Total Employees',
            value: '6',
            description: 'Registered employees',
            icon: LuUsers,
            number: '01',
        },
        {
            label: 'System Users',
            value: systemUsers === null ? '—' : String(systemUsers),
            description: 'Registered accounts',
            icon: LuUserCog,
            number: '02',
        },
        {
            label: 'Access Control',
            value: 'Active',
            description: 'Account protection',
            icon: LuShieldCheck,
            number: '03',
        },
    ]

    return (
        <Stack
            w="100%"
            gap={{ base: '6', md: '8' }}
            color="#F8EDE5"
        >
            {/* PAGE HEADING */}
            <Flex
                justify="space-between"
                align="flex-end"
                flexWrap="wrap"
                gap="3"
            >
                <Box>
                    <HStack gap="2" mb="2">
                        <Box w="22px" h="1px" bg="#DDAF9F" />
                        <Text color="#DDAF9F" fontSize="xs" fontWeight="700" letterSpacing="0.18em">
                            MANAGEMENT OVERVIEW
                        </Text>
                    </HStack>

                    <Heading
                        fontSize={{ base: '2xl', md: '3xl' }}
                        fontWeight="700"
                        letterSpacing="-0.04em"
                        color="#F8EDE5"
                    >
                        Dashboard
                    </Heading>

                    <Text color="#C5B4B0" fontSize="sm" mt="2">
                        Welcome to your Employee Management System.
                    </Text>
                </Box>

                <HStack
                    bg="#3D2930"
                    border="1px solid"
                    borderColor="#594149"
                    borderRadius="full"
                    px="3"
                    py="2"
                    gap="2"
                >
                    <Box
                        boxSize="2"
                        bg="#DDAF9F"
                        borderRadius="full"
                        boxShadow="0 0 8px #DDAF9F"
                    />
                    <Text color="#F2DCCB" fontSize="xs" fontWeight="600">
                        Workspace Active
                    </Text>
                </HStack>
            </Flex>

            {/* WELCOME BANNER */}
            <Box
                position="relative"
                overflow="hidden"
                borderRadius="2xl"
                border="1px solid"
                borderColor="#80515D"
                bg="linear-gradient(115deg, #351820 0%, #713343 60%, #492431 100%)"
                boxShadow="0 12px 35px rgba(0,0,0,0.22)"
            >
                <Box
                    position="absolute"
                    w="280px"
                    h="280px"
                    borderRadius="full"
                    border="1px solid"
                    borderColor="#F8EDE520"
                    right="-65px"
                    top="-150px"
                />

                <Box
                    position="absolute"
                    w="190px"
                    h="190px"
                    borderRadius="full"
                    border="1px solid"
                    borderColor="#F8EDE520"
                    right="85px"
                    bottom="-135px"
                />

                <Box
                    position="absolute"
                    w="100px"
                    h="100px"
                    borderRadius="full"
                    bg="#DDAF9F12"
                    right="190px"
                    top="20px"
                    filter="blur(2px)"
                />

                <Flex
                    position="relative"
                    zIndex="1"
                    align="center"
                    justify="space-between"
                    gap="6"
                    p={{ base: '5', md: '8' }}
                >
                    <Stack gap="3" maxW="xl">
                        <HStack gap="2">
                            <LuSparkles color="#DDAF9F" size={15} />
                            <Text color="#DDAF9F" fontSize="xs" fontWeight="700" letterSpacing="0.16em">
                                EMPLOYEE MANAGEMENT SYSTEM
                            </Text>
                        </HStack>

                        <Heading
                            fontSize={{ base: '2xl', md: '3xl' }}
                            lineHeight="1.2"
                            letterSpacing="-0.04em"
                            color="#F8EDE5"
                            maxW="md"
                        >
                            Better people.
                            <Text as="span" display="block" color="#DDAF9F">
                                Better workplace.
                            </Text>
                        </Heading>

                        <Text color="#F2DCCB" fontSize="sm" lineHeight="1.8" maxW="md">
                            Manage employee information in one
                            simple, organized, and secure workspace.
                        </Text>
                    </Stack>

                    <Flex
                        display={{ base: 'none', md: 'flex' }}
                        boxSize="120px"
                        flexShrink="0"
                        align="center"
                        justify="center"
                        bg="#26182055"
                        border="1px solid"
                        borderColor="#DDAF9F55"
                        borderRadius="3xl"
                        boxShadow="0 12px 30px #1D101855"
                        transform="rotate(-6deg)"
                        transition="all 0.3s ease"
                        _hover={{
                            transform: 'rotate(0deg) scale(1.06)',
                            bg: '#26182088',
                        }}
                    >
                        <LuBuilding2 size={58} color="#DDAF9F" />
                    </Flex>
                </Flex>

                <Box
                    h="3px"
                    bg="linear-gradient(90deg, #DDAF9F, #713343, transparent)"
                />
            </Box>

            {/* STATISTICS */}
            <Box>
                <Flex justify="space-between" align="center" mb="4">
                    <Box>
                        <Heading fontSize="lg" color="#F8EDE5" fontWeight="700">
                            System Overview
                        </Heading>

                        <Text color="#C5B4B0" fontSize="xs" mt="1">
                            A quick look at your workspace.
                        </Text>
                    </Box>

                    <LuArrowUpRight color="#DDAF9F" size={20} />
                </Flex>

                <Grid
                    templateColumns={{
                        base: '1fr',
                        sm: 'repeat(2, 1fr)',
                        lg: 'repeat(3, 1fr)',
                    }}
                    gap="4"
                >
                    {stats.map((stat) => {
                        const Icon = stat.icon

                        return (
                            <GridItem key={stat.label}>
                                <Box
                                    position="relative"
                                    overflow="hidden"
                                    h="100%"
                                    minH="175px"
                                    p="5"
                                    bg="#3D2930"
                                    border="1px solid"
                                    borderColor="#594149"
                                    borderRadius="xl"
                                    boxShadow="0 8px 20px rgba(0,0,0,0.12)"
                                    transition="all 0.25s ease"
                                    _hover={{
                                        transform: 'translateY(-5px)',
                                        borderColor: '#DDAF9F',
                                        boxShadow: '0 14px 28px rgba(0,0,0,0.24)',
                                    }}
                                >
                                    <Text
                                        position="absolute"
                                        right="3"
                                        top="-5"
                                        fontSize="7xl"
                                        fontWeight="900"
                                        color="#F8EDE5"
                                        opacity="0.035"
                                        pointerEvents="none"
                                    >
                                        {stat.number}
                                    </Text>

                                    <HStack justify="space-between" align="center" mb="6">
                                        <Text color="#C5B4B0" fontSize="sm" fontWeight="600">
                                            {stat.label}
                                        </Text>

                                        <Flex
                                            boxSize="11"
                                            align="center"
                                            justify="center"
                                            bg="#713343"
                                            color="#DDAF9F"
                                            border="1px solid"
                                            borderColor="#8A5361"
                                            borderRadius="lg"
                                            boxShadow="0 5px 14px #1D101833"
                                            transition="transform 0.25s ease"
                                            _hover={{
                                                transform: 'rotate(-8deg) scale(1.1)',
                                            }}
                                        >
                                            <Icon size={21} />
                                        </Flex>
                                    </HStack>

                                    <Heading
                                        fontSize="3xl"
                                        color="#F8EDE5"
                                        fontWeight="700"
                                        letterSpacing="-0.04em"
                                        mb="1"
                                    >
                                        {stat.value}
                                    </Heading>

                                    <Text color="#C5B4B0" fontSize="xs">
                                        {stat.description}
                                    </Text>

                                    <Box
                                        position="absolute"
                                        bottom="0"
                                        left="0"
                                        w="100%"
                                        h="2px"
                                        bg="linear-gradient(90deg, #713343, #DDAF9F, transparent)"
                                        opacity="0.8"
                                    />
                                </Box>
                            </GridItem>
                        )
                    })}
                </Grid>
            </Box>

            {/* SYSTEM INFORMATION */}
            <Box
                position="relative"
                overflow="hidden"
                bg="#3D2930"
                border="1px solid"
                borderColor="#594149"
                borderRadius="xl"
                p={{ base: '5', md: '6' }}
                boxShadow="0 8px 24px rgba(0,0,0,0.14)"
                transition="all 0.25s ease"
                _hover={{ borderColor: '#80515D' }}
            >
                <Flex align="flex-start" gap="4">
                    <Flex
                        flexShrink="0"
                        boxSize="11"
                        align="center"
                        justify="center"
                        bg="#713343"
                        color="#DDAF9F"
                        borderRadius="lg"
                        border="1px solid"
                        borderColor="#8A5361"
                    >
                        <LuShieldCheck size={22} />
                    </Flex>

                    <Box flex="1">
                        <Heading fontSize="md" color="#F8EDE5" mb="2">
                            System Information
                        </Heading>

                        <Text color="#C5B4B0" fontSize="sm" lineHeight="1.9">
                            Your Employee Management System provides
                            a centralized workspace for managing
                            employee records and controlling access
                            to sensitive information.
                        </Text>
                    </Box>
                </Flex>

                <Box mt="5" pt="4" borderTop="1px solid" borderColor="#594149">
                    <HStack justify="space-between">
                        <Text color="#C5B4B0" fontSize="xs">
                            Interface Status
                        </Text>

                        <HStack gap="2">
                            <Box
                                boxSize="2"
                                bg="#DDAF9F"
                                borderRadius="full"
                                boxShadow="0 0 8px #DDAF9F"
                            />

                            <Text color="#DDAF9F" fontSize="xs" fontWeight="700">
                                Active
                            </Text>
                        </HStack>
                    </HStack>
                </Box>
            </Box>
        </Stack>
    )
}

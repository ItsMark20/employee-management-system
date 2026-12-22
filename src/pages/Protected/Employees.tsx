
import { useState } from 'react'

import {
    Box,
    Button,
    Flex,
    Heading,
    HStack,
    Stack,
    Text,
} from '@chakra-ui/react'

import {
    LuUsers,
    LuPlus,
    LuUserRoundPlus,
    LuArrowUpRight,
} from 'react-icons/lu'

import { useAuth } from '@/contexts/AuthContext'
import { useEmployees } from '@/hooks/useEmployees'

import type {
    Employee,
    EmployeeFormValues,
} from '@/types/employee'

import EmployeeFormDialog from '@/components/dialogs/EmployeeFormDialog'
import EmployeeTable from '@/components/Employees/EmployeeTable'

export default function Employees() {
    const { profile } = useAuth()

    const {
        employees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
    } = useEmployees()

    const [dialogOpen, setDialogOpen] = useState(false)
    const [selected, setSelected] = useState<Employee | null>(null)

    const isAdmin = profile?.is_admin === true

    const handleAddClick = () => {
        if (!isAdmin) return

        setSelected(null)
        setDialogOpen(true)
    }

    const handleEditClick = (employee: Employee) => {
        if (!isAdmin) return

        setSelected(employee)
        setDialogOpen(true)
    }

    const handleSubmit = async (values: EmployeeFormValues) => {
        if (!isAdmin) return

        if (selected) {
            await updateEmployee(selected.id, values)
        } else {
            await addEmployee(values)
        }
    }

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
                gap="4"
            >
                <Box>
                    <HStack gap="2" mb="2">
                        <Box
                            w="22px"
                            h="1px"
                            bg="#DDAF9F"
                        />

                        <Text
                            color="#DDAF9F"
                            fontSize="xs"
                            fontWeight="700"
                            letterSpacing="0.18em"
                        >
                            WORKFORCE MANAGEMENT
                        </Text>
                    </HStack>

                    <Heading
                        fontSize={{ base: '2xl', md: '3xl' }}
                        fontWeight="700"
                        letterSpacing="-0.04em"
                        color="#F8EDE5"
                    >
                        Employees
                    </Heading>

                    <Text
                        color="#C5B4B0"
                        fontSize="sm"
                        mt="2"
                    >
                        Manage and organize your employee directory.
                    </Text>
                </Box>

                {isAdmin && (
                    <Button
                        size="md"
                        bg="#713343"
                        color="#F8EDE5"
                        border="1px solid"
                        borderColor="#8A5361"
                        borderRadius="lg"
                        px="5"
                        fontWeight="600"
                        boxShadow="0 5px 16px rgba(113, 51, 67, 0.25)"
                        transition="all 0.25s ease"
                        onClick={handleAddClick}
                        _hover={{
                            bg: '#492431',
                            borderColor: '#DDAF9F',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 8px 20px rgba(113, 51, 67, 0.35)',
                        }}
                        _active={{
                            transform: 'scale(0.97)',
                        }}
                    >
                        <LuPlus />
                        Add Employee
                    </Button>
                )}
            </Flex>

            {/* INTRODUCTION BANNER */}
            <Box
                position="relative"
                overflow="hidden"
                borderRadius="2xl"
                border="1px solid"
                borderColor="#80515D"
                bg="linear-gradient(115deg, #351820 0%, #713343 65%, #492431 100%)"
                boxShadow="0 10px 30px rgba(0,0,0,0.18)"
            >
                <Flex
                    position="relative"
                    zIndex="1"
                    align="center"
                    justify="space-between"
                    gap="4"
                    p={{ base: '5', md: '6' }}
                >
                    <Stack gap="2">
                        <HStack gap="2">
                            <LuUsers
                                size={15}
                                color="#DDAF9F"
                            />

                            <Text
                                color="#DDAF9F"
                                fontSize="xs"
                                fontWeight="700"
                                letterSpacing="0.14em"
                            >
                                EMPLOYEE DIRECTORY
                            </Text>
                        </HStack>

                        <Heading
                            fontSize={{ base: 'xl', md: '2xl' }}
                            color="#F8EDE5"
                            letterSpacing="-0.03em"
                        >
                            Your people, organized.
                        </Heading>

                        <Text
                            color="#F2DCCB"
                            fontSize="sm"
                            maxW="lg"
                            lineHeight="1.7"
                        >
                            Keep employee records accessible,
                            organized, and protected in one place.
                        </Text>
                    </Stack>

                    <Flex
                        display={{ base: 'none', sm: 'flex' }}
                        boxSize="76px"
                        flexShrink="0"
                        align="center"
                        justify="center"
                        bg="#26182055"
                        border="1px solid"
                        borderColor="#DDAF9F55"
                        borderRadius="2xl"
                        transform="rotate(-5deg)"
                        transition="all 0.25s ease"
                        _hover={{
                            transform: 'rotate(0deg) scale(1.08)',
                        }}
                    >
                        <LuUserRoundPlus
                            size={34}
                            color="#DDAF9F"
                        />
                    </Flex>
                </Flex>

                <Box
                    position="absolute"
                    w="190px"
                    h="190px"
                    border="1px solid"
                    borderColor="#F8EDE520"
                    borderRadius="full"
                    right="-55px"
                    top="-105px"
                />

                <Box
                    h="3px"
                    bg="linear-gradient(90deg, #DDAF9F, #713343, transparent)"
                />
            </Box>

            {/* EMPLOYEE COUNT */}
            <Flex
                align="center"
                justify="space-between"
                flexWrap="wrap"
                gap="3"
            >
                <HStack gap="3">
                    <Flex
                        boxSize="11"
                        align="center"
                        justify="center"
                        bg="#713343"
                        color="#DDAF9F"
                        border="1px solid"
                        borderColor="#8A5361"
                        borderRadius="lg"
                    >
                        <LuUsers size={21} />
                    </Flex>

                    <Box>
                        <Heading
                            fontSize="lg"
                            color="#F8EDE5"
                        >
                            All Employees
                        </Heading>

                        <Text
                            color="#C5B4B0"
                            fontSize="xs"
                        >
                            Currently registered in the directory
                        </Text>
                    </Box>
                </HStack>

                <HStack
                    gap="2"
                    bg="#3D2930"
                    border="1px solid"
                    borderColor="#594149"
                    borderRadius="lg"
                    px="4"
                    py="2"
                >
                    <Text
                        color="#DDAF9F"
                        fontSize="xl"
                        fontWeight="700"
                    >
                      {employees.length}
                    </Text>

                    <Text
                        color="#C5B4B0"
                        fontSize="xs"
                        fontWeight="600"
                    >
                        RECORDS
                    </Text>
                </HStack>
            </Flex>

            {/* EMPLOYEE TABLE */}
            <Box
                bg="#3D2930"
                border="1px solid"
                borderColor="#594149"
                borderRadius="xl"
                p={{ base: '3', md: '5' }}
                boxShadow="0 10px 28px rgba(0,0,0,0.16)"
                transition="border-color 0.25s ease"
                _hover={{
                    borderColor: '#80515D',
                }}
            >
                <Flex
                    align="center"
                    justify="space-between"
                    mb="4"
                    pb="4"
                    borderBottom="1px solid"
                    borderColor="#594149"
                >
                    <Box>
                        <Heading
                            fontSize="md"
                            color="#F8EDE5"
                        >
                            Employee Records
                        </Heading>

                        <Text
                            color="#C5B4B0"
                            fontSize="xs"
                            mt="1"
                        >
                            Employee information and management
                        </Text>
                    </Box>

                    <LuArrowUpRight
                        size={20}
                        color="#DDAF9F"
                    />
                </Flex>

                <Box
                    w="100%"
                    overflowX="auto"
                >
                    <EmployeeTable
                        employees={employees}
                        canManage={isAdmin}
                        onEdit={handleEditClick}
                        onDelete={deleteEmployee}
                    />
                </Box>
            </Box>

            {/* EMPLOYEE FORM DIALOG */}
            {isAdmin && dialogOpen && (
                <EmployeeFormDialog
                    key={selected?.id ?? 'new'}
                    open={dialogOpen}
                    employee={selected}
                    onClose={() => setDialogOpen(false)}
                    onSubmit={handleSubmit}
                />
            )}
        </Stack>
    )
}


import { useState } from 'react'
import {
    Button,
    HStack,
    IconButton,
    Table,
    Text,
    VStack,
} from '@chakra-ui/react'

import {
    LuPencil,
    LuTrash2,
    LuUsers,
    LuEye,
    LuEyeOff,
} from 'react-icons/lu'

import { EMPLOYEE_FIELDS, type Employee } from '@/types/employee'

interface EmployeeTableProps {
    employees: Employee[]
    loading?: boolean
    canEdit: boolean
    canDelete: boolean
    onEdit: (employee: Employee) => void
    onDelete: (id: string) => void | Promise<void>
}

export default function EmployeeTable({
    employees,
    loading = false,
    canEdit,
    canDelete,
    onEdit,
    onDelete,
}: EmployeeTableProps) {
    const [visiblePhones, setVisiblePhones] = useState<Set<string>>(
        new Set()
    )

    const togglePhoneVisibility = (id: string) => {
        setVisiblePhones((previous) => {
            const updated = new Set(previous)

            if (updated.has(id)) {
                updated.delete(id)
            } else {
                updated.add(id)
            }

            return updated
        })
    }

    const visibleFields = canDelete
        ? EMPLOYEE_FIELDS
        : EMPLOYEE_FIELDS.filter(
            (field) => field.key !== 'email' && field.key !== 'phone'
        )

    if (loading) {
        return (
            <VStack
                w="100%"
                py="4rem"
                gap="1rem"
                align="center"
                justify="center"
            >
                <Text color="#DDAF9F" fontSize="sm">
                    Loading employee records...
                </Text>
            </VStack>
        )
    }

    if (employees.length === 0) {
        return (
            <VStack
                w="100%"
                py="4rem"
                gap="1rem"
                align="center"
                justify="center"
                bg="#3D2930"
                border="1px solid #594149"
                borderRadius="xl"
            >
                <VStack
                    w="3.5rem"
                    h="3.5rem"
                    align="center"
                    justify="center"
                    borderRadius="full"
                    bg="#713343"
                    color="#DDAF9F"
                >
                    <LuUsers size={24} />
                </VStack>

                <Text color="#F8EDE5" fontSize="md" fontWeight="600">
                    No employees found
                </Text>

                <Text
                    color="#C5B4B0"
                    fontSize="sm"
                    textAlign="center"
                >
                    Employee records will appear here once available.
                </Text>
            </VStack>
        )
    }

    return (
        <Table.ScrollArea
            w="100%"
            border="1px solid #594149"
            borderRadius="lg"
            bg="#3D2930"
        >
            <Table.Root
                size={{ base: 'sm', md: 'md' }}
                interactive
                minW="700px"
            >
                <Table.Header bg="#2F2028">
                    <Table.Row>
                        {visibleFields.map((col) => (
                            <Table.ColumnHeader
                                key={col.key}
                                py="4"
                                px="4"
                                color="#DDAF9F"
                                fontSize="0.7rem"
                                fontWeight="700"
                                letterSpacing="0.08em"
                                textTransform="uppercase"
                                whiteSpace="nowrap"
                                borderColor="#594149"
                            >
                                {col.label}
                            </Table.ColumnHeader>
                        ))}

                        {(canEdit || canDelete) && (
                            <Table.ColumnHeader
                                py="4"
                                px="4"
                                textAlign="right"
                                color="#DDAF9F"
                                fontSize="0.7rem"
                                fontWeight="700"
                                letterSpacing="0.08em"
                                textTransform="uppercase"
                                whiteSpace="nowrap"
                                borderColor="#594149"
                            >
                                Actions
                            </Table.ColumnHeader>
                        )}
                    </Table.Row>
                </Table.Header>

                <Table.Body>
                    {employees.map((emp) => (
                        <Table.Row
                            key={emp.id}
                            bg="transparent"
                            transition="background 0.2s ease"
                            _hover={{ bg: '#49313A' }}
                        >
                            {visibleFields.map((col) => (
                                <Table.Cell
                                    key={col.key}
                                    py="4"
                                    px="4"
                                    color="#F8EDE5"
                                    fontSize="0.8125rem"
                                    whiteSpace="nowrap"
                                    borderColor="#594149"
                                >
                                    {col.key === 'phone' && canDelete ? (
                                        <HStack gap="2">
                                            <Text
                                                fontFamily="mono"
                                                letterSpacing="0.04em"
                                            >
                                                {visiblePhones.has(emp.id)
                                                    ? emp.phone || '—'
                                                    : emp.phone
                                                        ? '***********'
                                                        : '—'}
                                            </Text>

                                            {emp.phone && (
                                                <IconButton
                                                    aria-label={
                                                        visiblePhones.has(emp.id)
                                                            ? 'Hide phone number'
                                                            : 'Show phone number'
                                                    }
                                                    title={
                                                        visiblePhones.has(emp.id)
                                                            ? 'Hide phone number'
                                                            : 'Show phone number'
                                                    }
                                                    size="xs"
                                                    variant="ghost"
                                                    color="#DDAF9F"
                                                    _hover={{
                                                        bg: '#713343',
                                                        color: '#F8EDE5',
                                                    }}
                                                    onClick={() =>
                                                        togglePhoneVisibility(emp.id)
                                                    }
                                                >
                                                    {visiblePhones.has(emp.id) ? (
                                                        <LuEyeOff />
                                                    ) : (
                                                        <LuEye />
                                                    )}
                                                </IconButton>
                                            )}
                                        </HStack>
                                    ) : (
                                        emp[col.key] || '—'
                                    )}
                                </Table.Cell>
                            ))}

                            {(canEdit || canDelete) && (
                                <Table.Cell
                                    py="3"
                                    px="4"
                                    textAlign="right"
                                    whiteSpace="nowrap"
                                    borderColor="#594149"
                                >
                                    <HStack justify="flex-end" gap="2">
                                        {canEdit && (
                                            <Button
                                                size="xs"
                                                variant="outline"
                                                color="#DDAF9F"
                                                borderColor="#713343"
                                                _hover={{
                                                    bg: '#713343',
                                                    color: '#F8EDE5',
                                                    borderColor: '#DDAF9F',
                                                }}
                                                transition="all 0.2s ease"
                                                onClick={() => onEdit(emp)}
                                            >
                                                <LuPencil />
                                                Update
                                            </Button>
                                        )}

                                        {canDelete && (
                                            <Button
                                                size="xs"
                                                variant="outline"
                                                color="#E3A3A3"
                                                borderColor="#75434B"
                                                _hover={{
                                                    bg: '#713343',
                                                    color: '#F8EDE5',
                                                    borderColor: '#E3A3A3',
                                                }}
                                                transition="all 0.2s ease"
                                                onClick={() => onDelete(emp.id)}
                                            >
                                                <LuTrash2 />
                                                Delete
                                            </Button>
                                        )}
                                    </HStack>
                                </Table.Cell>
                            )}
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table.Root>
        </Table.ScrollArea>
    )
}

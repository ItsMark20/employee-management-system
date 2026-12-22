
import {
    Badge,
    Box,
    Button,
    HStack,
    Table,
    Text,
    VStack,
} from '@chakra-ui/react'

import {
    LuUsers,
    LuShieldCheck,
    LuUserRound,
    LuPencil,
} from 'react-icons/lu'

import { USER_FIELDS, type AppUser } from '@/types/user'

interface UserTableProps {
    users: AppUser[]
    onEditRole: (user: AppUser) => void
}

export default function UserTable({
    users,
    onEditRole,
}: UserTableProps) {
    if (users.length === 0) {
        return (
            <VStack
                py="12"
                gap="3"
                align="center"
                justify="center"
            >
                <Box
                    p="4"
                    borderRadius="full"
                    bg="#49313A"
                    color="#DDAF9F"
                >
                    <LuUsers size={28} />
                </Box>

                <Text
                    color="#F8EDE5"
                    fontSize="sm"
                    fontWeight="600"
                >
                    No users found
                </Text>

                <Text
                    color="#C5B4B0"
                    fontSize="xs"
                    textAlign="center"
                >
                    Registered accounts will appear here.
                </Text>
            </VStack>
        )
    }

    return (
        <Table.ScrollArea
            border="1px solid #594149"
            borderRadius="lg"
            bg="#3D2930"
            w="100%"
        >
            <Table.Root
                size={{ base: 'sm', md: 'md' }}
                interactive
                minW="750px"
            >
                <Table.Header bg="#2F2028">
                    <Table.Row>
                        {USER_FIELDS.map((col) => (
                            <Table.ColumnHeader
                                key={col.key}
                                whiteSpace="nowrap"
                                fontSize="0.75rem"
                                fontWeight="700"
                                color="#DDAF9F"
                                letterSpacing="0.06em"
                                textTransform="uppercase"
                                borderColor="#594149"
                                py="4"
                            >
                                {col.label}
                            </Table.ColumnHeader>
                        ))}

                        <Table.ColumnHeader
                            whiteSpace="nowrap"
                            fontSize="0.75rem"
                            fontWeight="700"
                            color="#DDAF9F"
                            letterSpacing="0.06em"
                            textTransform="uppercase"
                            borderColor="#594149"
                            py="4"
                        >
                            Access Role
                        </Table.ColumnHeader>

                        <Table.ColumnHeader
                            whiteSpace="nowrap"
                            fontSize="0.75rem"
                            fontWeight="700"
                            color="#DDAF9F"
                            letterSpacing="0.06em"
                            textTransform="uppercase"
                            borderColor="#594149"
                            py="4"
                        >
                            Actions
                        </Table.ColumnHeader>
                    </Table.Row>
                </Table.Header>

                <Table.Body>
                    {users.map((user) => (
                        <Table.Row
                            key={user.id}
                            _hover={{ bg: '#49313A' }}
                            transition="background 0.2s ease"
                        >
                            {USER_FIELDS.map((col) => (
                                <Table.Cell
                                    key={col.key}
                                    whiteSpace="nowrap"
                                    fontSize="0.875rem"
                                    color="#F8EDE5"
                                    borderColor="#594149"
                                    py="4"
                                >
                                    {user[col.key] || '—'}
                                </Table.Cell>
                            ))}

                            <Table.Cell
                                whiteSpace="nowrap"
                                borderColor="#594149"
                                py="4"
                            >
                                {user.is_admin ? (
                                    <Badge
                                        bg="rgba(221,175,159,0.15)"
                                        color="#DDAF9F"
                                        border="1px solid #A66B79"
                                        borderRadius="full"
                                        px="3"
                                        py="1"
                                    >
                                        <HStack gap="1.5">
                                            <LuShieldCheck size={13} />
                                            <Text fontSize="xs" fontWeight="600">
                                                Administrator
                                            </Text>
                                        </HStack>
                                    </Badge>
                                ) : (
                                    <Badge
                                        bg="rgba(197,180,176,0.10)"
                                        color="#C5B4B0"
                                        border="1px solid #594149"
                                        borderRadius="full"
                                        px="3"
                                        py="1"
                                    >
                                        <HStack gap="1.5">
                                            <LuUserRound size={13} />
                                            <Text fontSize="xs" fontWeight="600">
                                                Employee
                                            </Text>
                                        </HStack>
                                    </Badge>
                                )}
                            </Table.Cell>

                            <Table.Cell
                                whiteSpace="nowrap"
                                borderColor="#594149"
                                py="4"
                            >
                                <Button
                                    size="xs"
                                    variant="outline"
                                    borderColor="#A66B79"
                                    color="#DDAF9F"
                                    _hover={{
                                        bg: '#49313A',
                                        borderColor: '#DDAF9F',
                                    }}
                                    onClick={() => onEditRole(user)}
                                >
                                    <LuPencil size={13} />
                                    Edit Role
                                </Button>
                            </Table.Cell>
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table.Root>
        </Table.ScrollArea>
    )
}

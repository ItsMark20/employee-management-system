
import { useState } from 'react'

import {
    Box,
    Button,
    Dialog,
    Flex,
    Heading,
    HStack,
    Input,
    Stack,
    Text,
} from '@chakra-ui/react'

import {
    LuPlus,
    LuUsers,
    LuUserRoundPlus,
    LuArrowUpRight,
    LuCopy,
    LuCheck,
    LuKeyRound,
} from 'react-icons/lu'

import UserFormDialog from '@/components/dialogs/UserFormDialog'
import EditUserRoleDialog from '@/components/dialogs/EditUserRoleDialog'
import UserTable from '@/components/Users/UserTable'
import { useUsers } from '@/hooks/useUsers'
import type { AppUser, UserFormValues } from '@/types/user'

export default function Users() {
    const { users, addUser, updateUserRole } = useUsers()

    const [dialogOpen, setDialogOpen] = useState(false)
    const [selectedUser, setSelectedUser] = useState<AppUser | null>(null)
    const [setupLink, setSetupLink] = useState<string | null>(null)
    const [copied, setCopied] = useState(false)
    const [copyError, setCopyError] = useState('')

    const handleAddUser = async (
        values: UserFormValues
    ): Promise<void> => {
        const link = await addUser(values)

        setDialogOpen(false)
        setSetupLink(link)
        setCopied(false)
        setCopyError('')
    }

    const handleEditRole = (user: AppUser) => {
        setSelectedUser(user)
    }

    const handleUpdateRole = async (
        userId: string,
        isAdmin: boolean
    ): Promise<void> => {
        await updateUserRole(userId, isAdmin)
        setSelectedUser(null)
    }

    const handleCopyLink = async () => {
        if (!setupLink) return

        try {
            await navigator.clipboard.writeText(setupLink)
            setCopied(true)
            setCopyError('')
        } catch {
            setCopyError(
                'Unable to copy automatically. Please copy the link from the field.'
            )
        }
    }

    const closeSetupDialog = () => {
        setSetupLink(null)
        setCopied(false)
        setCopyError('')
    }

    return (
        <Stack w="100%" gap={{ base: '1.5rem', md: '2rem' }}>
            <Flex
                justify="space-between"
                align={{ base: 'flex-start', md: 'center' }}
                direction={{ base: 'column', md: 'row' }}
                gap="1rem"
            >
                <Stack gap="0.35rem">
                    <HStack gap="2">
                        <Box
                            w="7px"
                            h="7px"
                            borderRadius="full"
                            bg="#DDAF9F"
                        />
                        <Text
                            color="#DDAF9F"
                            fontSize="0.7rem"
                            fontWeight="700"
                            letterSpacing="0.15em"
                            textTransform="uppercase"
                        >
                            Administration
                        </Text>
                    </HStack>

                    <Heading
                        fontSize={{ base: '1.6rem', md: '2rem' }}
                        fontWeight="700"
                        color="#F8EDE5"
                        letterSpacing="-0.04em"
                    >
                        System Users
                    </Heading>

                    <Text color="#C5B4B0" fontSize="sm">
                        Manage accounts and system access.
                    </Text>
                </Stack>

                <Button
                    size={{ base: 'sm', md: 'md' }}
                    bg="#713343"
                    color="#F8EDE5"
                    border="1px solid #DDAF9F"
                    borderRadius="lg"
                    px="5"
                    _hover={{
                        bg: '#8B4358',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 20px rgba(113, 51, 67, 0.3)',
                    }}
                    transition="all 0.2s ease"
                    onClick={() => setDialogOpen(true)}
                >
                    <LuPlus />
                    Add User
                </Button>
            </Flex>

            <Box
                position="relative"
                overflow="hidden"
                p={{ base: 6, md: 8 }}
                borderRadius="xl"
                border="1px solid #594149"
                bg="linear-gradient(120deg, #713343 0%, #3D2930 60%, #2F2028 100%)"
                boxShadow="0 12px 30px rgba(0,0,0,0.15)"
            >
                <Box
                    position="absolute"
                    right="-25px"
                    top="-45px"
                    opacity="0.08"
                    transform="rotate(-15deg)"
                    pointerEvents="none"
                >
                    <LuUsers size={190} color="#F8EDE5" />
                </Box>

                <Stack gap="1.75rem" position="relative">
                    <HStack justify="space-between" align="center">
                        <HStack
                            bg="rgba(248,237,229,0.12)"
                            border="1px solid rgba(248,237,229,0.2)"
                            px="3"
                            py="1.5"
                            borderRadius="full"
                            gap="2"
                        >
                            <LuUserRoundPlus color="#DDAF9F" />
                            <Text
                                color="#F8EDE5"
                                fontSize="xs"
                                fontWeight="600"
                            >
                                Account Management
                            </Text>
                        </HStack>

                        <LuArrowUpRight
                            size={22}
                            color="#DDAF9F"
                        />
                    </HStack>

                    <Stack gap="0" align="flex-start">
                        <Text
                            color="#DDAF9F"
                            fontSize="xs"
                            fontWeight="600"
                            letterSpacing="0.12em"
                            textTransform="uppercase"
                            mb="3"
                        >
                            Registered Accounts
                        </Text>

                        <Heading
                            fontSize={{ base: '2.75rem', md: '3.25rem' }}
                            color="#F8EDE5"
                            fontWeight="700"
                            letterSpacing="-0.05em"
                            lineHeight="1.1"
                            mb="3"
                        >
                            {users.length}
                        </Heading>

                        <Text
                            color="#E8D5D0"
                            fontSize="sm"
                            lineHeight="1.6"
                        >
                            Total system users currently registered.
                        </Text>
                    </Stack>
                </Stack>
            </Box>

            <Box
                bg="#3D2930"
                border="1px solid #594149"
                borderRadius="xl"
                overflow="hidden"
                boxShadow="0 8px 24px rgba(0,0,0,0.12)"
            >
                <Flex
                    justify="space-between"
                    align="center"
                    px={{ base: 4, md: 5 }}
                    py={{ base: 5, md: 6 }}
                    borderBottom="1px solid #594149"
                    bg="#2F2028"
                >
                    <Stack gap="0.5rem">
                        <Heading
                            fontSize="md"
                            color="#F8EDE5"
                            fontWeight="600"
                        >
                            User Directory
                        </Heading>

                        <Text color="#C5B4B0" fontSize="xs">
                            Overview of registered system accounts
                        </Text>
                    </Stack>

                    <HStack
                        gap="2"
                        color="#DDAF9F"
                        fontSize="xs"
                        fontWeight="600"
                    >
                        <LuUsers />
                        {users.length} Users
                    </HStack>
                </Flex>

                <Box p={{ base: 4, md: 5 }}>
                    <UserTable
                        users={users}
                        onEditRole={handleEditRole}
                    />
                </Box>
            </Box>

            {dialogOpen && (
                <UserFormDialog
                    open={dialogOpen}
                    user={null}
                    onClose={() => setDialogOpen(false)}
                    onSubmit={handleAddUser}
                />
            )}

            <EditUserRoleDialog
                open={Boolean(selectedUser)}
                user={selectedUser}
                onClose={() => setSelectedUser(null)}
                onSubmit={handleUpdateRole}
            />

            <Dialog.Root
                open={Boolean(setupLink)}
                onOpenChange={(details) => {
                    if (!details.open) closeSetupDialog()
                }}
                size="lg"
                placement="center"
                closeOnEscape={false}
            >
                <Dialog.Backdrop bg="rgba(15, 8, 12, 0.75)" />

                <Dialog.Positioner>
                    <Dialog.Content
                        bg="#261820"
                        color="#F8EDE5"
                        border="1px solid #80515D"
                        borderRadius="2xl"
                        boxShadow="0 20px 60px rgba(0,0,0,0.4)"
                    >
                        <Dialog.Header>
                            <HStack gap="3">
                                <Flex
                                    boxSize="11"
                                    align="center"
                                    justify="center"
                                    bg="#713343"
                                    color="#DDAF9F"
                                    borderRadius="lg"
                                >
                                    <LuKeyRound size={22} />
                                </Flex>

                                <Stack gap="0">
                                    <Dialog.Title>
                                        Account Created Successfully
                                    </Dialog.Title>

                                    <Text
                                        color="#C5B4B0"
                                        fontSize="xs"
                                    >
                                        Password setup is the next step.
                                    </Text>
                                </Stack>
                            </HStack>
                        </Dialog.Header>

                        <Dialog.Body>
                            <Stack gap="4">
                                <Text
                                    color="#E8D5D0"
                                    fontSize="sm"
                                    lineHeight="1.7"
                                >
                                    Copy the private setup link and share
                                    it directly with the intended account
                                    owner so they can establish their password.
                                </Text>

                                <Stack gap="2">
                                    <Text
                                        color="#DDAF9F"
                                        fontSize="xs"
                                        fontWeight="700"
                                    >
                                        ACCOUNT SETUP LINK
                                    </Text>

                                    <Input
                                        value={setupLink ?? ''}
                                        readOnly
                                        bg="#3D2930"
                                        color="#F8EDE5"
                                        border="1px solid #594149"
                                        borderRadius="lg"
                                        fontSize="xs"
                                        _focus={{
                                            borderColor: '#DDAF9F',
                                            boxShadow: 'none',
                                        }}
                                    />
                                </Stack>

                                {copied && (
                                    <HStack
                                        gap="2"
                                        color="#DDAF9F"
                                        fontSize="sm"
                                    >
                                        <LuCheck />
                                        Setup link copied successfully.
                                    </HStack>
                                )}

                                {copyError && (
                                    <Text
                                        color="#E8A6A6"
                                        fontSize="xs"
                                    >
                                        {copyError}
                                    </Text>
                                )}

                                <Box
                                    p="3"
                                    bg="#3D2930"
                                    border="1px solid #594149"
                                    borderRadius="lg"
                                >
                                    <Text
                                        color="#DDAF9F"
                                        fontSize="xs"
                                        fontWeight="700"
                                        mb="1"
                                    >
                                        SECURITY NOTICE
                                    </Text>

                                    <Text
                                        color="#C5B4B0"
                                        fontSize="xs"
                                        lineHeight="1.7"
                                    >
                                        This link is private and can be
                                        used to access the account setup
                                        process. Only share it with the
                                        intended user.
                                    </Text>
                                </Box>
                            </Stack>
                        </Dialog.Body>

                        <Dialog.Footer>
                            <Button
                                variant="outline"
                                color="#F8EDE5"
                                borderColor="#594149"
                                onClick={closeSetupDialog}
                                _hover={{ bg: '#3D2930' }}
                            >
                                Close
                            </Button>

                            <Button
                                bg="#713343"
                                color="#F8EDE5"
                                border="1px solid #DDAF9F"
                                onClick={handleCopyLink}
                                disabled={!setupLink}
                                _hover={{ bg: '#8B4358' }}
                            >
                                {copied ? <LuCheck /> : <LuCopy />}
                                {copied ? 'Copied' : 'Copy Setup Link'}
                            </Button>
                        </Dialog.Footer>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Dialog.Root>
        </Stack>
    )
}

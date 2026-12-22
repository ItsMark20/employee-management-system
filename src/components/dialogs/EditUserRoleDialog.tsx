
import { useEffect, useState } from 'react'
import {
    Button,
    CloseButton,
    Dialog,
    Field,
    Portal,
    RadioGroup,
    Stack,
    Text,
} from '@chakra-ui/react'
import type { AppUser } from '@/types/user'

interface EditUserRoleDialogProps {
    open: boolean
    user: AppUser | null
    onClose: () => void
    onSubmit: (userId: string, isAdmin: boolean) => Promise<void>
}

export default function EditUserRoleDialog({
    open,
    user,
    onClose,
    onSubmit,
}: EditUserRoleDialogProps) {
    const [role, setRole] = useState('employee')
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        if (user) {
            setRole(user.is_admin ? 'admin' : 'employee')
            setError('')
        }
    }, [user, open])

    const handleSubmit = async () => {
        if (!user) return

        setSaving(true)
        setError('')

        try {
            await onSubmit(user.id, role === 'admin')
            onClose()
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'Failed to update user role.'
            )
        } finally {
            setSaving(false)
        }
    }

    return (
        <Dialog.Root
            open={open}
            onOpenChange={(details) => {
                if (!details.open && !saving) onClose()
            }}
            placement="center"
            size="sm"
        >
            <Portal>
                <Dialog.Backdrop bg="blackAlpha.700" />
                <Dialog.Positioner>
                    <Dialog.Content
                        bg="#3D2930"
                        border="1px solid #594149"
                        color="#F8EDE5"
                        borderRadius="xl"
                    >
                        <Dialog.Header>
                            <Dialog.Title color="#DDAF9F">
                                Edit User Role
                            </Dialog.Title>
                            <Dialog.CloseTrigger asChild>
                                <CloseButton
                                    size="sm"
                                    color="#C5B4B0"
                                    disabled={saving}
                                />
                            </Dialog.CloseTrigger>
                        </Dialog.Header>

                        <Dialog.Body>
                            <Stack gap="4">
                                <Stack gap="1">
                                    <Text fontWeight="600">
                                        {user?.full_name}
                                    </Text>
                                    <Text fontSize="sm" color="#C5B4B0">
                                        {user?.email}
                                    </Text>
                                </Stack>

                                <Field.Root>
                                    <Field.Label color="#DDAF9F">
                                        Select account role
                                    </Field.Label>

                                    <RadioGroup.Root
                                        value={role}
                                        onValueChange={(details) =>
                                            setRole(details.value ?? 'employee')
                                        }
                                    >
                                        <Stack gap="3">
                                            <RadioGroup.Item value="employee">
                                                <RadioGroup.ItemHiddenInput />
                                                <RadioGroup.ItemIndicator />
                                                <RadioGroup.ItemText>
                                                    Employee
                                                </RadioGroup.ItemText>
                                            </RadioGroup.Item>

                                            <RadioGroup.Item value="admin">
                                                <RadioGroup.ItemHiddenInput />
                                                <RadioGroup.ItemIndicator />
                                                <RadioGroup.ItemText>
                                                    Administrator
                                                </RadioGroup.ItemText>
                                            </RadioGroup.Item>
                                        </Stack>
                                    </RadioGroup.Root>
                                </Field.Root>

                                <Text fontSize="xs" color="#C5B4B0">
                                    Changing a user's role will update their
                                    access permissions in the system.
                                </Text>

                                {error && (
                                    <Text color="red.300" fontSize="sm">
                                        {error}
                                    </Text>
                                )}
                            </Stack>
                        </Dialog.Body>

                        <Dialog.Footer>
                            <Button
                                variant="outline"
                                borderColor="#594149"
                                color="#F8EDE5"
                                onClick={onClose}
                                disabled={saving}
                            >
                                Cancel
                            </Button>

                            <Button
                                bg="#713343"
                                color="#F8EDE5"
                                _hover={{ bg: '#8A4054' }}
                                onClick={handleSubmit}
                                loading={saving}
                                disabled={!user}
                            >
                                Save Changes
                            </Button>
                        </Dialog.Footer>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}

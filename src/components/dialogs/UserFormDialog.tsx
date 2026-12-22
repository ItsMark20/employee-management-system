import { useEffect, useState, type FormEvent } from 'react'
import {
    Button,
    Checkbox,
    CloseButton,
    Dialog,
    Field,
    Input,
    Portal,
    Stack,
    Text,
} from '@chakra-ui/react'

import {
    EMPTY_USER_FORM,
    USER_FIELDS,
    type AppUser,
    type UserFormValues,
} from '@/types/user'

interface UserFormDialogProps {
    open: boolean
    user: AppUser | null
    onClose: () => void
    onSubmit: (values: UserFormValues) => Promise<void>
}

export default function UserFormDialog({
    open,
    user,
    onClose,
    onSubmit,
}: UserFormDialogProps) {
    const [values, setValues] = useState<UserFormValues>({
        ...EMPTY_USER_FORM,
    })

    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [validationErrors, setValidationErrors] = useState<
        Partial<Record<keyof UserFormValues, string>>
    >({})

    useEffect(() => {
        if (open) {
            setValues(
                user
                    ? {
                        full_name: user.full_name ?? '',
                        email: user.email ?? '',
                        is_admin: user.is_admin,
                    }
                    : { ...EMPTY_USER_FORM }
            )

            setError('')
            setValidationErrors({})
        }
    }, [open, user])

    const validateForm = () => {
        const errors: Partial<
            Record<keyof UserFormValues, string>
        > = {}

        if (!values.full_name.trim()) {
            errors.full_name = 'Full name is required.'
        }

        if (!values.email.trim()) {
            errors.email = 'Email address is required.'
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
        ) {
            errors.email = 'Please enter a valid email address.'
        }

        setValidationErrors(errors)

        return Object.keys(errors).length === 0
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        if (saving || !validateForm()) return

        setSaving(true)
        setError('')

        const cleanedValues: UserFormValues = {
            full_name: values.full_name.trim(),
            email: values.email.trim(),
            is_admin: values.is_admin,
        }

        try {
            await onSubmit(cleanedValues)
            onClose()
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Unable to save user. Please try again.'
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
        >
            <Portal>
                <Dialog.Backdrop bg="rgba(15, 8, 12, 0.75)" />

                <Dialog.Positioner px="1rem">
                    <Dialog.Content
                        maxW="28rem"
                        bg="#3D2930"
                        color="#F8EDE5"
                        border="1px solid #594149"
                        borderRadius="xl"
                        boxShadow="0 20px 60px rgba(0,0,0,0.35)"
                    >
                        <form onSubmit={handleSubmit}>
                            <Dialog.Header
                                bg="#2F2028"
                                borderBottom="1px solid #594149"
                                borderTopRadius="xl"
                                py="5"
                            >
                                <Dialog.Title
                                    fontSize="1.125rem"
                                    fontWeight="700"
                                    color="#F8EDE5"
                                >
                                    {user ? 'Update User' : 'Add User'}
                                </Dialog.Title>

                                <Text color="#C5B4B0" fontSize="xs" mt="1">
                                    {user
                                        ? 'Update the account information and access role.'
                                        : 'Enter the information for the new system account.'}
                                </Text>
                            </Dialog.Header>

                            <Dialog.Body py="6">
                                <Stack gap="5">
                                    {USER_FIELDS.map((field) => (
                                        <Field.Root
                                            key={field.key}
                                            required={field.required}
                                            invalid={!!validationErrors[field.key]}
                                        >
                                            <Field.Label
                                                color="#DDAF9F"
                                                fontSize="0.8125rem"
                                                fontWeight="600"
                                            >
                                                {field.label}

                                                {field.required && (
                                                    <Text as="span" color="#E5A0A0">
                                                        {' '}*
                                                    </Text>
                                                )}
                                            </Field.Label>

                                            <Input
                                                type={field.type ?? 'text'}
                                                value={values[field.key]}
                                                onChange={(e) => {
                                                    const value = e.target.value

                                                    setValues((prev) => ({
                                                        ...prev,
                                                        [field.key]: value,
                                                    }))

                                                    setValidationErrors((prev) => ({
                                                        ...prev,
                                                        [field.key]: '',
                                                    }))

                                                    setError('')
                                                }}
                                                placeholder={field.placeholder}
                                                h="2.75rem"
                                                fontSize="0.875rem"
                                                bg="#261820"
                                                color="#F8EDE5"
                                                border="1px solid #594149"
                                                _placeholder={{
                                                    color: '#8F7C80',
                                                }}
                                                _hover={{
                                                    borderColor: '#A66B79',
                                                }}
                                                _focus={{
                                                    borderColor: '#DDAF9F',
                                                    boxShadow: '0 0 0 1px #DDAF9F',
                                                }}
                                            />

                                            {validationErrors[field.key] && (
                                                <Field.ErrorText color="#F0A6A6">
                                                    {validationErrors[field.key]}
                                                </Field.ErrorText>
                                            )}
                                        </Field.Root>
                                    ))}

                                    <Stack
                                        gap="2"
                                        p="4"
                                        border="1px solid #594149"
                                        borderRadius="lg"
                                        bg="#261820"
                                    >
                                        <Checkbox.Root
                                            checked={values.is_admin}
                                            onCheckedChange={(details) =>
                                                setValues((prev) => ({
                                                    ...prev,
                                                    is_admin: Boolean(details.checked),
                                                }))
                                            }
                                            colorPalette="pink"
                                        >
                                            <Checkbox.HiddenInput />
                                            <Checkbox.Control
                                                borderColor="#A66B79"
                                                _checked={{
                                                    bg: '#713343',
                                                    borderColor: '#DDAF9F',
                                                }}
                                            />
                                            <Checkbox.Label
                                                color="#F8EDE5"
                                                fontSize="sm"
                                                fontWeight="600"
                                            >
                                                Administrator Access
                                            </Checkbox.Label>
                                        </Checkbox.Root>

                                        <Text
                                            color="#C5B4B0"
                                            fontSize="xs"
                                            lineHeight="1.6"
                                            ml="6"
                                        >
                                            Grants administrative permissions.
                                            Only enable this for trusted accounts.
                                        </Text>
                                    </Stack>

                                    {error && (
                                        <Text
                                            color="#F0A6A6"
                                            fontSize="sm"
                                            bg="rgba(220, 80, 80, 0.08)"
                                            border="1px solid rgba(220, 80, 80, 0.25)"
                                            borderRadius="md"
                                            p="3"
                                        >
                                            {error}
                                        </Text>
                                    )}
                                </Stack>
                            </Dialog.Body>

                            <Dialog.Footer
                                bg="#2F2028"
                                borderTop="1px solid #594149"
                                borderBottomRadius="xl"
                                gap="2"
                            >
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    color="#DDAF9F"
                                    borderColor="#594149"
                                    _hover={{ bg: '#49313A' }}
                                    onClick={onClose}
                                    disabled={saving}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type="submit"
                                    size="sm"
                                    bg="#713343"
                                    color="#F8EDE5"
                                    border="1px solid #DDAF9F"
                                    _hover={{ bg: '#8B4358' }}
                                    loading={saving}
                                    disabled={saving}
                                >
                                    {user ? 'Save Changes' : 'Add User'}
                                </Button>
                            </Dialog.Footer>

                            <Dialog.CloseTrigger asChild>
                                <CloseButton
                                    size="sm"
                                    color="#DDAF9F"
                                    disabled={saving}
                                    _hover={{ bg: '#49313A' }}
                                />
                            </Dialog.CloseTrigger>
                        </form>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}

import { useEffect, useState, type FormEvent } from 'react'
import {
    Button,
    CloseButton,
    Dialog,
    Field,
    Input,
    Portal,
    SimpleGrid,
    Text,
} from '@chakra-ui/react'

import { useAuth } from '@/contexts/AuthContext'

import {
    EMPTY_EMPLOYEE_FORM,
    EMPLOYEE_FIELDS,
    type Employee,
    type EmployeeFormValues,
} from '@/types/employee'

interface EmployeeFormDialogProps {
    open: boolean
    employee: Employee | null
    onClose: () => void
    onSubmit: (values: EmployeeFormValues) => Promise<void>
}

export default function EmployeeFormDialog({
    open,
    employee,
    onClose,
    onSubmit,
}: EmployeeFormDialogProps) {
    const { profile } = useAuth()
    const isAdmin = profile?.is_admin === true

    const visibleFields = EMPLOYEE_FIELDS.filter(
        (field) =>
            isAdmin ||
            (field.key !== 'email' && field.key !== 'phone')
    )

    const [values, setValues] = useState<EmployeeFormValues>({
        ...EMPTY_EMPLOYEE_FORM,
    })

    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [validationErrors, setValidationErrors] = useState<
        Partial<Record<keyof EmployeeFormValues, string>>
    >({})

    useEffect(() => {
        if (open) {
            setValues(
                employee
                    ? {
                        f_name: employee.f_name ?? '',
                        m_name: employee.m_name ?? '',
                        l_name: employee.l_name ?? '',
                        ext_name: employee.ext_name ?? '',
                        email: employee.email ?? '',
                        phone: employee.phone ?? '',
                    }
                    : { ...EMPTY_EMPLOYEE_FORM }
            )

            setError('')
            setValidationErrors({})
        }
    }, [open, employee])

    const validateForm = () => {
        const errors: Partial<
            Record<keyof EmployeeFormValues, string>
        > = {}

        if (!values.f_name.trim()) {
            errors.f_name = 'First name is required.'
        }

        if (!values.l_name.trim()) {
            errors.l_name = 'Last name is required.'
        }

        if (isAdmin) {
            if (!values.email.trim()) {
                errors.email = 'Email address is required.'
            } else if (
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
            ) {
                errors.email = 'Please enter a valid email address.'
            }

            if (!values.phone.trim()) {
                errors.phone = 'Phone number is required.'
            } else if (!/^09\d{9}$/.test(values.phone.trim())) {
                errors.phone =
                    'Phone number must be exactly 11 digits and start with 09.'
            }
        }

        setValidationErrors(errors)

        return Object.keys(errors).length === 0
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        if (saving || !validateForm()) return

        setSaving(true)
        setError('')

        const cleanedValues: EmployeeFormValues = {
            f_name: values.f_name.trim(),
            m_name: values.m_name.trim(),
            l_name: values.l_name.trim(),
            ext_name: values.ext_name.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
        }

        try {
            await onSubmit(cleanedValues)
            onClose()
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Unable to save employee. Please try again.'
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
                        maxW="32rem"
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
                                    {employee ? 'Update Employee' : 'Add Employee'}
                                </Dialog.Title>

                                <Text color="#C5B4B0" fontSize="xs" mt="1">
                                    {employee
                                        ? 'Update the employee information below.'
                                        : 'Enter the employee information below.'}
                                </Text>
                            </Dialog.Header>

                            <Dialog.Body py="6">
                                <SimpleGrid
                                    columns={{ base: 1, md: 2 }}
                                    gap="4"
                                >
                                    {visibleFields.map((field) => (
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
                                                type={field.key === 'phone' ? 'tel' : field.type ?? 'text'}
                                                {...(field.key === 'phone' && {
                                                    maxLength: 11,
                                                    inputMode: 'numeric',
                                                    pattern: '09[0-9]{9}',
                                                })}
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
                                </SimpleGrid>

                                {error && (
                                    <Text
                                        color="#F0A6A6"
                                        fontSize="sm"
                                        mt="4"
                                        bg="rgba(220, 80, 80, 0.08)"
                                        border="1px solid rgba(220, 80, 80, 0.25)"
                                        borderRadius="md"
                                        p="3"
                                    >
                                        {error}
                                    </Text>
                                )}

                                <Text
                                    color="#C5B4B0"
                                    fontSize="xs"
                                    mt="4"
                                >
                                    Fields marked with * are required.
                                </Text>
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
                                    {employee ? 'Save Changes' : 'Add Employee'}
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


import { useEffect, useState } from 'react'
import {
    Box,
    Button,
    Heading,
    Input,
    Stack,
    Text,
} from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'

import { supabase } from '@/lib/supabase'

export default function SetupAccount() {
    const navigate = useNavigate()

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [validSession, setValidSession] = useState(false)

    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    useEffect(() => {
        let active = true

        const checkSession = async () => {
            const { data, error } = await supabase.auth.getSession()

            if (!active) return

            setValidSession(!error && Boolean(data.session))
            setLoading(false)
        }

        checkSession()

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            if (active) {
                setValidSession(Boolean(session))
                setLoading(false)
            }
        })

        return () => {
            active = false
            subscription.unsubscribe()
        }
    }, [])

    const handleSetupPassword = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()
        setError('')
        setSuccess('')

        if (password.length < 8) {
            setError('Password must contain at least 8 characters.')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }

        setSaving(true)

        try {
            const { error: updateError } =
                await supabase.auth.updateUser({
                    password,
                })

            if (updateError) throw updateError

            setSuccess(
                'Your password has been successfully created. You can now log in.'
            )

            await supabase.auth.signOut()

            setTimeout(() => {
                navigate('/login', { replace: true })
            }, 2000)

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'Unable to set your password.'
            )
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <Box
                minH="100vh"
                bg="#261820"
                display="flex"
                alignItems="center"
                justifyContent="center"
            >
                <Text color="#F8EDE5">
                    Verifying your account...
                </Text>
            </Box>
        )
    }

if (!validSession && !success) {
        return (
            <Box
                minH="100vh"
                bg="#261820"
                display="flex"
                alignItems="center"
                justifyContent="center"
                p={6}
            >
                <Box
                    w="100%"
                    maxW="440px"
                    bg="#3D2930"
                    border="1px solid #594149"
                    borderRadius="xl"
                    p={8}
                    textAlign="center"
                >
                    <Heading color="#F8EDE5" mb={3}>
                        Invalid Setup Link
                    </Heading>

                    <Text color="#C5B4B0" mb={6}>
                        This setup link is invalid, expired, or has already
                        been used. Please contact your administrator
                        for a new link.
                    </Text>

                    <Button
                        w="100%"
                        bg="#713343"
                        color="#F8EDE5"
                        onClick={() => navigate('/login')}
                        _hover={{ bg: '#8A4356' }}
                    >
                        Back to Login
                    </Button>
                </Box>
            </Box>
        )
    }

    return (
        <Box
            minH="100vh"
            bg="#261820"
            display="flex"
            alignItems="center"
            justifyContent="center"
            p={6}
        >
            <Box
                w="100%"
                maxW="440px"
                bg="#3D2930"
                border="1px solid #594149"
                borderRadius="xl"
                p={{ base: 6, md: 8 }}
                boxShadow="0 20px 60px rgba(0,0,0,0.25)"
            >
                <Stack gap={6}>
                    <Box textAlign="center">
                        <Heading
                            color="#F8EDE5"
                            fontSize="2xl"
                            mb={2}
                        >
                            Set Up Your Account
                        </Heading>

                        <Text color="#C5B4B0" fontSize="sm">
                            Create a password to access the Employee
                            Management System.
                        </Text>
                    </Box>

                    <form onSubmit={handleSetupPassword}>
                        <Stack gap={4}>
                            <Box>
                                <Text
                                    color="#F8EDE5"
                                    fontSize="sm"
                                    mb={2}
                                >
                                    New Password
                                </Text>

                                <Input
                                    type="password"
                                    value={password}
                                    onChange={(event) =>
                                        setPassword(event.target.value)
                                    }
                                    placeholder="Enter your password"
                                    required
                                    minLength={8}
                                    bg="#261820"
                                    color="#F8EDE5"
                                    borderColor="#594149"
                                    _placeholder={{ color: '#C5B4B0' }}
                                    _focus={{
                                        borderColor: '#DDAF9F',
                                        boxShadow: '0 0 0 1px #DDAF9F',
                                    }}
                                />
                            </Box>

                            <Box>
                                <Text
                                    color="#F8EDE5"
                                    fontSize="sm"
                                    mb={2}
                                >
                                    Confirm Password
                                </Text>

                                <Input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(event) =>
                                        setConfirmPassword(event.target.value)
                                    }
                                    placeholder="Confirm your password"
                                    required
                                    minLength={8}
                                    bg="#261820"
                                    color="#F8EDE5"
                                    borderColor="#594149"
                                    _placeholder={{ color: '#C5B4B0' }}
                                    _focus={{
                                        borderColor: '#DDAF9F',
                                        boxShadow: '0 0 0 1px #DDAF9F',
                                    }}
                                />
                            </Box>

                            {error && (
                                <Text color="#FCA5A5" fontSize="sm">
                                    {error}
                                </Text>
                            )}

                            {success && (
                                <Text color="#86EFAC" fontSize="sm">
                                    {success}
                                </Text>
                            )}

                            <Button
                                type="submit"
                                w="100%"
                                bg="#713343"
                                color="#F8EDE5"
                                loading={saving}
                                disabled={saving || Boolean(success)}
                                _hover={{ bg: '#8A4356' }}
                            >
                                Create Password
                            </Button>
                        </Stack>
                    </form>

                    <Text
                        textAlign="center"
                        color="#C5B4B0"
                        fontSize="xs"
                    >
                        Employee Management System
                    </Text>
                </Stack>
            </Box>
        </Box>
    )
}

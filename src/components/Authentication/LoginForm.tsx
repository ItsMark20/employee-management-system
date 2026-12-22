
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Box,
    Button,
    Flex,
    Heading,
    HStack,
    Input,
    Text,
    VStack,
} from '@chakra-ui/react'
import { supabase } from '@/lib/supabase'

export default function LoginForm() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')

        if (!email.trim() || !password) {
            setError('Please enter your email and password.')
            return
        }

        setLoading(true)

        try {
            const { error: loginError } =
                await supabase.auth.signInWithPassword({
                    email: email.trim(),
                    password,
                })

            if (loginError) {
                setError(loginError.message)
                return
            }

            navigate('/dashboard', { replace: true })
        } catch {
            setError('Unable to connect. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Flex
            minH="100vh"
            w="100%"
            bg="#F7F3EF"
            align="stretch"
            fontFamily="sans-serif"
        >
            {/* LEFT BRANDING PANEL */}
            <Flex
                display={{ base: 'none', lg: 'flex' }}
                flex="1"
                bg="#351820"
                color="#FFF9F3"
                direction="column"
                justify="space-between"
                p={{ lg: 12, xl: 16 }}
                position="relative"
                overflow="hidden"
            >
                {/* Decorative circles */}
                <Box
                    position="absolute"
                    w="420px"
                    h="420px"
                    borderRadius="full"
                    border="1px solid"
                    borderColor="rgba(255,255,255,0.09)"
                    top="-130px"
                    right="-150px"
                />
                <Box
                    position="absolute"
                    w="300px"
                    h="300px"
                    borderRadius="full"
                    border="1px solid"
                    borderColor="rgba(255,255,255,0.08)"
                    bottom="-100px"
                    left="-100px"
                />

                {/* Brand */}
                <HStack gap={3} zIndex={1}>
                    <Flex
                        w="46px"
                        h="46px"
                        bg="#F1D8C4"
                        color="#351820"
                        borderRadius="xl"
                        align="center"
                        justify="center"
                        fontWeight="bold"
                        fontSize="xl"
                    >
                        E
                    </Flex>

                    <Box>
                        <Text
                            fontWeight="bold"
                            letterSpacing="2px"
                            fontSize="sm"
                        >
                            EMS
                        </Text>
                        <Text
                            fontSize="xs"
                            color="#D5B9B5"
                            letterSpacing="1px"
                        >
                            EMPLOYEE MANAGEMENT SYSTEM
                        </Text>
                    </Box>
                </HStack>

                {/* Main message */}
                <Box maxW="520px" zIndex={1}>
                    <Text
                        color="#DDAF9F"
                        fontSize="xs"
                        fontWeight="bold"
                        letterSpacing="3px"
                        mb={5}
                    >
                        ORGANIZATION STARTS HERE
                    </Text>

                    <Heading
                        fontSize={{ lg: '4xl', xl: '5xl' }}
                        lineHeight="1.15"
                        fontWeight="semibold"
                        mb={6}
                    >
                        Better people.
                        <br />
                        Better workplace.
                        <br />
                        <Text as="span" color="#DDAF9F">
                            Better together.
                        </Text>
                    </Heading>

                    <Text
                        color="#D9C6C4"
                        fontSize="md"
                        lineHeight="1.9"
                        maxW="420px"
                    >
                        A smarter way to organize employee information,
                        simplify daily operations, and manage your
                        workforce in one place.
                    </Text>

                    <HStack
                        mt={10}
                        gap={3}
                        align="center"
                    >
                        <Box w="35px" h="1px" bg="#DDAF9F" />
                        <Text
                            fontSize="xs"
                            letterSpacing="2px"
                            color="#D9C6C4"
                        >
                            SIMPLE. ORGANIZED. SECURE.
                        </Text>
                    </HStack>
                </Box>

                <Text
                    color="#BCA4A3"
                    fontSize="xs"
                    zIndex={1}
                >
                    © {new Date().getFullYear()} Employee Management System
                </Text>
            </Flex>

            {/* RIGHT LOGIN PANEL */}
            <Flex
                flex="1"
                align="center"
                justify="center"
                p={{ base: 5, md: 10 }}
            >
                <Box w="100%" maxW="430px">
                    {/* Mobile branding */}
                    <HStack
                        display={{ base: 'flex', lg: 'none' }}
                        mb={12}
                        gap={3}
                    >
                        <Flex
                            w="42px"
                            h="42px"
                            bg="#351820"
                            color="white"
                            borderRadius="xl"
                            align="center"
                            justify="center"
                            fontWeight="bold"
                            fontSize="lg"
                        >
                            E
                        </Flex>

                        <Box>
                            <Text
                                color="#351820"
                                fontWeight="bold"
                                letterSpacing="2px"
                            >
                                EMS
                            </Text>
                            <Text color="#8B7774" fontSize="xs">
                                PEOPLE MANAGEMENT
                            </Text>
                        </Box>
                    </HStack>

                    {/* Login heading */}
                    <Box mb={9}>
                        <Text
                            color="#9A5960"
                            fontSize="xs"
                            fontWeight="bold"
                            letterSpacing="3px"
                            mb={3}
                        >
                            WELCOME BACK
                        </Text>

                        <Heading
                            color="#351820"
                            fontSize={{ base: '3xl', md: '4xl' }}
                            fontWeight="bold"
                            mb={3}
                        >
                            Sign in to EMS
                        </Heading>

                        <Text color="#857572" fontSize="sm">
                            Enter your account details to continue.
                        </Text>
                    </Box>

                    {/* Login form */}
                    <form onSubmit={handleSubmit}>
                        <VStack align="stretch" gap={5}>
                            <Box>
                                <Text
                                    color="#49373A"
                                    fontSize="sm"
                                    fontWeight="semibold"
                                    mb={2}
                                >
                                    Email address
                                </Text>

                                <Input
                                    type="email"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    h="52px"
                                    px={4}
                                    bg="white"
                                    borderColor="#E6DCD5"
                                    borderRadius="lg"
                                    color="#351820"
                                    _placeholder={{ color: '#B6AAA5' }}
                                    _focus={{
                                        borderColor: '#8B3345',
                                        boxShadow: '0 0 0 1px #8B3345',
                                    }}
                                />
                            </Box>

                            <Box>
                                <HStack justify="space-between" mb={2}>
                                    <Text
                                        color="#49373A"
                                        fontSize="sm"
                                        fontWeight="semibold"
                                    >
                                        Password
                                    </Text>
                                </HStack>

                                <Box position="relative">
                                    <Input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        required
                                        h="52px"
                                        px={4}
                                        pr="85px"
                                        bg="white"
                                        borderColor="#E6DCD5"
                                        borderRadius="lg"
                                        color="#351820"
                                        _placeholder={{ color: '#B6AAA5' }}
                                        _focus={{
                                            borderColor: '#8B3345',
                                            boxShadow: '0 0 0 1px #8B3345',
                                        }}
                                    />

                                    <Button
                                        type="button"
                                        variant="plain"
                                        size="xs"
                                        position="absolute"
                                        right="12px"
                                        top="50%"
                                        transform="translateY(-50%)"
                                        color="#8B5960"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                    >
                                        {showPassword ? 'Hide' : 'Show'}
                                    </Button>
                                </Box>
                            </Box>

                            {error && (
                                <Box
                                    bg="#FCEAEA"
                                    border="1px solid #EBCACA"
                                    borderRadius="lg"
                                    p={3}
                                >
                                    <Text color="#A83232" fontSize="sm">
                                        {error}
                                    </Text>
                                </Box>
                            )}

                            <Button
                                type="submit"
                                loading={loading}
                                disabled={loading}
                                h="54px"
                                mt={2}
                                bg="#713343"
                                color="white"
                                borderRadius="lg"
                                fontWeight="semibold"
                                _hover={{ bg: '#552432' }}
                                _active={{ transform: 'scale(0.99)' }}
                            >
                                Sign In to Your Account
                            </Button>
                        </VStack>
                    </form>

                    {/* Footer */}
                    <Box mt={12} textAlign="center">
                        <Box
                            w="100%"
                            h="1px"
                            bg="#E7DDD7"
                            mb={5}
                        />

                        <Text color="#9B8B85" fontSize="xs">
                            Employee Management System
                        </Text>

                        <Text
                            color="#B4A7A1"
                            fontSize="xs"
                            mt={1}
                        >
                            Secure access for authorized personnel
                        </Text>
                    </Box>
                </Box>
            </Flex>
        </Flex>
    )
}

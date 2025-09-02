import { 
  Box, 
  Input, 
  Text, 
  VStack, 
  Heading,
  Flex,
  IconButton
} from "@chakra-ui/react"
import {
  Link as RouterLink,
  createFileRoute,
  redirect,
  useNavigate
} from "@tanstack/react-router"
import { type SubmitHandler, useForm } from "react-hook-form"
import { FiLock, FiUser, FiMail, FiArrowLeft } from "react-icons/fi"

import type { UserRegister } from "@/client"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { InputGroup } from "@/components/ui/input-group"
import { PasswordInput } from "@/components/ui/password-input"
import useAuth, { isLoggedIn } from "@/hooks/useAuth"
import { confirmPasswordRules, emailPattern, passwordRules } from "@/utils"

export const Route = createFileRoute("/signup")({
  component: SignUp,
  beforeLoad: async () => {
    if (isLoggedIn()) {
      throw redirect({
        to: "/",
      })
    }
  },
})

const ParticleBackground = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    opacity: Math.random() * 0.3 + 0.1,
  }))

  return (
    <Box position="absolute" top="0" left="0" right="0" bottom="0" overflow="hidden" zIndex="0">
      {particles.map((particle) => (
        <Box
          key={particle.id}
          position="absolute"
          left={`${particle.x}%`}
          top={`${particle.y}%`}
          w={`${particle.size}px`}
          h={`${particle.size}px`}
          bg={particle.id % 3 === 0 ? "blue.400" : particle.id % 2 === 0 ? "purple.400" : "cyan.400"}
          borderRadius="full"
          opacity={particle.opacity}
          animation={`pulse 3s ease-in-out infinite ${particle.id % 3 === 0 ? '2s' : particle.id % 2 === 0 ? '1s' : '0s'}`}
        />
      ))}
    </Box>
  )
}

interface UserRegisterForm extends UserRegister {
  confirm_password: string
}

function SignUp() {
  const { signUpMutation } = useAuth()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<UserRegisterForm>({
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      email: "",
      full_name: "",
      password: "",
      confirm_password: "",
    },
  })

  const onSubmit: SubmitHandler<UserRegisterForm> = (data) => {
    signUpMutation.mutate(data)
  }

  return (
    <Box
      minH="100vh"
      bg="linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f3460 100%)"
      color="white"
      position="relative"
      overflow="hidden"
    >
      {/* 粒子背景 */}
      <ParticleBackground />

      {/* 网格背景 */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        opacity="0.1"
        backgroundImage="radial-gradient(circle, cyan 1px, transparent 1px)"
        backgroundSize="50px 50px"
        zIndex="0"
      />

      {/* Back Button */}
      <Box position="absolute" top={8} left={8} zIndex="10">
        <IconButton
          variant="ghost"
          color="white"
          _hover={{ bg: "whiteAlpha.100", transform: "translateX(-2px)" }}
          onClick={() => navigate({ to: "/" })}
          aria-label="Back to Home"
        >
          <FiArrowLeft size={20} />
        </IconButton>
      </Box>

      <Flex align="center" justify="center" minH="100vh" position="relative" zIndex="1" py={8}>
        <Box
          bg="whiteAlpha.100"
          _dark={{ bg: "whiteAlpha.50" }}
          backdropFilter="blur(20px)"
          border="1px solid"
          borderColor="whiteAlpha.200"
          borderRadius="3xl"
          p={12}
          w="full"
          maxW="md"
          boxShadow="0 25px 50px rgba(0, 0, 0, 0.25)"
          position="relative"
          overflow="hidden"
        >
          {/* 背景光效 */}
          <Box
            position="absolute"
            top="0"
            left="0"
            right="0"
            bottom="0"
            bg="linear-gradient(135deg, cyan.400, purple.400, blue.400)"
            opacity="0.05"
          />
          
          <VStack gap={6} position="relative">
            {/* Logo区域 */}
            <VStack gap={4} textAlign="center">
              <Box
                w="80px"
                h="80px"
                position="relative"
                animation="float 3s ease-in-out infinite"
              >
                <Box
                  w="80px"
                  h="80px"
                  bg="linear-gradient(135deg, #1a365d, #2d5a8a, #4a90c2)"
                  borderRadius="50%"
                  position="relative"
                  overflow="hidden"
                  boxShadow="0 0 40px rgba(74, 144, 194, 0.4)"
                  bgImage="url('/assets/images/nibiru.png')"
                  bgSize="cover"
                >
                  {/* 行星环 */}
                  <Box
                    position="absolute"
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%) rotateX(75deg)"
                    w="100px"
                    h="100px"
                    border="1px solid"
                    borderColor="cyan.400"
                    borderRadius="50%"
                    opacity="0.6"
                    animation="rotate 20s linear infinite"
                  />
                </Box>
              </Box>
              
              <Heading
                as="h1"
                fontSize="3xl"
                fontWeight="900"
                bgGradient="linear(to-r, cyan.400, blue.400, purple.500)"
                bgClip="text"
                textAlign="center"
              >
                Join NIBIRU
              </Heading>
              
              <Text fontSize="lg" color="gray.300" textAlign="center">
                Create your account and start your future journey
              </Text>
            </VStack>

            {/* 注册表单 */}
            <Box
              as="form"
              onSubmit={handleSubmit(onSubmit)}
              w="full"
            >
              <VStack gap={5}>
                <Field
                  invalid={!!errors.full_name}
                  errorText={errors.full_name?.message}
                >
                  <InputGroup w="100%" startElement={<FiUser />}>
                    <Input
                      id="full_name"
                      minLength={3}
                      {...register("full_name", {
                        required: "Full name is required",
                      })}
                      placeholder="Full Name"
                      type="text"
                      bg="whiteAlpha.100"
                      border="1px solid"
                      borderColor="whiteAlpha.300"
                      color="white"
                      _placeholder={{ color: "gray.400" }}
                      _focus={{
                        borderColor: "cyan.400",
                        boxShadow: "0 0 0 1px rgba(0, 255, 255, 0.3)"
                      }}
                      fontSize="md"
                      p={6}
                    />
                  </InputGroup>
                </Field>

                <Field invalid={!!errors.email} errorText={errors.email?.message}>
                  <InputGroup w="100%" startElement={<FiMail />}>
                    <Input
                      id="email"
                      {...register("email", {
                        required: "Email is required",
                        pattern: emailPattern,
                      })}
                      placeholder="Email Address"
                      type="email"
                      bg="whiteAlpha.100"
                      border="1px solid"
                      borderColor="whiteAlpha.300"
                      color="white"
                      _placeholder={{ color: "gray.400" }}
                      _focus={{
                        borderColor: "cyan.400",
                        boxShadow: "0 0 0 1px rgba(0, 255, 255, 0.3)"
                      }}
                      fontSize="md"
                      p={6}
                    />
                  </InputGroup>
                </Field>
                
                <PasswordInput
                  type="password"
                  startElement={<FiLock />}
                  {...register("password", passwordRules())}
                  placeholder="Password"
                  errors={errors}
                  bg="whiteAlpha.100"
                  border="1px solid"
                  borderColor="whiteAlpha.300"
                  color="white"
                  _placeholder={{ color: "gray.400" }}
                  _focus={{
                    borderColor: "cyan.400",
                    boxShadow: "0 0 0 1px rgba(0, 255, 255, 0.3)"
                  }}
                  fontSize="md"
                  p={6}
                />
                
                <PasswordInput
                  type="confirm_password"
                  startElement={<FiLock />}
                  {...register("confirm_password", confirmPasswordRules(getValues))}
                  placeholder="Confirm Password"
                  errors={errors}
                  bg="whiteAlpha.100"
                  border="1px solid"
                  borderColor="whiteAlpha.300"
                  color="white"
                  _placeholder={{ color: "gray.400" }}
                  _focus={{
                    borderColor: "cyan.400",
                    boxShadow: "0 0 0 1px rgba(0, 255, 255, 0.3)"
                  }}
                  fontSize="md"
                  p={6}
                />
                
                <Button
                  type="submit"
                  loading={isSubmitting}
                  size="lg"
                  w="full"
                  bg="linear-gradient(135deg, cyan.400, blue.500)"
                  color="white"
                  _hover={{
                    bg: "linear-gradient(135deg, cyan.500, blue.600)",
                    transform: "translateY(-2px)",
                    boxShadow: "0 10px 30px rgba(0, 255, 255, 0.3)",
                  }}
                  transition="all 0.3s"
                  fontWeight="600"
                  fontSize="lg"
                  py={7}
                >
                  Create Account
                </Button>
                
                <Text color="gray.400" fontSize="md">
                  Already have an account?{" "}
                  <RouterLink to="/login">
                    <Text
                      as="span"
                      color="cyan.300"
                      _hover={{ color: "cyan.200", textDecoration: "underline" }}
                      fontWeight="600"
                    >
                      Sign In Now
                    </Text>
                  </RouterLink>
                </Text>
              </VStack>
            </Box>
          </VStack>
        </Box>
      </Flex>

      {/* CSS 动画 */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes rotate {
          from { transform: translate(-50%, -50%) rotateX(75deg) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotateX(75deg) rotate(360deg); }
        }
      `}</style>
    </Box>
  )
}

export default SignUp

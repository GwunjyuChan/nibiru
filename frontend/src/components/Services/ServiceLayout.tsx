import React, { ReactNode, useState, useEffect } from "react"
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
} from "@chakra-ui/react"
import { FiHome, FiChevronRight, FiArrowLeft } from "react-icons/fi"
import { useNavigate } from "@tanstack/react-router"
import Navigation from "@/components/Common/Navigation"

// Particle background component
const ParticleBackground = () => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; opacity: number }>>([])

  useEffect(() => {
    const particleArray = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.3 + 0.05,
    }))
    setParticles(particleArray)
  }, [])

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
          bg={particle.id % 3 === 0 ? "cyan.400" : particle.id % 2 === 0 ? "purple.400" : "blue.400"}
          borderRadius="full"
          opacity={particle.opacity}
          animation={`pulse 5s ease-in-out infinite ${particle.id % 3 === 0 ? '4s' : particle.id % 2 === 0 ? '2s' : '0s'}`}
        />
      ))}
    </Box>
  )
}

interface ServiceLayoutProps {
  title: string
  description: string
  icon: any
  children: ReactNode
  breadcrumbItems?: Array<{ label: string; href?: string }>
}

export default function ServiceLayout({
  title,
  description,
  icon,
  children,
  breadcrumbItems = [],
}: ServiceLayoutProps) {
  const navigate = useNavigate()

  return (
    <Box
      minH="100vh"
      bg="linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f3460 100%)"
      color="white"
      position="relative"
      overflow="hidden"
    >
      {/* Particle background */}
      <ParticleBackground />

      {/* Grid background */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        opacity="0.03"
        backgroundImage="radial-gradient(circle, cyan 1px, transparent 1px)"
        backgroundSize="30px 30px"
        zIndex="0"
      />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <Container maxW="8xl" position="relative" zIndex="1" pt={32}>
        {/* Back button */}
        <VStack gap={6} align="start" mb={12}>
          <Button
            variant="ghost"
            color="cyan.400"
            _hover={{
              bg: "whiteAlpha.100",
              transform: "translateX(-3px)",
            }}
            transition="all 0.2s"
            onClick={() => navigate({ to: "/services" })}
            size="sm"
          >
            <FiArrowLeft style={{ marginRight: 8 }} />
            Back to Service Center
          </Button>

          <HStack gap={3} fontSize="sm" color="gray.400">
            <Button
              variant="ghost"
              size="xs"
              color="gray.400"
              _hover={{ color: "cyan.400" }}
              onClick={() => navigate({ to: "/" })}
            >
              <FiHome style={{ marginRight: 4 }} />
              Home
            </Button>
            <FiChevronRight size={12} />
            <Button
              variant="ghost"
              size="xs"
              color="gray.400"
              _hover={{ color: "cyan.400" }}
              onClick={() => navigate({ to: "/services" })}
            >
              Services
            </Button>
            {breadcrumbItems.map((item, index) => (
              <HStack key={index} gap={1}>
                <FiChevronRight size={12} />
                <Text color="white" fontSize="sm">
                  {item.label}
                </Text>
              </HStack>
            ))}
          </HStack>
        </VStack>

        {/* Hero section */}
        <VStack gap={8} textAlign="center" mb={16}>
          <Box
            p={6}
            bg="linear-gradient(135deg, cyan.400, blue.500)"
            borderRadius="2xl"
            display="flex"
            alignItems="center"
            justifyContent="center"
            animation="float 3s ease-in-out infinite"
          >
            {React.createElement(icon, { size: 48, color: "white" })}
          </Box>

          <VStack gap={4}>
            <Heading
              as="h1"
              fontSize={{ base: "3xl", md: "5xl" }}
              fontWeight="900"
              bgGradient="linear(to-r, cyan.400, blue.400, purple.500)"
              bgClip="text"
              textAlign="center"
              letterSpacing="tight"
            >
              {title}
            </Heading>
            
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color="gray.300"
              maxW="600px"
              lineHeight="tall"
            >
              {description}
            </Text>
          </VStack>
        </VStack>

        {/* Service content */}
        <Box mb={20}>
          {children}
        </Box>

        {/* Bottom help section */}
        <Box py={16}>
          <Box
            bg="whiteAlpha.100"
            backdropFilter="blur(15px)"
            border="1px solid"
            borderColor="whiteAlpha.200"
            borderRadius="2xl"
            p={8}
            textAlign="center"
          >
            <VStack gap={4}>
              <Heading as="h3" fontSize="xl" color="white" fontWeight="600">
                Need Help?
              </Heading>
              <Text color="gray.400" fontSize="sm">
                If you encounter any issues while using our services, please feel free to contact our technical support team
              </Text>
              <HStack gap={4} mt={4}>
                <Button
                  variant="outline"
                  color="cyan.400"
                  borderColor="cyan.400"
                  _hover={{
                    bg: "cyan.400",
                    color: "white",
                    transform: "translateY(-2px)",
                  }}
                  transition="all 0.3s"
                  size="sm"
                >
                  View Documentation
                </Button>
                <Button
                  bg="linear-gradient(135deg, cyan.400, blue.500)"
                  color="white"
                  _hover={{
                    bg: "linear-gradient(135deg, cyan.500, blue.600)",
                    transform: "translateY(-2px)",
                  }}
                  transition="all 0.3s"
                  size="sm"
                >
                  Contact Support
                </Button>
              </HStack>
            </VStack>
          </Box>
        </Box>
      </Container>

      {/* CSS animation styles */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </Box>
  )
}
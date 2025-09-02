import { useState, useEffect } from "react"
import {
  Box,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  Text,
  Button,
  Icon,
  VStack,
  HStack,
  Badge,
} from "@chakra-ui/react"
import {
  FiTool,
  FiImage,
  FiArrowRight,
  FiStar,
  FiUsers,
  FiActivity,
  FiShield,
} from "react-icons/fi"
import { useNavigate } from "@tanstack/react-router"
import Navigation from "../../components/Common/Navigation"
import { createFileRoute} from "@tanstack/react-router"

export const Route = createFileRoute("/services/")({
  component: ServicesIndexPage,
})

// Particle background component
const ParticleBackground = () => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; opacity: number }>>([])

  useEffect(() => {
    const particleArray = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.3 + 0.1,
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
          animation={`pulse 4s ease-in-out infinite ${particle.id % 3 === 0 ? '3s' : particle.id % 2 === 0 ? '1.5s' : '0s'}`}
        />
      ))}
    </Box>
  )
}

// Service card component
const ServiceCard = ({ service, delay = 0 }: {
  service: {
    key: string
    label: string
    href: string
    icon: any
    description: string
    features: string[]
    status: "stable" | "beta" | "new" | "developing"
    users?: number
  }
  delay?: number
}) => {
  const navigate = useNavigate()
  
  const statusConfig = {
    stable: { color: "green", text: "Stable" },
    beta: { color: "orange", text: "Beta" },
    new: { color: "purple", text: "New" },
    developing: { color: "blue", text: "Developing" },
  }

  return (
    <Box
      bg="whiteAlpha.100"
      _dark={{ bg: "whiteAlpha.50" }}
      backdropFilter="blur(15px)"
      border="1px solid"
      borderColor="whiteAlpha.200"
      borderRadius="2xl"
      p={8}
      position="relative"
      overflow="hidden"
      _hover={{
        transform: "translateY(-8px) scale(1.02)",
        borderColor: "cyan.400",
        boxShadow: "0 25px 50px rgba(0, 255, 255, 0.15)",
      }}
      transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
      animation={`slideInUp 0.8s ease-out ${delay}s both`}
      cursor="pointer"
      onClick={() => navigate({ to: service.href })}
    >
      {/* Background glow effect */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg="linear-gradient(135deg, cyan.400, purple.400, blue.400)"
        opacity="0"
        _groupHover={{ opacity: "0.05" }}
        transition="opacity 0.4s"
      />
      
      <VStack gap={6} align="start" position="relative" h="full">
        {/* Icon and status */}
        <Flex justify="space-between" align="start" w="full">
          <Box
            p={4}
            bg="linear-gradient(135deg, cyan.400, blue.500)"
            borderRadius="xl"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Icon as={service.icon} boxSize={8} color="white" />
          </Box>
          <Badge
            colorScheme={statusConfig[service.status].color}
            variant="subtle"
            fontSize="xs"
            px={3}
            py={1}
            borderRadius="full"
          >
            {statusConfig[service.status].text}
          </Badge>
        </Flex>
        
        {/* Title and description */}
        <VStack gap={3} align="start" flex={1}>
          <Heading as="h3" fontSize="xl" color="white" fontWeight="600">
            {service.label}
          </Heading>
          
          <Text color="gray.300" lineHeight="tall" fontSize="sm">
            {service.description}
          </Text>
          
          {/* Features list */}
          <VStack gap={2} align="start" w="full">
            {service.features.slice(0, 3).map((feature, index) => (
              <HStack key={index} gap={2}>
                <Box w={1} h={1} bg="cyan.400" borderRadius="full" />
                <Text color="gray.400" fontSize="xs">
                  {feature}
                </Text>
              </HStack>
            ))}
          </VStack>
        </VStack>
        
        {/* Bottom info */}
        <HStack justify="space-between" w="full" pt={4} borderTop="1px solid" borderColor="whiteAlpha.200">
          {service.users && (
            <HStack gap={1}>
              <Icon as={FiUsers} boxSize={3} color="gray.400" />
              <Text color="gray.400" fontSize="xs">
                {service.users}+ Users
              </Text>
            </HStack>
          )}
          <HStack gap={1} color="cyan.400" _hover={{ gap: 2 }} transition="gap 0.2s">
            <Text fontSize="sm" fontWeight="500">
              Get Started
            </Text>
            <Icon as={FiArrowRight} boxSize={4} />
          </HStack>
        </HStack>
      </VStack>
    </Box>
  )
}

// Statistics card component
const StatsCard = ({ icon, number, label, color }: {
  icon: any
  number: string
  label: string
  color: string
}) => {
  return (
    <VStack gap={3} align="center" p={6} bg="whiteAlpha.100" borderRadius="xl" backdropFilter="blur(10px)">
      <Box p={3} bg={`${color}.500`} borderRadius="lg">
        <Icon as={icon} boxSize={6} color="white" />
      </Box>
      <Text fontSize="2xl" fontWeight="900" color="white">
        {number}
      </Text>
      <Text color="gray.400" fontSize="sm" textAlign="center">
        {label}
      </Text>
    </VStack>
  )
}

function ServicesIndexPage() {
  const services = [
    {
      key: "insurance",
      label: "Swiss Insurance",
      href: "/services/insurance",
      icon: FiShield,
      description: "Comprehensive insurance solution offering personal and property coverage with flexible plans. Protect what matters most with our reliable insurance services.",
      features: ["Student plans", "Optimized pricing"],
      status: "stable" as const,
      users: 10,
    },
    {
      key: "image",
      label: "Coming Soon: AI Tools",
      href: "/services/ai-tools",
      icon: FiImage,
      description: "coming soon...",
      features: ["coming soon..."],
      status: "developing" as const,
      users: 0,
    },
    // {
    //   key: "code",
    //   label: "Code Generation",
    //   href: "/services/code",
    //   icon: FiCode,
    //   description: "Intelligent code generator providing common code snippets and templates. Supports multiple programming languages for rapid boilerplate code generation.",
    //   features: ["Multi-language support", "Template generation", "Code snippet library", "Custom templates"],
    //   status: "beta" as const,
    //   users: 450,
    // },
    // {
    //   key: "data",
    //   label: "Data Processing",
    //   href: "/services/data",
    //   icon: FiDatabase,
    //   description: "Data conversion and analysis tools supporting multiple data formats including JSON, CSV, XML and more for conversion and processing.",
    //   features: ["Data format conversion", "JSON tools", "CSV processing", "Data validation"],
    //   status: "new" as const,
    //   users: 200,
    // },
  ]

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
        opacity="0.05"
        backgroundImage="radial-gradient(circle, cyan 1px, transparent 1px)"
        backgroundSize="40px 40px"
        zIndex="0"
      />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <Container maxW="8xl" position="relative" zIndex="1" pt={32}>
        {/* Hero section */}
        <VStack gap={12} textAlign="center" mb={20}>
          <VStack gap={6}>
            <Heading
              as="h1"
              fontSize={{ base: "3xl", md: "5xl", lg: "6xl" }}
              fontWeight="900"
              bgGradient="linear(to-r, cyan.400, blue.400, purple.500)"
              bgClip="text"
              textAlign="center"
              letterSpacing="tight"
            >
              Service Center
            </Heading>
            
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color="gray.300"
              maxW="600px"
              lineHeight="tall"
            >
              Explore our carefully crafted tools and services to make your work more efficient and convenient
            </Text>
          </VStack>

          {/* Statistics info */}
          <Grid
            templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
            gap={6}
            w="full"
            maxW="4xl"
          >
            <GridItem>
              <StatsCard
                icon={FiActivity}
                number="4"
                label="Available Services"
                color="cyan"
              />
            </GridItem>
            <GridItem>
              <StatsCard
                icon={FiUsers}
                number="2.6K+"
                label="Active Users"
                color="blue"
              />
            </GridItem>
            <GridItem>
              <StatsCard
                icon={FiStar}
                number="99.9%"
                label="Service Availability"
                color="purple"
              />
            </GridItem>
            <GridItem>
              <StatsCard
                icon={FiTool}
                number="24/7"
                label="Online Support"
                color="green"
              />
            </GridItem>
          </Grid>
        </VStack>

        {/* Service cards grid */}
        <Box mb={20}>
          <VStack gap={8} mb={16}>
            <Heading
              as="h2"
              fontSize={{ base: "2xl", md: "4xl" }}
              fontWeight="800"
              bgGradient="linear(to-r, cyan.400, purple.400)"
              bgClip="text"
              textAlign="center"
            >
              Featured Services
            </Heading>
            <Text
              fontSize="lg"
              color="gray.400"
              maxW="500px"
              textAlign="center"
              lineHeight="tall"
            >
              Each service is carefully designed and optimized to provide you with the best user experience
            </Text>
          </VStack>

          <Grid
            templateColumns={{
              base: "1fr",
              md: "repeat(2, 1fr)",
            }}
            gap={8}
            w="full"
          >
            {services.map((service, index) => (
              <GridItem key={service.key}>
                <ServiceCard
                  service={service}
                  delay={index * 0.1}
                />
              </GridItem>
            ))}
          </Grid>
        </Box>

        {/* CTA section */}
        <Box py={20}>
          <Box
            bg="linear-gradient(135deg, rgba(0, 255, 255, 0.1), rgba(128, 0, 255, 0.1))"
            backdropFilter="blur(20px)"
            border="1px solid"
            borderColor="whiteAlpha.200"
            borderRadius="3xl"
            p={12}
            textAlign="center"
            position="relative"
            overflow="hidden"
          >
            {/* Background glow effect */}
            <Box
              position="absolute"
              top="-50%"
              left="-50%"
              w="200%"
              h="200%"
              bg="radial-gradient(circle, cyan.400 0%, transparent 50%)"
              opacity="0.03"
              animation="rotate 30s linear infinite"
            />

            <VStack gap={6} position="relative">
              <Heading
                as="h2"
                fontSize={{ base: "2xl", md: "4xl" }}
                fontWeight="900"
                color="white"
              >
                Need Custom Services?
              </Heading>
              
              <Text fontSize="lg" color="gray.300" maxW="500px">
                If you have special requirements or want customized solutions, please contact our team
              </Text>
              
              <HStack gap={4} mt={4}>
                <Button
                  size="lg"
                  bg="linear-gradient(135deg, cyan.400, purple.500)"
                  color="white"
                  _hover={{
                    transform: "translateY(-2px) scale(1.05)",
                    boxShadow: "0 20px 40px rgba(0, 255, 255, 0.3)",
                  }}
                  transition="all 0.3s"
                  px={8}
                  py={6}
                  fontSize="lg"
                  fontWeight="600"
                  borderRadius="full"
                >
                  Contact Us
                  <FiArrowRight style={{ marginLeft: 8 }} />
                </Button>
                
                <Button
                  size="lg"
                  variant="ghost"
                  color="white"
                  borderColor="cyan.400"
                  border="2px solid"
                  _hover={{
                    bg: "whiteAlpha.100",
                    borderColor: "cyan.300",
                    transform: "translateY(-2px)",
                  }}
                  transition="all 0.3s"
                  px={8}
                  py={6}
                  fontSize="lg"
                  fontWeight="600"
                  borderRadius="full"
                >
                  View Documentation
                </Button>
              </HStack>
            </VStack>
          </Box>
        </Box>
      </Container>

      {/* CSS animation styles */}
      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(60px);
          }
          to {
            opacity: 1;
            transform: translateY(0px);
          }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </Box>
  )
}
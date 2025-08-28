import {
  Box,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Icon,
} from "@chakra-ui/react"
import { FiArrowRight, FiGithub, FiExternalLink, FiCode } from "react-icons/fi"
import { useNavigate } from "@tanstack/react-router"
import { useLanguage } from "@/contexts/LanguageContext"
import Navigation from "../Common/Navigation"

const ProjectCard = ({ 
  titleKey, 
  descriptionKey, 
  techStack, 
  demoUrl, 
  githubUrl, 
  projectUrl,
  gradient 
}: {
  titleKey: string
  descriptionKey: string
  techStack: string[]
  demoUrl?: string
  githubUrl?: string
  projectUrl: string
  gradient: string
}) => {
  const { t } = useLanguage()
  const navigate = useNavigate()
  
  return (
    <Box
      bg="whiteAlpha.100"
      backdropFilter="blur(10px)"
      border="1px solid"
      borderColor="whiteAlpha.200"
      borderRadius="2xl"
      p={8}
      position="relative"
      overflow="hidden"
      _hover={{
        transform: "translateY(-8px) scale(1.02)",
        borderColor: "cyan.400",
        boxShadow: "0 20px 40px rgba(0, 255, 255, 0.1)",
      }}
      transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
      cursor="pointer"
      onClick={() => navigate({ to: projectUrl })}
    >
      {/* Background gradient */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg={gradient}
        opacity="0"
        _groupHover={{ opacity: "0.05" }}
        transition="opacity 0.4s"
      />
      
      <VStack gap={6} align="start" position="relative">
        <Box
          p={4}
          bg="linear-gradient(135deg, cyan.400, blue.500)"
          borderRadius="xl"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Icon as={FiCode} boxSize={8} color="white" />
        </Box>
        
        <VStack gap={3} align="start" w="full">
          <Heading as="h3" fontSize="2xl" color="white">
            {t(titleKey)}
          </Heading>
          
          <Text color="gray.300" lineHeight="tall" fontSize="md">
            {t(descriptionKey)}
          </Text>
          
          {/* Tech Stack */}
          <HStack wrap="wrap" gap={2}>
            {techStack.map((tech) => (
              <Box
                key={tech}
                px={3}
                py={1}
                bg="whiteAlpha.200"
                borderRadius="full"
                fontSize="sm"
                color="cyan.300"
                border="1px solid"
                borderColor="whiteAlpha.300"
              >
                {tech}
              </Box>
            ))}
          </HStack>
        </VStack>
        
        {/* Action Buttons */}
        <HStack gap={4} w="full" pt={2}>
          <Button
            size="sm"
            variant="ghost"
            color="cyan.300"
            _hover={{ bg: "whiteAlpha.200" }}
            flex={1}
            onClick={(e) => {
              e.stopPropagation()
              navigate({ to: projectUrl })
            }}
          >
            {t("projects.viewDetails")} <FiArrowRight />
          </Button>
          
          {githubUrl && (
            <Button
              size="sm"
              variant="ghost"
              color="gray.300"
              _hover={{ bg: "whiteAlpha.200" }}
              onClick={(e) => {
                e.stopPropagation()
                window.open(githubUrl, '_blank')
              }}
            >
              <FiGithub />
            </Button>
          )}
          
          {demoUrl && (
            <Button
              size="sm"
              variant="ghost"
              color="gray.300"
              _hover={{ bg: "whiteAlpha.200" }}
              onClick={(e) => {
                e.stopPropagation()
                window.open(demoUrl, '_blank')
              }}
            >
              <FiExternalLink />
            </Button>
          )}
        </HStack>
      </VStack>
    </Box>
  )
}

const projects = [
  {
    titleKey: "projects.xauction.title",
    descriptionKey: "projects.xauction.desc",
    techStack: ["React", "Node.js", "MongoDB", "Socket.io"],
    projectUrl: "/projects/x-auction",
    githubUrl: "https://github.com/example/x-auction",
    demoUrl: "https://x-auction.demo.com",
    gradient: "linear-gradient(135deg, #667eea, #764ba2)",
  },
  {
    titleKey: "projects.diverrec.title",
    descriptionKey: "projects.diverrec.desc",
    techStack: ["Python", "TensorFlow", "FastAPI", "PostgreSQL"],
    projectUrl: "/projects/diver-rec",
    githubUrl: "https://github.com/example/diver-rec",
    gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
  },
  {
    titleKey: "projects.pegasus.title",
    descriptionKey: "projects.pegasus.desc",
    techStack: ["Vue.js", "TypeScript", "Docker", "Redis"],
    projectUrl: "/projects/pegasus",
    githubUrl: "https://github.com/example/pegasus",
    demoUrl: "https://pegasus.demo.com",
    gradient: "linear-gradient(135deg, #4facfe, #00f2fe)",
  },
  {
    titleKey: "projects.omc.title",
    descriptionKey: "projects.omc.desc",
    techStack: ["React Native", "GraphQL", "AWS", "DynamoDB"],
    projectUrl: "/projects/omc",
    gradient: "linear-gradient(135deg, #43e97b, #38f9d7)",
  },
]

export default function ProjectsPage() {
  const { t } = useLanguage()

  return (
    <Box
      minH="100vh"
      bg="linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f3460 100%)"
      color="white"
      position="relative"
      overflow="hidden"
    >
      {/* Particle Background */}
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

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <Container maxW="8xl" position="relative" zIndex="1">
        <Flex direction="column" pt={32} pb={20}>
          {/* Header */}
          <VStack gap={8} textAlign="center" mb={16}>
            <Heading
              as="h1"
              fontSize={{ base: "4xl", md: "6xl", lg: "7xl" }}
              fontWeight="900"
              bgGradient="linear(to-r, cyan.400, blue.400, purple.500)"
              bgClip="text"
              letterSpacing="tight"
            >
              {t("projects.title")}
            </Heading>
            
            <Text
              fontSize={{ base: "lg", md: "2xl" }}
              color="gray.300"
              maxW="800px"
              lineHeight="tall"
            >
              {t("projects.subtitle")}
            </Text>
          </VStack>

          {/* Projects Grid */}
          <Grid
            templateColumns={{
              base: "1fr",
              md: "repeat(2, 1fr)",
            }}
            gap={8}
            w="full"
          >
            {projects.map((project, index) => (
              <GridItem key={index}>
                <ProjectCard {...project} />
              </GridItem>
            ))}
          </Grid>
        </Flex>
      </Container>
    </Box>
  )
}
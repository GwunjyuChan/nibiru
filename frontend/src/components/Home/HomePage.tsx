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
} from "@chakra-ui/react"
import {
  FiZap,
  FiCpu,
  FiDatabase,
  FiShield,
  FiTrendingUp,
  FiGlobe,
  FiArrowRight,
  FiPlay,
} from "react-icons/fi"

import Carousel from "./Carousel"
import Navigation from "../Common/Navigation"
import { useLanguage } from "@/contexts/LanguageContext"

// 粒子背景组件
const ParticleBackground = () => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; opacity: number }>>([])

  useEffect(() => {
    const particleArray = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.5 + 0.1,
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
          bg={particle.id % 3 === 0 ? "blue.400" : particle.id % 2 === 0 ? "purple.400" : "cyan.400"}
          borderRadius="full"
          opacity={particle.opacity}
          animation={`pulse 3s ease-in-out infinite ${particle.id % 3 === 0 ? '2s' : particle.id % 2 === 0 ? '1s' : '0s'}`}
        />
      ))}
    </Box>
  )
}

// 科技感卡片组件
const TechCard = ({ icon, titleKey, descriptionKey, delay = 0 }: {
  icon: any
  titleKey: string
  descriptionKey: string
  delay?: number
}) => {
  const { t } = useLanguage()
  
  return (
    <Box
    bg="whiteAlpha.100"
    _dark={{ bg: "whiteAlpha.50" }}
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
    animation={`slideInUp 0.8s ease-out ${delay}s both`}
  >
    {/* 背景光效 */}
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
    
    <VStack gap={4} align="start" position="relative">
      <Box
        p={4}
        bg="linear-gradient(135deg, cyan.400, blue.500)"
        borderRadius="xl"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Icon as={icon} boxSize={8} color="white" />
      </Box>
      
      <Heading as="h3" fontSize="xl" color="white">
        {t(titleKey)}
      </Heading>
      
      <Text color="gray.300" lineHeight="tall">
        {t(descriptionKey)}
      </Text>
    </VStack>
  </Box>
  )
}

// 统计数字组件
const StatsCounter = ({ number, labelKey, suffix = "" }: {
  number: number
  labelKey: string
  suffix?: string
}) => {
  const { t } = useLanguage()
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = number / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= number) {
        setCount(number)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [number])

  return (
    <VStack gap={2}>
      <Text fontSize="4xl" fontWeight="900" color="cyan.400">
        {count.toLocaleString()}{suffix}
      </Text>
      <Text color="gray.400" textAlign="center" fontSize="sm">
        {t(labelKey)}
      </Text>
    </VStack>
  )
}

const features = [
  {
    icon: FiCpu,
    titleKey: "features.ai.title",
    descriptionKey: "features.ai.desc",
  },
  {
    icon: FiDatabase,
    titleKey: "features.database.title",
    descriptionKey: "features.database.desc",
  },
  {
    icon: FiShield,
    titleKey: "features.security.title",
    descriptionKey: "features.security.desc",
  },
  {
    icon: FiTrendingUp,
    titleKey: "features.analytics.title",
    descriptionKey: "features.analytics.desc",
  },
  {
    icon: FiGlobe,
    titleKey: "features.global.title",
    descriptionKey: "features.global.desc",
  },
  {
    icon: FiZap,
    titleKey: "features.performance.title",
    descriptionKey: "features.performance.desc",
  },
]

export default function HomePage() {
  const { t } = useLanguage()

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

      {/* 导航栏 */}
      <Navigation />

      {/* 主要内容 */}
      <Container maxW="8xl" position="relative" zIndex="1">
        {/* Hero区域 */}
        <Flex direction="column" align="center" pt={32} pb={10}>
          {/* Logo和标题 */}
          <VStack gap={8} textAlign="center" mb={12}>
            <Box
              w="120px"
              h="120px"
              position="relative"
              animation="float 3s ease-in-out infinite"
            >
              {/* 主行星体 */}
              <Box
                w="120px"
                h="120px"
                bg="linear-gradient(135deg, #1a365d, #2d5a8a, #4a90c2)"
                borderRadius="50%"
                position="relative"
                overflow="hidden"
                boxShadow="0 0 60px rgba(74, 144, 194, 0.4)"
                bgImage={"url('/assets/images/nibiru.png')"}
              >
                {/* 行星表面纹理 */}
                <Box
                  position="absolute"
                  top="20%"
                  left="10%"
                  w="30px"
                  h="30px"
                  bg="rgba(96, 165, 250, 0.3)"
                  borderRadius="50%"
                />
                <Box
                  position="absolute"
                  bottom="30%"
                  right="20%"
                  w="20px"
                  h="20px"
                  bg="rgba(139, 92, 246, 0.3)"
                  borderRadius="50%"
                />
                <Box
                  position="absolute"
                  top="50%"
                  left="50%"
                  transform="translate(-50%, -50%)"
                  w="15px"
                  h="15px"
                  bg="rgba(34, 211, 238, 0.4)"
                  borderRadius="50%"
                />
              </Box>
              
              {/* 行星环 */}
              <Box
                position="absolute"
                top="50%"
                left="50%"
                transform="translate(-50%, -50%) rotateX(75deg)"
                w="160px"
                h="160px"
                border="2px solid"
                borderColor="cyan.400"
                borderRadius="50%"
                opacity="0.6"
                animation="rotate 20s linear infinite"
              />
              
              {/* 外层光环 */}
              <Box
                position="absolute"
                top="50%"
                left="50%"
                transform="translate(-50%, -50%)"
                w="140px"
                h="140px"
                border="1px solid"
                borderColor="blue.300"
                borderRadius="50%"
                opacity="0.4"
                animation="pulse 3s ease-in-out infinite"
              />
            </Box>

            <Heading
              as="h1"
              fontSize={{ base: "4xl", md: "6xl", lg: "7xl" }}
              fontWeight="900"
              bgGradient="linear(to-r, cyan.400, blue.400, purple.500)"
              bgClip="text"
              textAlign="center"
              letterSpacing="tight"
              mb={6}
            >
              {t("hero.title")}
            </Heading>

            <Text
              fontSize={{ base: "lg", md: "2xl" }}
              color="gray.300"
              maxW="800px"
              lineHeight="tall"
              textAlign="center"
            >
              {t("hero.subtitle")}
            </Text>

            {/* 动作按钮 */}
            <HStack gap={6} mt={8}>
              <Button
                size="lg"
                bg="linear-gradient(135deg, cyan.400, blue.500)"
                color="white"
                _hover={{
                  bg: "linear-gradient(135deg, cyan.500, blue.600)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 10px 30px rgba(0, 255, 255, 0.3)",
                }}
                transition="all 0.3s"
                px={8}
                py={6}
                borderRadius="full"
                fontSize="lg"
                fontWeight="600"
              >
                {t("hero.explore")} <FiArrowRight />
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
                borderRadius="full"
                fontSize="lg"
                fontWeight="600"
              >
                <FiPlay /> {t("hero.demo")}
              </Button>
            </HStack>
          </VStack>

          {/* 轮播图区域 */}
          <Box w="full" maxW="6xl" mb={20}>
            <Carousel />
          </Box>

          {/* 统计数据 */}
          <Grid
            templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
            gap={8}
            w="full"
            maxW="4xl"
            mb={20}
          >
            <GridItem>
              <StatsCounter number={500} labelKey="stats.clients" suffix="+" />
            </GridItem>
            <GridItem>
              <StatsCounter number={99} labelKey="stats.availability" suffix="%" />
            </GridItem>
            <GridItem>
              <StatsCounter number={1000000} labelKey="stats.dataProcessing" suffix="+" />
            </GridItem>
            <GridItem>
              <StatsCounter number={24} labelKey="stats.service" suffix="H" />
            </GridItem>
          </Grid>
        </Flex>

        {/* 功能特性区域 */}
        <Box py={20}>
          <VStack gap={12} align="center">
            <VStack gap={4} textAlign="center">
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "5xl" }}
                fontWeight="900"
                bgGradient="linear(to-r, cyan.400, purple.400)"
                bgClip="text"
              >
                {t("features.title")}
              </Heading>
              <Text
                fontSize="xl"
                color="gray.400"
                maxW="600px"
                lineHeight="tall"
              >
                {t("features.subtitle")}
              </Text>
            </VStack>

            <Grid
              templateColumns={{
                base: "1fr",
                md: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              }}
              gap={8}
              w="full"
            >
              {features.map((feature, index) => (
                <GridItem key={index}>
                  <TechCard
                    icon={feature.icon}
                    titleKey={feature.titleKey}
                    descriptionKey={feature.descriptionKey}
                    delay={index * 0.2}
                  />
                </GridItem>
              ))}
            </Grid>
          </VStack>
        </Box>

        {/* 底部CTA */}
        <Box py={20}>
          <Box
            bg="linear-gradient(135deg, rgba(0, 255, 255, 0.1), rgba(128, 0, 255, 0.1))"
            backdropFilter="blur(20px)"
            border="1px solid"
            borderColor="whiteAlpha.200"
            borderRadius="3xl"
            p={16}
            textAlign="center"
            position="relative"
            overflow="hidden"
          >
            {/* 背景光效 */}
            <Box
              position="absolute"
              top="-50%"
              left="-50%"
              w="200%"
              h="200%"
              bg="radial-gradient(circle, cyan.400 0%, transparent 50%)"
              opacity="0.05"
              animation="rotate 20s linear infinite"
            />

            <VStack gap={8} position="relative">
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "5xl" }}
                fontWeight="900"
                color="white"
              >
                {t("cta.title")}
              </Heading>
              
              <Text fontSize="xl" color="gray.300" maxW="600px">
                {t("cta.subtitle")}
              </Text>
              
              <Button
                size="xl"
                bg="linear-gradient(135deg, cyan.400, purple.500)"
                color="white"
                _hover={{
                  transform: "translateY(-3px) scale(1.05)",
                  boxShadow: "0 20px 50px rgba(0, 255, 255, 0.4)",
                }}
                transition="all 0.3s"
                px={12}
                py={8}
                fontSize="xl"
                fontWeight="700"
                borderRadius="full"
              >
                {t("cta.button")} <FiArrowRight />
              </Button>
            </VStack>
          </Box>
        </Box>
      </Container>

      {/* CSS 动画样式 */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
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
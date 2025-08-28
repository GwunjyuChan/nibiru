import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Badge,
} from "@chakra-ui/react"
import { FiArrowLeft, FiGithub } from "react-icons/fi"
import { useLanguage } from "@/contexts/LanguageContext"
import Navigation from "../Common/Navigation"

export default function DiverRecPage() {
  const { t } = useLanguage()

  return (
    <Box
      minH="100vh"
      bg="linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f3460 100%)"
      color="white"
      position="relative"
      overflow="hidden"
    >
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

      <Navigation />

      <Container maxW="8xl" position="relative" zIndex="1">
        <Flex direction="column" pt={32} pb={20}>
          <Button
            variant="ghost"
            color="cyan.300"
            size="sm"
            alignSelf="flex-start"
            mb={8}
            onClick={() => window.history.back()}
            _hover={{ bg: "whiteAlpha.200" }}
          >
            <FiArrowLeft /> {t("projects.backToProjects")}
          </Button>

          <VStack gap={8} align="start" mb={16}>
            <HStack gap={4}>
              <Heading
                as="h1"
                fontSize={{ base: "3xl", md: "5xl" }}
                fontWeight="900"
                bgGradient="linear(to-r, pink.400, red.500)"
                bgClip="text"
              >
                {t("projects.diverrec.title")}
              </Heading>
              <Badge
                colorScheme="orange"
                variant="subtle"
                px={3}
                py={1}
                borderRadius="full"
              >
                {t("projects.status.inDevelopment")}
              </Badge>
            </HStack>
            
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color="gray.300"
              maxW="800px"
              lineHeight="tall"
            >
              {t("projects.diverrec.longDesc")}
            </Text>

            <HStack gap={4}>
              <Button
                size="lg"
                variant="outline"
                borderColor="pink.400"
                color="pink.300"
                _hover={{
                  bg: "whiteAlpha.100",
                  transform: "translateY(-2px)",
                }}
                transition="all 0.3s"
              >
                <FiGithub /> {t("projects.viewCode")}
              </Button>
            </HStack>
          </VStack>

          <Text color="gray.400" fontSize="lg">
            {t("projects.comingSoon")}
          </Text>
        </Flex>
      </Container>
    </Box>
  )
}
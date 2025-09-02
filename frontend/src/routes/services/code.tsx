import { createFileRoute } from "@tanstack/react-router"
import {
  Box,
  Heading,
  Text,
  VStack,
} from "@chakra-ui/react"
import { FiCode } from "react-icons/fi"
import ServiceLayout from "@/components/Services/ServiceLayout"

export const Route = createFileRoute("/services/code")({
  component: CodePage,
})

function CodePage() {
  return (
    <ServiceLayout
      title="Code Generation"
      description="Intelligent code generator for quickly creating common code snippets and templates"
      icon={FiCode}
      breadcrumbItems={[{ label: "Code Generation" }]}
    >
      <VStack gap={8}>
        <Box
          w="full"
          bg="whiteAlpha.100"
          backdropFilter="blur(10px)"
          border="1px solid"
          borderColor="whiteAlpha.200"
          borderRadius="xl"
          p={8}
          textAlign="center"
        >
          <FiCode size={64} color="cyan" style={{ margin: "0 auto 16px" }} />
          <Heading as="h3" fontSize="xl" color="white" mb={4}>
            Code Generation Tools Under Development
          </Heading>
          <Text color="gray.400">
            Stay tuned for intelligent code generation features
          </Text>
        </Box>
      </VStack>
    </ServiceLayout>
  )
}
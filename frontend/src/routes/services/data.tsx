import { createFileRoute } from "@tanstack/react-router"
import {
  Box,
  Heading,
  Text,
  VStack,
} from "@chakra-ui/react"
import { FiDatabase } from "react-icons/fi"
import ServiceLayout from "@/components/Services/ServiceLayout"

export const Route = createFileRoute("/services/data")({
  component: DataPage,
})

function DataPage() {
  return (
    <ServiceLayout
      title="Data Processing"
      description="Data conversion and analysis tools supporting multiple data format conversion and processing"
      icon={FiDatabase}
      breadcrumbItems={[{ label: "Data Processing" }]}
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
          <FiDatabase size={64} color="cyan" style={{ margin: "0 auto 16px" }} />
          <Heading as="h3" fontSize="xl" color="white" mb={4}>
            Data Processing Tools Under Development
          </Heading>
          <Text color="gray.400">
            Stay tuned for data conversion and analysis features
          </Text>
        </Box>
      </VStack>
    </ServiceLayout>
  )
}
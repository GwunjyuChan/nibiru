import { createFileRoute } from "@tanstack/react-router"
import {
  Box,
  Heading,
  Text,
  VStack,
} from "@chakra-ui/react"
import { FiImage } from "react-icons/fi"
import ServiceLayout from "@/components/Services/ServiceLayout"

export const Route = createFileRoute("/services/image")({
  component: ImagePage,
})

function ImagePage() {
  return (
    <ServiceLayout
      title="Image Processing"
      description="Powerful image processing toolkit supporting compression, format conversion and more"
      icon={FiImage}
      breadcrumbItems={[{ label: "Image Processing" }]}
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
          <FiImage size={64} color="cyan" style={{ margin: "0 auto 16px" }} />
          <Heading as="h3" fontSize="xl" color="white" mb={4}>
            Image Processing Tools Under Development
          </Heading>
          <Text color="gray.400">
            Stay tuned for powerful image processing features
          </Text>
        </Box>
      </VStack>
    </ServiceLayout>
  )
}
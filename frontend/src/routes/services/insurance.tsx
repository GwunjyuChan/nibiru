import { createFileRoute } from "@tanstack/react-router"
import {
  Box,
  Heading,
  Text,
  VStack,
} from "@chakra-ui/react"
import { FiShield } from "react-icons/fi"
import ServiceLayout from "@/components/Services/ServiceLayout"

export const Route = createFileRoute("/services/insurance")({
  component: InsurancePage,
})

function InsurancePage() {
  return (
    <ServiceLayout
      title="Swiss Insurance"
      description="Comprehensive insurance solution offering personal and property coverage with flexible plans"
      icon={FiShield}
      breadcrumbItems={[{ label: "Swiss Insurance" }]}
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
          <FiShield size={64} color="cyan" style={{ margin: "0 auto 16px" }} />
          <Heading as="h3" fontSize="xl" color="white" mb={4}>
            Swiss Insurance Services Available
          </Heading>
          <Text color="gray.400">
            Comprehensive insurance plans for students and individuals
          </Text>
        </Box>
      </VStack>
    </ServiceLayout>
  )
}

// // routes/services/insurance.tsx
// import { createFileRoute } from "@tanstack/react-router"

// export const Route = createFileRoute("/services/insurance")({
//   component: InsurancePage,
// })

// function InsurancePage() {
//   console.log("✅ InsurancePage mounted")
//   return (
//     <div style={{ padding: "2rem" }}>
//       <h2>Insurance Service</h2>
//       <p>This is the insurance sub-page under /services.</p>
//     </div>
//   )
// }

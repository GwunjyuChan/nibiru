import { useState } from "react"
import {
  Box,
  Grid,
  GridItem,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Textarea,
  Badge,
} from "@chakra-ui/react"
import {
  FiTool,
  FiCode,
  FiCopy,
  FiRefreshCw,
} from "react-icons/fi"
import { createFileRoute } from "@tanstack/react-router"
import ServiceLayout from "@/components/Services/ServiceLayout"

export const Route = createFileRoute("/services/tools")({
  component: ToolsPage,
})

// Tool card component
const ToolCard = ({ 
  title, 
  description, 
  children, 
  badge 
}: {
  title: string
  description: string
  children: React.ReactNode
  badge?: string
}) => {
  return (
    <Box
      bg="whiteAlpha.100"
      backdropFilter="blur(15px)"
      border="1px solid"
      borderColor="whiteAlpha.200"
      borderRadius="2xl"
      p={6}
      _hover={{
        borderColor: "cyan.400",
        boxShadow: "0 10px 30px rgba(0, 255, 255, 0.1)",
      }}
      transition="all 0.3s"
    >
      <VStack gap={4} align="start" h="full">
        <HStack gap={3} justify="space-between" w="full">
          <HStack gap={3}>
            <Box
              p={2}
              bg="linear-gradient(135deg, cyan.400, blue.500)"
              borderRadius="lg"
              color="white"
            >
              <FiCode size={20} />
            </Box>
            <VStack gap={1} align="start">
              <Heading as="h3" fontSize="lg" color="white" fontWeight="600">
                {title}
              </Heading>
              <Text color="gray.400" fontSize="sm">
                {description}
              </Text>
            </VStack>
          </HStack>
          {badge && (
            <Badge colorScheme="purple" variant="subtle" fontSize="xs">
              {badge}
            </Badge>
          )}
        </HStack>
        
        <Box flex={1} w="full">
          {children}
        </Box>
      </VStack>
    </Box>
  )
}

// JSON formatting tool
const JsonFormatter = () => {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [error, setError] = useState("")

  const formatJson = () => {
    try {
      if (!input.trim()) {
        setError("Please enter JSON data")
        return
      }
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed, null, 2))
      setError("")
    } catch (e) {
      setError("Invalid JSON format")
      setOutput("")
    }
  }

  const copyToClipboard = () => {
    if (output) {
      navigator.clipboard.writeText(output)
    }
  }

  return (
    <VStack gap={4}>
      <VStack gap={2} w="full">
        <Text color="gray.300" fontSize="sm" alignSelf="start">
          Enter JSON data:
        </Text>
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"name": "example", "data": [1, 2, 3]}'
          rows={4}
          bg="whiteAlpha.100"
          border="1px solid"
          borderColor="whiteAlpha.300"
          _focus={{
            borderColor: "cyan.400",
            boxShadow: "0 0 0 1px var(--chakra-colors-cyan-400)",
          }}
          color="white"
          resize="vertical"
        />
      </VStack>

      <HStack gap={3} w="full">
        <Button
          onClick={formatJson}
          bg="linear-gradient(135deg, cyan.400, blue.500)"
          color="white"
          _hover={{
            bg: "linear-gradient(135deg, cyan.500, blue.600)",
          }}
          size="sm"
        >
          <FiCode style={{ marginRight: 8 }} />
          Format
        </Button>
        <Button
          variant="outline"
          borderColor="whiteAlpha.300"
          color="white"
          _hover={{ borderColor: "cyan.400", bg: "whiteAlpha.100" }}
          size="sm"
          onClick={() => {
            setInput("")
            setOutput("")
            setError("")
          }}
        >
          <FiRefreshCw style={{ marginRight: 8 }} />
          Clear
        </Button>
      </HStack>

      {error && (
        <Text color="red.400" fontSize="sm" w="full">
          Error: {error}
        </Text>
      )}

      {output && (
        <VStack gap={2} w="full">
          <HStack justify="space-between" w="full">
            <Text color="gray.300" fontSize="sm">
              Formatted result:
            </Text>
            <Button
              variant="ghost"
              size="xs"
              color="cyan.400"
              _hover={{ bg: "whiteAlpha.100" }}
              onClick={copyToClipboard}
            >
              <FiCopy size={12} style={{ marginRight: 4 }} />
              Copy
            </Button>
          </HStack>
          <Textarea
            value={output}
            readOnly
            rows={6}
            bg="gray.900"
            border="1px solid"
            borderColor="whiteAlpha.300"
            color="green.300"
            fontSize="sm"
            fontFamily="mono"
            resize="vertical"
          />
        </VStack>
      )}
    </VStack>
  )
}

function ToolsPage() {
  return (
    <ServiceLayout
      title="Development Tools"
      description="Various practical development and productivity tools to help improve your work efficiency"
      icon={FiTool}
      breadcrumbItems={[{ label: "Development Tools" }]}
    >
      <VStack gap={12}>
        {/* Tools introduction */}
        <Box w="full">
          <VStack gap={6} align="start">
            <Heading as="h2" fontSize="2xl" color="white" fontWeight="700">
              Utility Toolkit
            </Heading>
            <Text color="gray.400" lineHeight="tall">
              Here you'll find various commonly used development tools, including data formatting, encoding conversion, text processing and more.
              All tools run locally in your browser, ensuring your data security.
            </Text>
          </VStack>
        </Box>

        {/* Tools grid */}
        <Grid
          templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }}
          gap={8}
          w="full"
        >
          <GridItem>
            <ToolCard
              title="JSON Formatter"
              description="Beautify and validate JSON data format"
              badge="Popular"
            >
              <JsonFormatter />
            </ToolCard>
          </GridItem>

          <GridItem>
            <ToolCard
              title="More Tools"
              description="More practical tools are under development..."
              badge="Coming Soon"
            >
              <VStack gap={4} py={8} opacity={0.6}>
                <FiTool size={32} color="gray" />
                <Text color="gray.500" fontSize="sm" textAlign="center">
                  Stay tuned for more practical tools
                </Text>
              </VStack>
            </ToolCard>
          </GridItem>
        </Grid>

        {/* Usage tips */}
        <Box
          w="full"
          bg="whiteAlpha.100"
          backdropFilter="blur(10px)"
          border="1px solid"
          borderColor="whiteAlpha.200"
          borderRadius="xl"
          p={6}
        >
          <VStack gap={3} align="start">
            <Heading as="h3" fontSize="lg" color="cyan.400" fontWeight="600">
              💡 Usage Tips
            </Heading>
            <VStack gap={2} align="start" color="gray.300" fontSize="sm">
              <Text>• All tools run locally in your browser, data is not uploaded to servers</Text>
              <Text>• Supports batch processing and keyboard shortcuts for improved efficiency</Text>
              <Text>• Tool results can be directly copied or downloaded</Text>
              <Text>• For additional features, please contact our technical support team</Text>
            </VStack>
          </VStack>
        </Box>
      </VStack>
    </ServiceLayout>
  )
}
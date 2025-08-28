import { Button, HStack, Text } from "@chakra-ui/react"
import { useLanguage } from "@/contexts/LanguageContext"

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()

  return (
    <Button
      onClick={toggleLanguage}
      variant="ghost"
      size="sm"
      color="white"
      _hover={{
        bg: "whiteAlpha.200",
        transform: "translateY(-1px)",
      }}
      transition="all 0.2s"
      borderRadius="full"
      px={4}
      py={2}
      border="1px solid"
      borderColor="whiteAlpha.300"
    >
      <HStack gap={2}>
        <Text
          fontSize="sm"
          fontWeight={language === "en" ? "600" : "400"}
          color={language === "en" ? "cyan.300" : "whiteAlpha.700"}
        >
          English
        </Text>
        <Text color="whiteAlpha.500">|</Text>
        <Text
          fontSize="sm"
          fontWeight={language === "zh" ? "600" : "400"}
          color={language === "zh" ? "cyan.300" : "whiteAlpha.700"}
        >
          中文
        </Text>
      </HStack>
    </Button>
  )
}
import { useState } from "react"
import {
  Box,
  Container,
  Flex,
  HStack,
  Text,
  Button,
  IconButton,
  VStack,
  useDisclosure,
} from "@chakra-ui/react"
import { FiMenu, FiX } from "react-icons/fi"
import { useNavigate } from "@tanstack/react-router"
import { useLanguage } from "@/contexts/LanguageContext"
import LanguageToggle from "../Home/LanguageToggle"

const Navigation = () => {
  const { t } = useLanguage()
  const { open: isOpen, onOpen, onClose } = useDisclosure()
  const navigate = useNavigate()
  
  // 根据当前URL设置活跃项
  const getCurrentActiveItem = () => {
    const path = window.location.pathname
    if (path === '/') return 'home'
    if (path.startsWith('/projects')) return 'projects'
    if (path === '/about') return 'about'
    return 'home'
  }
  
  const [activeItem, setActiveItem] = useState(getCurrentActiveItem())

  const navigationItems = [
    { key: "home", labelKey: "nav.home", href: "/" },
    { key: "projects", labelKey: "nav.projects", href: "/projects" },
    { key: "about", labelKey: "nav.about", href: "/about" },
  ]

  return (
    <Box
      position="fixed"
      top="0"
      left="0"
      right="0"
      zIndex="1000"
      bg="rgba(0, 0, 0, 0.8)"
      backdropFilter="blur(20px)"
      borderBottom="1px solid"
      borderColor="whiteAlpha.200"
    >
      <Container maxW="8xl">
        <Flex align="center" justify="space-between" py={4}>
          {/* Logo */}
          <Flex align="center" gap={3}>
            <Box
              w="40px"
              h="40px"
              position="relative"
              bgImage={"url('/assets/images/nibiru_b.png')"}
              bgSize="cover"
            />
            
            {/* <Box
              w="40px"
              h="40px"
              position="relative"
              animation="pulse 2s ease-in-out infinite"
            > */}
              {/* 小版本行星logo */}
              {/* <Box
                w="40px"
                h="40px"
                bg="linear-gradient(135deg, #1a365d, #2d5a8a, #4a90c2)"
                borderRadius="50%"
                position="relative"
                overflow="hidden"
                boxShadow="0 0 20px rgba(74, 144, 194, 0.4)"
              > */}
                {/* 简化的行星表面 */}
                {/* <Box
                  position="absolute"
                  top="25%"
                  left="15%"
                  w="8px"
                  h="8px"
                  bg="rgba(96, 165, 250, 0.4)"
                  borderRadius="50%"
                />
                <Box
                  position="absolute"
                  bottom="30%"
                  right="20%"
                  w="6px"
                  h="6px"
                  bg="rgba(34, 211, 238, 0.5)"
                  borderRadius="50%"
                /> */}
              {/* </Box> */}
              
              {/* 小行星环 */}
              {/* <Box
                position="absolute"
                top="50%"
                left="50%"
                transform="translate(-50%, -50%) rotateX(75deg)"
                w="50px"
                h="50px"
                border="1px solid"
                borderColor="cyan.400"
                borderRadius="50%"
                opacity="0.6"
                animation="rotate 20s linear infinite"
              /> */}
            {/* </Box> */}
            <Text
              fontSize="xl"
              fontWeight="900"
              bgGradient="linear(to-r, cyan.400, blue.400)"
              bgClip="text"
              letterSpacing="tight"
            >
              NIBIRU
            </Text>
          </Flex>

          {/* Desktop Navigation */}
          <HStack gap={8} display={{ base: "none", md: "flex" }}>
            {navigationItems.map((item) => (
              <Button
                key={item.key}
                variant="ghost"
                fontWeight="500"
                fontSize="md"
                _hover={{
                  color: "cyan.300",
                  transform: "translateY(-1px)",
                  bg: "whiteAlpha.100",
                }}
                transition="all 0.2s"
                position="relative"
                px={4}
                py={2}
                onClick={() => {
                  setActiveItem(item.key)
                  navigate({ to: item.href })
                }}
                bg={activeItem === item.key ? "whiteAlpha.100" : "transparent"}
                color={activeItem === item.key ? "cyan.300" : "white"}
              >
                {t(item.labelKey)}
                {activeItem === item.key && (
                  <Box
                    position="absolute"
                    bottom="-2px"
                    left="50%"
                    transform="translateX(-50%)"
                    w="6"
                    h="0.5"
                    bg="cyan.400"
                    borderRadius="full"
                  />
                )}
              </Button>
            ))}
          </HStack>

          {/* Right Side - Language Toggle + Mobile Menu */}
          <Flex align="center" gap={4}>
            <LanguageToggle />
            
            {/* Mobile Menu Button */}
            <IconButton
              display={{ base: "flex", md: "none" }}
              variant="ghost"
              color="white"
              aria-label="Toggle menu"
              onClick={isOpen ? onClose : onOpen}
              _hover={{ bg: "whiteAlpha.200" }}
            >
              {isOpen ? <FiX size="20" /> : <FiMenu size="20" />}
            </IconButton>
          </Flex>
        </Flex>

        {/* Mobile Navigation */}
        {isOpen && (
          <Box
            display={{ base: "block", md: "none" }}
            pb={4}
            borderTop="1px solid"
            borderColor="whiteAlpha.200"
          >
            <VStack gap={2} align="stretch" pt={4}>
              {navigationItems.map((item) => (
                <Button
                  key={item.key}
                  variant="ghost"
                  fontWeight="500"
                  fontSize="md"
                  justifyContent="flex-start"
                  _hover={{
                    color: "cyan.300",
                    bg: "whiteAlpha.100",
                  }}
                  transition="all 0.2s"
                  onClick={() => {
                    setActiveItem(item.key)
                    onClose()
                    navigate({ to: item.href })
                  }}
                  bg={activeItem === item.key ? "whiteAlpha.100" : "transparent"}
                  color={activeItem === item.key ? "cyan.300" : "white"}
                  w="full"
                  px={4}
                  py={3}
                >
                  {t(item.labelKey)}
                </Button>
              ))}
            </VStack>
          </Box>
        )}
      </Container>
    </Box>
  )
}

export default Navigation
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
import { FiMenu, FiX, FiLogOut, FiSettings } from "react-icons/fi"
import { useNavigate } from "@tanstack/react-router"
import useAuth, { isLoggedIn } from "@/hooks/useAuth"

const Navigation = () => {
  const { open: isOpen, onOpen, onClose } = useDisclosure()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const userLoggedIn = isLoggedIn()
  
  // 根据当前URL设置活跃项
  const getCurrentActiveItem = () => {
    const path = window.location.pathname
    if (path === '/') return 'home'
    if (path.startsWith('/projects')) return 'projects'
    if (path.startsWith('/services')) return 'services'
    if (path === '/about') return 'about'
    return 'home'
  }
  
  const [activeItem, setActiveItem] = useState(getCurrentActiveItem())

  const navigationItems = [
    { key: "home", label: "Home", href: "/" },
    { key: "services", label: "Services", href: "/services" },
    { key: "projects", label: "Projects", href: "/projects" },
    { key: "about", label: "About", href: "/about" },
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
                {item.label}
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

          {/* Right Side - Auth Buttons + Mobile Menu */}
          <Flex align="center" gap={4}>
            
            {/* 用户认证区域 - Desktop */}
            <HStack gap={3} display={{ base: "none", md: "flex" }}>
              {userLoggedIn ? (
                <HStack gap={3}>
                  <Flex 
                    align="center" 
                    gap={2}
                    bg="whiteAlpha.100"
                    px={3}
                    py={2}
                    borderRadius="lg"
                    border="1px solid"
                    borderColor="whiteAlpha.200"
                  >
                    <Box
                      w={7}
                      h={7}
                      bg="linear-gradient(135deg, cyan.400, blue.500)"
                      borderRadius="full"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      fontSize="xs"
                      fontWeight="bold"
                      color="white"
                    >
                      {user?.full_name?.charAt(0) || "U"}
                    </Box>
                    <Text color="white" fontSize="sm" fontWeight="500">
                      {user?.full_name || "User"}
                    </Text>
                  </Flex>
                  <Button
                    variant="ghost"
                    color="white"
                    _hover={{
                      bg: "red.500",
                      transform: "translateY(-1px)"
                    }}
                    transition="all 0.2s"
                    onClick={logout}
                    size="sm"
                    px={3}
                  >
                    <FiLogOut size={14} />
                  </Button>
                </HStack>
              ) : (
                <HStack gap={3}>
                  <Button
                    bg="linear-gradient(135deg, cyan.400, blue.500)"
                    color="white"
                    _hover={{
                      bg: "linear-gradient(135deg, cyan.500, blue.600)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 6px 20px rgba(0, 255, 255, 0.3)",
                    }}
                    transition="all 0.3s"
                    onClick={() => navigate({ to: "/login" })}
                    size="sm"
                    fontWeight="600"
                    px={5}
                    borderRadius="lg"
                  >
                    Log In
                  </Button>
                </HStack>
              )}
            </HStack>
            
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
                  {item.label}
                </Button>
              ))}
              
              {/* Mobile 用户认证区域 */}
              <Box borderTop="1px solid" borderColor="whiteAlpha.200" mt={4} pt={4}>
                {userLoggedIn ? (
                  <VStack gap={2} align="stretch">
                    <Flex align="center" gap={3} px={4} py={2}>
                      <Box
                        w={8}
                        h={8}
                        bg="linear-gradient(135deg, cyan.400, blue.500)"
                        borderRadius="full"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        fontSize="sm"
                        fontWeight="bold"
                        color="white"
                      >
                        {user?.full_name?.charAt(0) || "U"}
                      </Box>
                      <Text color="white" fontSize="sm" fontWeight="500">
                        {user?.full_name || "User"}
                      </Text>
                    </Flex>
                    <Button
                      variant="ghost"
                      color="white"
                      justifyContent="flex-start"
                      _hover={{ bg: "whiteAlpha.100" }}
                      onClick={() => {
                        onClose()
                        navigate({ to: "/settings" })
                      }}
                      w="full"
                      px={4}
                    >
                      <FiSettings style={{ marginRight: 8 }} />
                      Settings
                    </Button>
                    <Button
                      variant="ghost"
                      color="white"
                      justifyContent="flex-start"
                      _hover={{ bg: "whiteAlpha.100" }}
                      onClick={() => {
                        onClose()
                        logout()
                      }}
                      w="full"
                      px={4}
                    >
                      <FiLogOut style={{ marginRight: 8 }} />
                      Logout
                    </Button>
                  </VStack>
                ) : (
                  <VStack gap={3} align="stretch">
                    <Button
                      bg="linear-gradient(135deg, cyan.400, blue.500)"
                      color="white"
                      _hover={{
                        bg: "linear-gradient(135deg, cyan.500, blue.600)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 6px 20px rgba(0, 255, 255, 0.3)"
                      }}
                      onClick={() => {
                        onClose()
                        navigate({ to: "/login" })
                      }}
                      w="full"
                      px={4}
                      py={3}
                      fontWeight="600"
                      borderRadius="lg"
                    >
                      Log In
                    </Button>
                  </VStack>
                )}
              </Box>
            </VStack>
          </Box>
        )}
      </Container>
    </Box>
  )
}

export default Navigation
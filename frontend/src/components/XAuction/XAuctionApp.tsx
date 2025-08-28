import { useState } from "react"
import {
  Box,
  Container,
  Grid,
  GridItem,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Image,
  Input,
  Badge,
} from "@chakra-ui/react"
import {
  DialogRoot,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog"
import { FiSearch, FiClock } from "react-icons/fi"
import { useNavigate } from "@tanstack/react-router"

// XAuction Header Component
const XAuctionHeader = ({ currentPage, onNavigate }: { currentPage: string, onNavigate: (page: string) => void }) => {
  const [isWalletOpen, setWalletOpen] = useState(false)
  const [walletAddress, setWalletAddress] = useState("")

  return (
    <>
      <Box 
        bg="white" 
        borderBottom="1px solid" 
        borderColor="gray.200" 
        py={4}
        position="sticky"
        top="0"
        zIndex="1000"
      >
        <Container maxW="8xl">
          <Grid templateColumns="1fr 2fr 1fr" gap={6} alignItems="center">
            <GridItem>
              <HStack>
                <Text fontSize="2xl" fontWeight="bold" color="black">X</Text>
                <Image 
                  src="/assets/images/brand.png" 
                  h="40px" 
                  cursor="pointer"
                  onClick={() => onNavigate("home")}
                />
                <Text fontSize="2xl" fontWeight="bold" color="black">Auction</Text>
              </HStack>
            </GridItem>
            
            <GridItem>
              <HStack justify="center" gap={8}>
                <Button
                  variant="ghost"
                  size="lg"
                  fontWeight="bold"
                  color={currentPage === "auctions" ? "green.500" : "gray.600"}
                  _hover={{ color: "green.500" }}
                  onClick={() => onNavigate("auctions")}
                  borderBottom={currentPage === "auctions" ? "2px solid" : "none"}
                  borderColor="green.500"
                  borderRadius="0"
                >
                  Auctions
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  fontWeight="bold"
                  color={currentPage === "bidding" ? "green.500" : "gray.600"}
                  _hover={{ color: "green.500" }}
                  onClick={() => onNavigate("bidding")}
                  borderBottom={currentPage === "bidding" ? "2px solid" : "none"}
                  borderColor="green.500"
                  borderRadius="0"
                >
                  My Bidding
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  fontWeight="bold"
                  color={currentPage === "selling" ? "green.500" : "gray.600"}
                  _hover={{ color: "green.500" }}
                  onClick={() => onNavigate("selling")}
                  borderBottom={currentPage === "selling" ? "2px solid" : "none"}
                  borderColor="green.500"
                  borderRadius="0"
                >
                  My Selling
                </Button>
              </HStack>
            </GridItem>
            
            <GridItem>
              <HStack justify="end">
                <DialogRoot open={isWalletOpen} onOpenChange={(details) => setWalletOpen(details.open)}>
                  <DialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="lg"
                      fontWeight="bold"
                      color="gray.600"
                      _hover={{ color: "green.500" }}
                    >
                      💰 Wallet
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Your Wallet Address</DialogTitle>
                    </DialogHeader>
                    <DialogBody>
                      <VStack gap={4}>
                        <Text>Enter or view your wallet address:</Text>
                        <Input
                          placeholder="0x..."
                          value={walletAddress}
                          onChange={(e) => setWalletAddress(e.target.value)}
                        />
                      </VStack>
                    </DialogBody>
                    <DialogFooter>
                      <Button variant="ghost" mr={3} onClick={() => setWalletOpen(false)}>
                        Cancel
                      </Button>
                      <Button colorScheme="green" onClick={() => setWalletOpen(false)}>
                        Confirm
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </DialogRoot>
              </HStack>
            </GridItem>
          </Grid>
        </Container>
      </Box>
    </>
  )
}

// XAuction Home Component
const XAuctionHome = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const carouselImages = [
    "/assets/images/gallary.png",
    "/assets/images/blue.png", 
    "/assets/images/magic.png",
    "/assets/images/technology.png"
  ]

  const [currentImage, setCurrentImage] = useState(0)

  return (
    <Container maxW="8xl" py={12}>
      <VStack gap={12}>
        {/* Carousel */}
        <Box position="relative" w="750px" h="450px" mx="auto">
          <Image
            src={carouselImages[currentImage]}
            w="100%"
            h="100%"
            objectFit="cover"
            borderRadius="xl"
            transition="all 0.5s"
          />
          
          {/* Carousel indicators */}
          <HStack
            position="absolute"
            bottom={4}
            left="50%"
            transform="translateX(-50%)"
            gap={2}
          >
            {carouselImages.map((_, index) => (
              <Box
                key={index}
                w="12px"
                h="12px"
                borderRadius="50%"
                bg={index === currentImage ? "white" : "whiteAlpha.600"}
                cursor="pointer"
                onClick={() => setCurrentImage(index)}
              />
            ))}
          </HStack>
        </Box>

        {/* CTA Button */}
        <Button
          size="xl"
          colorScheme="green"
          px={12}
          py={8}
          fontSize="xl"
          fontWeight="bold"
          borderRadius="full"
          _hover={{
            transform: "translateY(-2px)",
            boxShadow: "xl"
          }}
          onClick={() => onNavigate("auctions")}
        >
          🪙 Auction now!
        </Button>
      </VStack>
    </Container>
  )
}

// Mock auction data
const mockAuctionData = [
  {
    id: 1,
    image: "/assets/images/goods1.png",
    name: "Digital Art NFT #001",
    currentPrice: "0.5 ETH",
    bids: 12,
    auctioneers: 8,
    timeLeft: "2h 30m",
    address: "0x3214122412132"
  },
  {
    id: 2,
    image: "/assets/images/goods2.JPG",
    name: "Crypto Collectible #002",
    currentPrice: "0.8 ETH", 
    bids: 23,
    auctioneers: 15,
    timeLeft: "5h 15m",
    address: "0x3728651712413"
  },
  {
    id: 3,
    image: "/assets/images/goods1.png",
    name: "Virtual Asset #003",
    currentPrice: "1.2 ETH",
    bids: 34,
    auctioneers: 21,
    timeLeft: "1h 45m", 
    address: "0x8421791893181"
  }
]

// XAuction Auctions Component
const XAuctionAuctions = () => {
  const [bidAmounts, setBidAmounts] = useState<{[key: number]: string}>({})

  const handleBid = (itemId: number) => {
    const amount = bidAmounts[itemId]
    if (amount) {
      alert(`Bid placed: ${amount} ETH for item ${itemId}`)
      // Here you would integrate with the auction smart contract
    }
  }

  const updateBidAmount = (itemId: number, amount: string) => {
    setBidAmounts(prev => ({ ...prev, [itemId]: amount }))
  }

  return (
    <Container maxW="8xl" py={8}>
      <VStack gap={8}>
        <Heading size="xl" color="gray.800">Live Auctions</Heading>
        
        <Box w="100%" overflowX="auto">
          {mockAuctionData.map((item) => (
            <Box key={item.id} mb={6} shadow="lg" border="1px solid" borderColor="gray.200" bg="white" borderRadius="lg" p={6}>
                <Grid templateColumns="300px 1fr 300px" gap={8} alignItems="center">
                  {/* Item Image & Info */}
                  <GridItem>
                    <VStack gap={4}>
                      <Image
                        src={item.image}
                        w="200px"
                        h="200px"
                        objectFit="cover"
                        borderRadius="md"
                      />
                      <HStack color="gray.600">
                        <FiSearch />
                        <Text fontSize="sm">
                          {item.bids} bids • {item.auctioneers} bidders
                        </Text>
                      </HStack>
                    </VStack>
                  </GridItem>

                  {/* Item Details */}
                  <GridItem>
                    <VStack gap={4} align="start">
                      <Heading size="md">{item.name}</Heading>
                      <HStack>
                        <FiClock />
                        <Text fontSize="lg" fontWeight="semibold">
                          Time left: {item.timeLeft}
                        </Text>
                      </HStack>
                      <Badge colorScheme="green" fontSize="md" p={2}>
                        Current: {item.currentPrice}
                      </Badge>
                    </VStack>
                  </GridItem>

                  {/* Bidding Interface */}
                  <GridItem>
                    <VStack gap={4}>
                      <Input
                        placeholder="Your bid amount"
                        value={bidAmounts[item.id] || ""}
                        onChange={(e) => updateBidAmount(item.id, e.target.value)}
                        size="lg"
                      />
                      <Button
                        colorScheme="green"
                        size="lg"
                        w="100%"
                        onClick={() => handleBid(item.id)}
                        disabled={!bidAmounts[item.id]}
                      >
                        Place Bid
                      </Button>
                    </VStack>
                  </GridItem>
                </Grid>
            </Box>
          ))}
        </Box>
      </VStack>
    </Container>
  )
}

// Main XAuction App Component
export default function XAuctionApp() {
  const [currentPage, setCurrentPage] = useState("home")
  const navigate = useNavigate()

  const handleNavigate = (page: string) => {
    setCurrentPage(page)
  }

  const handleBackToNibiru = () => {
    navigate({ to: "/projects" })
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "auctions":
        return <XAuctionAuctions />
      case "bidding":
        return (
          <Container maxW="8xl" py={20}>
            <VStack gap={8}>
              <Heading>My Bidding History</Heading>
              <Text color="gray.600">Your bidding history will appear here.</Text>
            </VStack>
          </Container>
        )
      case "selling":
        return (
          <Container maxW="8xl" py={20}>
            <VStack gap={8}>
              <Heading>My Selling Items</Heading>
              <Text color="gray.600">Your selling items will appear here.</Text>
            </VStack>
          </Container>
        )
      default:
        return <XAuctionHome onNavigate={handleNavigate} />
    }
  }

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Back to Nibiru Button */}
      <Box position="fixed" top={4} left={4} zIndex="1001">
        <Button
          variant="ghost"
          colorScheme="blue"
          onClick={handleBackToNibiru}
          bg="whiteAlpha.900"
          _hover={{ bg: "white" }}
        >
          ← Back to Nibiru
        </Button>
      </Box>

      <XAuctionHeader currentPage={currentPage} onNavigate={handleNavigate} />
      {renderCurrentPage()}
    </Box>
  )
}
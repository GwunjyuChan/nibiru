import { useState, useEffect } from "react"
import {
  Box,
  Flex,
  Text,
  Button,
  IconButton,
} from "@chakra-ui/react"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"

interface CarouselItem {
  id: number
  title: string
  description: string
  image: string
  bgGradient: string
}

const carouselData: CarouselItem[] = [
  {
    id: 1,
    title: "X-Auction",
    description: "A decentralized auction platform built on blockchain technology, enabling secure and transparent bidding for digital assets with smart contract integration.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop",
    bgGradient: "linear(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    id: 2,
    title: "DiverRec",
    description: "A deep learning recommendation system using PyTorch and advanced collaborative filtering algorithms to provide personalized content recommendations.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop",
    bgGradient: "linear(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    id: 3,
    title: "Pegasus",
    description: "A Robot management System (RMS) for autonomous transport robots, featuring real-time tracking, task scheduling, and fleet management capabilities.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    bgGradient: "linear(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    id: 4,
    title: "OMC Platform",
    description: "An enterprise-grade order management system with event-driven architecture, utilizing Apache Kafka for real-time data streaming and processing.",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&h=600&fit=crop",
    bgGradient: "linear(135deg, #43e97b 0%, #38f9d7 100%)",
  },
]

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  // 自动播放
  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselData.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlay])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselData.length) % carouselData.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselData.length)
  }

  const currentItem = carouselData[currentIndex]

  return (
    <Box
      position="relative"
      w="full"
      h={{ base: "500px", md: "600px", lg: "700px" }}
      borderRadius="3xl"
      overflow="hidden"
      onMouseEnter={() => setIsAutoPlay(false)}
      onMouseLeave={() => setIsAutoPlay(true)}
    >
      {/* 背景图片 */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bgImage={`url(${currentItem.image})`}
        bgSize="cover"
        backgroundPosition="center"
        transition="all 0.8s ease-in-out"
      />

      {/* 渐变遮罩 */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg={currentItem.bgGradient}
        opacity={0.85}
        transition="all 0.8s ease-in-out"
      />

      {/* 内容 */}
      <Flex
        position="relative"
        h="full"
        direction="column"
        justify="center"
        align="center"
        textAlign="center"
        p={8}
        color="white"
      >
        <Text
          fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
          fontWeight="900"
          mb={6}
          textShadow="2px 2px 4px rgba(0,0,0,0.3)"
          transition="all 0.8s ease-in-out"
        >
          {currentItem.title}
        </Text>
        
        <Text
          fontSize={{ base: "lg", md: "xl" }}
          maxW="600px"
          lineHeight="tall"
          textShadow="1px 1px 2px rgba(0,0,0,0.3)"
          transition="all 0.8s ease-in-out"
        >
          {currentItem.description}
        </Text>
      </Flex>

      {/* 导航按钮 */}
      <IconButton
        position="absolute"
        left={4}
        top="50%"
        transform="translateY(-50%)"
        aria-label="Previous slide"
        children={<FiChevronLeft />}
        variant="ghost"
        color="white"
        fontSize="2xl"
        _hover={{ bg: "whiteAlpha.200", transform: "translateY(-50%) scale(1.1)" }}
        transition="all 0.2s"
        onClick={goToPrevious}
      />
      
      <IconButton
        position="absolute"
        right={4}
        top="50%"
        transform="translateY(-50%)"
        aria-label="Next slide"
        children={<FiChevronRight />}
        variant="ghost"
        color="white"
        fontSize="2xl"
        _hover={{ bg: "whiteAlpha.200", transform: "translateY(-50%) scale(1.1)" }}
        transition="all 0.2s"
        onClick={goToNext}
      />

      {/* 指示器 */}
      <Flex
        position="absolute"
        bottom={6}
        left="50%"
        transform="translateX(-50%)"
        gap={2}
      >
        {carouselData.map((_, index) => (
          <Button
            key={index}
            size="sm"
            variant="ghost"
            w="12px"
            h="12px"
            minW="12px"
            p={0}
            borderRadius="full"
            bg={index === currentIndex ? "white" : "whiteAlpha.400"}
            _hover={{ bg: "white" }}
            transition="all 0.3s"
            onClick={() => goToSlide(index)}
          />
        ))}
      </Flex>
    </Box>
  )
}
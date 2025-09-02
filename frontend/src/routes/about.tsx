import {
  Box,
  Container,
  VStack,
  HStack,
  Text,
  Heading,
  Flex,
  Grid,
  Badge,
  Icon,
  Image,
} from "@chakra-ui/react"
import { createFileRoute } from "@tanstack/react-router"
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiLinkedin,
  FiGithub,
  FiGlobe,
  FiCalendar,
  FiAward,
  FiCode,
  FiDatabase,
  FiServer,
  FiTool,
  FiBookOpen,
} from "react-icons/fi"
import Navigation from "../components/Common/Navigation"

export const Route = createFileRoute("/about")({
  component: About,
})

// Particle Background Component
const ParticleBackground = () => {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    opacity: Math.random() * 0.3 + 0.1,
  }))

  return (
    <Box position="absolute" top="0" left="0" right="0" bottom="0" overflow="hidden" zIndex="0">
      {particles.map((particle) => (
        <Box
          key={particle.id}
          position="absolute"
          left={`${particle.x}%`}
          top={`${particle.y}%`}
          w={`${particle.size}px`}
          h={`${particle.size}px`}
          bg={particle.id % 3 === 0 ? "blue.400" : particle.id % 2 === 0 ? "purple.400" : "cyan.400"}
          borderRadius="full"
          opacity={particle.opacity}
          animation={`pulse 3s ease-in-out infinite ${particle.id % 3 === 0 ? '2s' : particle.id % 2 === 0 ? '1s' : '0s'}`}
        />
      ))}
    </Box>
  )
}

// Section Card Component
const SectionCard = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  return (
    <Box
      bg="whiteAlpha.100"
      _dark={{ bg: "whiteAlpha.50" }}
      backdropFilter="blur(20px)"
      border="1px solid"
      borderColor="whiteAlpha.200"
      borderRadius="2xl"
      p={8}
      position="relative"
      overflow="hidden"
      _hover={{
        transform: "translateY(-4px)",
        borderColor: "cyan.400",
        boxShadow: "0 20px 40px rgba(0, 255, 255, 0.1)",
      }}
      transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
      animation={`slideInUp 0.8s ease-out ${delay}s both`}
    >
      {/* Background Glow Effect */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg="linear-gradient(135deg, cyan.400, purple.400, blue.400)"
        opacity="0.02"
        _hover={{ opacity: "0.05" }}
        transition="opacity 0.4s"
      />
      {children}
    </Box>
  )
}

// Experience Item Component
const ExperienceItem = ({ 
  title, 
  company, 
  period, 
  location, 
  description, 
  technologies 
}: {
  title: string
  company: string
  period: string
  location: string
  description: string[]
  technologies: string[]
}) => {
  return (
    <VStack align="stretch" gap={4} position="relative">
      <HStack justify="space-between" wrap="wrap">
        <VStack align="start" gap={1}>
          <Heading as="h3" size="md" color="white" fontWeight="600">
            {title}
          </Heading>
          <Text color="cyan.300" fontWeight="500" fontSize="lg">
            {company}
          </Text>
          <HStack color="gray.400" fontSize="sm">
            <Icon as={FiMapPin} />
            <Text>{location}</Text>
          </HStack>
        </VStack>
        <HStack color="gray.300" fontSize="sm" align="center">
          <Icon as={FiCalendar} />
          <Text>{period}</Text>
        </HStack>
      </HStack>
      
      <VStack align="stretch" gap={2}>
        {description.map((desc, index) => (
          <Text key={index} color="gray.300" fontSize="sm" pl={4} borderLeft="2px solid" borderColor="cyan.400">
            {desc}
          </Text>
        ))}
      </VStack>
      
      <Flex wrap="wrap" gap={2}>
        {technologies.map((tech, index) => (
          <Badge
            key={index}
            bg="purple.400"
            color="white"
            px={3}
            py={1}
            borderRadius="full"
            fontSize="xs"
            fontWeight="500"
          >
            {tech}
          </Badge>
        ))}
      </Flex>
    </VStack>
  )
}

// Education Item Component
const EducationItem = ({
  degree,
  school,
  period,
  location,
  details
}: {
  degree: string
  school: string
  period: string
  location: string
  details: string[]
}) => {
  return (
    <VStack align="stretch" gap={3}>
      <HStack justify="space-between" wrap="wrap">
        <VStack align="start" gap={1}>
          <Heading as="h3" size="md" color="white" fontWeight="600">
            {degree}
          </Heading>
          <Text color="cyan.300" fontWeight="500">
            {school}
          </Text>
          <HStack color="gray.400" fontSize="sm">
            <Icon as={FiMapPin} />
            <Text>{location}</Text>
          </HStack>
        </VStack>
        <HStack color="gray.300" fontSize="sm" align="center">
          <Icon as={FiCalendar} />
          <Text>{period}</Text>
        </HStack>
      </HStack>
      
      <VStack align="stretch" gap={1}>
        {details.map((detail, index) => (
          <Text key={index} color="gray.300" fontSize="sm">
            • {detail}
          </Text>
        ))}
      </VStack>
    </VStack>
  )
}

// Skill Category Component
const SkillCategory = ({ 
  icon, 
  title, 
  skills 
}: { 
  icon: any, 
  title: string, 
  skills: string[] 
}) => {
  return (
    <VStack align="stretch" gap={4}>
      <HStack gap={3}>
        <Box
          p={3}
          bg="linear-gradient(135deg, cyan.400, blue.500)"
          borderRadius="lg"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Icon as={icon} boxSize={5} color="white" />
        </Box>
        <Heading as="h3" size="md" color="white">
          {title}
        </Heading>
      </HStack>
      
      <Grid templateColumns="repeat(auto-fit, minmax(120px, 1fr))" gap={2}>
        {skills.map((skill, index) => (
          <Badge
            key={index}
            bg="whiteAlpha.200"
            color="white"
            px={3}
            py={2}
            borderRadius="md"
            textAlign="center"
            fontSize="sm"
            _hover={{
              bg: "cyan.400",
              transform: "translateY(-1px)",
            }}
            transition="all 0.2s"
          >
            {skill}
          </Badge>
        ))}
      </Grid>
    </VStack>
  )
}

// Contact Item Component
const ContactItem = ({ 
  icon, 
  label, 
  value, 
  href 
}: { 
  icon: any, 
  label: string, 
  value: string, 
  href?: string 
}) => {
  const content = (
    <HStack gap={4} p={4} borderRadius="lg" _hover={{ bg: "whiteAlpha.100" }} transition="all 0.2s">
      <Box
        p={3}
        bg="linear-gradient(135deg, cyan.400, blue.500)"
        borderRadius="lg"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Icon as={icon} boxSize={4} color="white" />
      </Box>
      <VStack align="start" gap={0}>
        <Text color="gray.400" fontSize="sm">
          {label}
        </Text>
        <Text color="white" fontWeight="500">
          {value}
        </Text>
      </VStack>
    </HStack>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
        {content}
      </a>
    )
  }

  return content
}

function About() {
  return (
    <Box
      minH="100vh"
      bg="linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f3460 100%)"
      color="white"
      position="relative"
      overflow="hidden"
    >
      {/* Particle Background */}
      <ParticleBackground />

      {/* Grid Background */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        opacity="0.1"
        backgroundImage="radial-gradient(circle, cyan 1px, transparent 1px)"
        backgroundSize="50px 50px"
        zIndex="0"
      />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <Container maxW="6xl" position="relative" zIndex="1" pt={32} pb={16}>
        {/* Profile Section */}
        <SectionCard delay={0.2}>
          <Grid templateColumns={{ base: "1fr", md: "auto 1fr" }} gap={8} alignItems="center">
            <VStack gap={6}>
              <Box
                w={40}
                h={40}
                bg="linear-gradient(135deg, cyan.400, blue.500)"
                borderRadius="2xl"
                display="flex"
                alignItems="center"
                justifyContent="center"
                position="relative"
                overflow="hidden"
                boxShadow="0 20px 40px rgba(0, 255, 255, 0.3)"
              >
                {/* Placeholder for profile image */}
                {/* <Text fontSize="6xl" fontWeight="bold" color="white">
                  EC
                </Text> */}
                {/* You can replace with actual image */}
                <Image src="/assets/images/guanyu.jpg" alt="Eric Chen" w="full" h="full" objectFit="cover" objectPosition="50% 15%" />
              </Box>
            </VStack>
            
            <VStack align="start" gap={4}>
              <VStack align="start" gap={2}>
                <Heading
                  as="h1"
                  fontSize={{ base: "3xl", md: "4xl" }}
                  fontWeight="900"
                  bgGradient="linear(to-r, cyan.400, blue.400, purple.500)"
                  bgClip="text"
                >
                  Eric Chen
                </Heading>
                <Text fontSize="xl" color="gray.300" fontWeight="500">
                  Full Stack Developer & AI Engineer
                </Text>
              </VStack>
              
              <Text color="gray.300" lineHeight="tall" fontSize="lg">
                Innovative and driven software engineer and AI Engineer with great experience in software development, artificial intelligence, and data science. Proficient in Java, Python, and C++, I have successfully developed optimized algorithms and improved system performance through advanced techniques. Demonstrated strong problem-solving capabilities at JD.com and Huawei, significantly improving automation, logistics systems, and component functionality.
              </Text>
              
              <HStack gap={4} wrap="wrap">
                <Badge bg="cyan.400" color="white" px={3} py={1} borderRadius="full" fontSize="sm">
                  🚀 Available for opportunities
                </Badge>
                <Badge bg="purple.500" color="white" px={3} py={1} borderRadius="full" fontSize="sm">
                  💡 Open to collaboration
                </Badge>
              </HStack>
            </VStack>
          </Grid>
        </SectionCard>

        <Box w="full" h="1px" bg="whiteAlpha.200" my={12} />

        {/* Work Experience Section */}
        <SectionCard delay={0.4}>
          <VStack align="stretch" gap={8}>
            <HStack gap={4}>
              <Box
                p={3}
                bg="linear-gradient(135deg, cyan.400, blue.500)"
                borderRadius="lg"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Icon as={FiAward} boxSize={6} color="white" />
              </Box>
              <Heading as="h2" size="xl" color="white">
                Work Experience
              </Heading>
            </HStack>
            
            <VStack align="stretch" gap={8}>
              <ExperienceItem
                title="Researcher & System Engineer"
                company="DDIS Lab, UZH"
                period="2023.11 - 2024.11"
                location="Zurich, CH"
                description={[
                  "Conducted an experimental study on improving diversity in recommendation system results using the Cornac framework. Developed and integrated three novel recommendation models: Random Walk, Exposure Diversity and Political Diversity.",
                  "Evaluated model performance on the Microsoft MIND dataset and extended experiments to the Globo and Andresa datasets. Successfully integrated the new models into the Cornac framework of our group, achieving notable improvements in the diversity metrics of news recommendations while maintaining strong accuracy."
                ]}
                technologies={["Python", "Linux", "Git", "Cornac", "Machine Learning", "Data Analysis"]}
              />
              
              <ExperienceItem
                title="Software Engineer"
                company="JD.com"
                period="2020.09 - 2021.06"
                location="Beijing, CN"
                description={[
                  "Managed development and optimization of Automatic Mobile Robot Project. Enhanced path planning algorithms, improving delivery efficiency by 15%.",
                  "Improving logistics system for centralized purchasing products, mainly conducting development of Original-Metadata-Construction webpage backend and RPC interface. Optimized database queries, reducing data retrieval time by 20%.",
                  "Based on Scrum, collaborated with cross-functional teams to deliver features on tight deadlines",
                ]}
                technologies={["Java", "Spring Boot", "MySQL", "Redis", "Git", "Agile Methodologies"]}
              />

              <ExperienceItem
                title="Software Engineer Intern"
                company="Huawei"
                period="2019.06 - 2019.09"
                location="Shenzhen, CN"
                description={[
                  "Engaged in 2012 Open-Source Project as intern, managing maintenance for internal system, tracing follow-up rectification for standardized security components, assisting with libevent API function and improvement under the guidance of Professor Yuan Gongji. ",
                  "Assisted with development and optimization of basic components for Huawei to Business and to Customers projects within SRE and regular service group, including second development and perfection of Kafka and Redis.",
                ]}
                technologies={["Python", "C++", "Linux", "Git", "System Optimization"]}
              />
            </VStack>
          </VStack>
        </SectionCard>

        <Box w="full" h="1px" bg="whiteAlpha.200" my={12} />

        {/* Education Section */}
        <SectionCard delay={0.6}>
          <VStack align="stretch" gap={8}>
            <HStack gap={4}>
              <Box
                p={3}
                bg="linear-gradient(135deg, cyan.400, blue.500)"
                borderRadius="lg"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Icon as={FiAward} boxSize={6} color="white" />
              </Box>
              <Heading as="h2" size="xl" color="white">
                Education
              </Heading>
            </HStack>
            
            <VStack align="stretch" gap={6}>
              <EducationItem
                degree="Master of Science in Artificial Intelligence"
                school="University of Zurich"
                period="2022 - 2026 (Expected)"
                location="Zurich, CH"
                details={[
                  "Specialization in Artificial Intelligence and Machine Learning",
                  "Master Project: A Multistage Approach to Improving Diversity in Recommender Systems Using Cornac",
                  // "Thesis: 'Deep Learning Applications in Natural Language Processing'"
                ]}
              />
              
              <EducationItem
                degree="Bachelor of Technology in Computer Science and Technology"
                school="Southern University of Science and Technology (SUSTech)"
                period="2016 - 2020"
                location="Guangzhou, CN"
                details={[
                  "Bachelor Thesis: BIM with Computer Science, a novel method in Construction Engineering and System Design",
                ]}
              />
            </VStack>
          </VStack>
        </SectionCard>

        <Box w="full" h="1px" bg="whiteAlpha.200" my={12} />

        {/* Relevant Courses Section */}
        <SectionCard delay={0.8}>
          <VStack align="stretch" gap={6}>
            <HStack gap={4}>
              <Box
                p={3}
                bg="linear-gradient(135deg, cyan.400, blue.500)"
                borderRadius="lg"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Icon as={FiBookOpen} boxSize={6} color="white" />
              </Box>
              <Heading as="h2" size="xl" color="white">
                Relevant Courses
              </Heading>
            </HStack>
            
            <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={4}>
              {[
                "Foundation of Data Science",
                "Deep Learning",
                "Introduction in Machine Learning",
                "System for Data Science",
                "Natural Language Processing",
                "Interactive Visualization of Data Analysis",
                "Advanced Topics in AI",
                "Web and mobile accessibility"
              ].map((course, index) => (
                <HStack key={index} gap={3} p={3} borderRadius="lg" bg="whiteAlpha.50">
                  <Box w={2} h={2} bg="cyan.400" borderRadius="full" />
                  <Text color="gray.300">{course}</Text>
                </HStack>
              ))}
            </Grid>
          </VStack>
        </SectionCard>

        <Box w="full" h="1px" bg="whiteAlpha.200" my={12} />

        {/* Skills Section */}
        <SectionCard delay={1.0}>
          <VStack align="stretch" gap={8}>
            <HStack gap={4}>
              <Box
                p={3}
                bg="linear-gradient(135deg, cyan.400, blue.500)"
                borderRadius="lg"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Icon as={FiTool} boxSize={6} color="white" />
              </Box>
              <Heading as="h2" size="xl" color="white">
                Technical Skills
              </Heading>
            </HStack>
            
            <Grid templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }} gap={8}>
              <SkillCategory
                icon={FiCode}
                title="Programming Languages"
                skills={["Java", "Python", "C++", "SQL", "JavaScript", "TypeScript"]}
              />
              
              <SkillCategory
                icon={FiGlobe}
                title="Frontend Technologies"
                skills={["Vue.js", "Angular", "Next.js", "HTML5", "CSS3","React", ]}
              />
              
              <SkillCategory
                icon={FiServer}
                title="Backend Technologies"
                skills={["Spring Boot", "REST APIs", "FastAPI", "Flask", "Django"]}
              />
              
              <SkillCategory
                icon={FiDatabase}
                title="Databases & Cloud & Middlewares"
                skills={["PostgreSQL", "MongoDB", "Redis", "AWS", "Docker", "Linux", "Kafka", "RabbitMQ"]}
              />
            </Grid>
          </VStack>
        </SectionCard>

        <Box w="full" h="1px" bg="whiteAlpha.200" my={12} />

        {/* Contact Section */}
        <SectionCard delay={1.2}>
          <VStack align="stretch" gap={8}>
            <HStack gap={4}>
              <Box
                p={3}
                bg="linear-gradient(135deg, cyan.400, blue.500)"
                borderRadius="lg"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Icon as={FiMail} boxSize={6} color="white" />
              </Box>
              <Heading as="h2" size="xl" color="white">
                Get In Touch
              </Heading>
            </HStack>
            
            <Text color="gray.300" fontSize="lg" textAlign="center" maxW="2xl" mx="auto">
              I'm always open to discussing new opportunities, interesting projects, or just connecting 
              with fellow developers. Feel free to reach out!
            </Text>
            
            <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={4}>
              <ContactItem
                icon={FiMail}
                label="Email"
                value="gwunjyu.chan@gmail.com"
                href="mailto:gwunjyu.chan@gmail.com"
              />
              
              <ContactItem
                icon={FiPhone}
                label="Phone"
                value="+41 79 560 78 35"
                href="tel:+41795607835"
              />
              
              <ContactItem
                icon={FiLinkedin}
                label="LinkedIn"
                value="/in/guanyu-chen-eric/"
                href="https://www.linkedin.com/in/guanyu-chen-eric/"
              />
              
              <ContactItem
                icon={FiGithub}
                label="GitHub"
                value="@GwunjyuChan"
                href="https://github.com/GwunjyuChan"
              />
            </Grid>
          </VStack>
        </SectionCard>
      </Container>

      {/* CSS Animations */}
      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(60px);
          }
          to {
            opacity: 1;
            transform: translateY(0px);
          }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </Box>
  )
}
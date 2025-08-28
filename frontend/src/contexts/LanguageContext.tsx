import { createContext, useContext, useState, ReactNode } from "react"

type Language = "zh" | "en"

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  t: (key: string) => string
}

const translations = {
  zh: {
    // Navigation
    "nav.home": "首页",
    "nav.projects": "项目",
    "nav.about": "关于我",

    // Hero Section
    "hero.title": "NIBIRU",
    "hero.subtitle": "下一代智能科技平台 • 重新定义数字化未来",
    "hero.explore": "开始探索",
    "hero.demo": "观看演示",

    // Stats
    "stats.clients": "企业客户",
    "stats.availability": "系统可用性",
    "stats.dataProcessing": "数据处理量",
    "stats.service": "全天候服务",

    // Carousel
    "carousel.ai.title": "AI驱动的智能分析",
    "carousel.ai.desc": "利用人工智能技术，为您的业务提供深度洞察和智能决策支持",
    "carousel.cloud.title": "云端协作平台",
    "carousel.cloud.desc": "无缝连接团队，实现高效协作，让您的项目管理更加智能化",
    "carousel.data.title": "数据可视化中心",
    "carousel.data.desc": "将复杂数据转化为直观图表，让数据洞察一目了然",
    "carousel.security.title": "安全可靠保障",
    "carousel.security.desc": "企业级安全架构，保护您的数据安全，让业务运行无忧",

    // Features Section
    "features.title": "核心科技能力",
    "features.subtitle": "融合前沿科技，构建智能未来",
    
    "features.ai.title": "AI智能引擎",
    "features.ai.desc": "基于深度学习的智能分析系统，为您提供精准的数据洞察和预测分析能力",
    
    "features.database.title": "云端数据中心",
    "features.database.desc": "企业级云存储架构，支持PB级数据处理，99.99%可用性保障",
    
    "features.security.title": "量子级安全",
    "features.security.desc": "采用量子加密技术，多重安全防护机制，保障您的数据绝对安全",
    
    "features.analytics.title": "实时分析",
    "features.analytics.desc": "毫秒级数据处理能力，实时监控业务指标，智能预警系统",
    
    "features.global.title": "全球部署",
    "features.global.desc": "覆盖全球的CDN网络，就近访问，极速响应，无缝用户体验",
    
    "features.performance.title": "超强性能",
    "features.performance.desc": "分布式架构设计，支持千万级并发，弹性扩展，永不宕机",

    // CTA Section
    "cta.title": "准备好迎接未来了吗？",
    "cta.subtitle": "加入我们的数字化革命，体验前所未有的智能科技力量",
    "cta.button": "立即体验",

    // Projects Section
    "projects.title": "我的项目",
    "projects.subtitle": "探索创新科技项目，每一个都代表着对技术边界的突破与挑战",
    "projects.viewDetails": "查看详情",
    "projects.backToProjects": "返回项目列表",
    "projects.viewDemo": "查看演示",
    "projects.viewCode": "查看代码",
    "projects.features": "主要功能",
    "projects.challenges": "技术挑战",
    "projects.techStack": "技术栈",
    "projects.months": "个月",
    "projects.developmentTime": "开发周期",
    "projects.activeUsers": "活跃用户",
    "projects.successRate": "成功率",
    "projects.comingSoon": "敬请期待更多详细信息...",
    "projects.archived": "此项目已归档，仅供参考展示。",
    
    // Project Status
    "projects.status.active": "运行中",
    "projects.status.inDevelopment": "开发中",
    "projects.status.beta": "测试版",
    "projects.status.archived": "已归档",
    
    // Individual Projects
    "projects.xauction.title": "X-Auction 拍卖平台",
    "projects.xauction.desc": "实时在线拍卖平台，支持多种拍卖模式和智能出价系统",
    "projects.xauction.longDesc": "X-Auction 是一个功能完整的在线拍卖平台，采用现代化技术栈构建。支持实时竞价、智能提醒、多种支付方式，为用户提供安全可靠的拍卖体验。",
    "projects.xauction.feature1": "实时竞价系统，支持WebSocket连接",
    "projects.xauction.feature2": "智能出价策略和自动竞价功能",
    "projects.xauction.feature3": "多种支付方式集成（支付宝、微信、银行卡）",
    "projects.xauction.feature4": "完善的用户认证和信誉系统",
    "projects.xauction.challenges": "项目的主要挑战是处理高并发实时竞价请求，确保数据一致性和系统稳定性。通过Redis缓存和消息队列优化性能，使用分布式锁防止超卖问题。",
    
    "projects.diverrec.title": "DiverRec 推荐系统",
    "projects.diverrec.desc": "基于深度学习的智能推荐引擎，提供个性化内容推荐服务",
    "projects.diverrec.longDesc": "DiverRec 是一个先进的推荐系统，使用机器学习算法分析用户行为模式，提供高度个性化的内容推荐。支持多种推荐策略和实时模型更新。",
    
    "projects.pegasus.title": "Pegasus 云平台",
    "projects.pegasus.desc": "企业级云管理平台，提供容器编排和微服务治理功能",
    "projects.pegasus.longDesc": "Pegasus 是一个现代化的云原生管理平台，为企业提供完整的容器化解决方案。集成了服务发现、负载均衡、监控告警等核心功能。",
    
    "projects.omc.title": "OMC 运维中心",
    "projects.omc.desc": "统一运维管理中心，提供系统监控和自动化运维功能",
    "projects.omc.longDesc": "OMC（Operations Management Center）是一个综合性运维管理平台，提供系统监控、日志分析、自动化部署等功能，帮助运维团队提高工作效率。",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.about": "About Me",

    // Hero Section
    "hero.title": "NIBIRU",
    "hero.subtitle": "Next-Generation Intelligent Technology Platform • Redefining Digital Future",
    "hero.explore": "Start Exploring",
    "hero.demo": "Watch Demo",

    // Stats
    "stats.clients": "Enterprise Clients",
    "stats.availability": "System Availability",
    "stats.dataProcessing": "Data Processing",
    "stats.service": "24/7 Service",

    // Carousel
    "carousel.ai.title": "AI-Driven Intelligent Analytics",
    "carousel.ai.desc": "Leverage artificial intelligence to provide deep insights and intelligent decision support for your business",
    "carousel.cloud.title": "Cloud Collaboration Platform",
    "carousel.cloud.desc": "Seamlessly connect teams for efficient collaboration, making your project management more intelligent",
    "carousel.data.title": "Data Visualization Center",
    "carousel.data.desc": "Transform complex data into intuitive charts, making data insights clear at a glance",
    "carousel.security.title": "Secure & Reliable Protection",
    "carousel.security.desc": "Enterprise-grade security architecture protecting your data, ensuring worry-free business operations",

    // Features Section
    "features.title": "Core Technology Capabilities",
    "features.subtitle": "Integrating cutting-edge technology to build an intelligent future",
    
    "features.ai.title": "AI Intelligence Engine",
    "features.ai.desc": "Deep learning-based intelligent analysis system providing precise data insights and predictive analytics",
    
    "features.database.title": "Cloud Data Center",
    "features.database.desc": "Enterprise-grade cloud storage architecture supporting PB-level data processing with 99.99% availability",
    
    "features.security.title": "Quantum-Level Security",
    "features.security.desc": "Quantum encryption technology with multi-layer security mechanisms ensuring absolute data security",
    
    "features.analytics.title": "Real-time Analytics",
    "features.analytics.desc": "Millisecond-level data processing capabilities with real-time business monitoring and intelligent alerts",
    
    "features.global.title": "Global Deployment",
    "features.global.desc": "Global CDN network coverage with proximity access, ultra-fast response, seamless user experience",
    
    "features.performance.title": "Superior Performance",
    "features.performance.desc": "Distributed architecture design supporting millions of concurrent users with elastic scaling, zero downtime",

    // CTA Section
    "cta.title": "Ready to Embrace the Future?",
    "cta.subtitle": "Join our digital revolution and experience unprecedented intelligent technology power",
    "cta.button": "Experience Now",

    // Projects Section
    "projects.title": "My Projects",
    "projects.subtitle": "Explore innovative technology projects, each representing a breakthrough and challenge to the boundaries of technology",
    "projects.viewDetails": "View Details",
    "projects.backToProjects": "Back to Projects",
    "projects.viewDemo": "View Demo",
    "projects.viewCode": "View Code",
    "projects.features": "Key Features",
    "projects.challenges": "Technical Challenges",
    "projects.techStack": "Tech Stack",
    "projects.months": "months",
    "projects.developmentTime": "Development Time",
    "projects.activeUsers": "Active Users",
    "projects.successRate": "Success Rate",
    "projects.comingSoon": "Stay tuned for more detailed information...",
    "projects.archived": "This project has been archived and is for reference only.",
    
    // Project Status
    "projects.status.active": "Active",
    "projects.status.inDevelopment": "In Development",
    "projects.status.beta": "Beta",
    "projects.status.archived": "Archived",
    
    // Individual Projects
    "projects.xauction.title": "X-Auction Platform",
    "projects.xauction.desc": "Real-time online auction platform supporting multiple auction modes and intelligent bidding systems",
    "projects.xauction.longDesc": "X-Auction is a full-featured online auction platform built with modern technology stack. It supports real-time bidding, smart notifications, multiple payment methods, providing users with a secure and reliable auction experience.",
    "projects.xauction.feature1": "Real-time bidding system with WebSocket connections",
    "projects.xauction.feature2": "Intelligent bidding strategies and automatic bidding features",
    "projects.xauction.feature3": "Multiple payment method integrations (Alipay, WeChat, Bank Cards)",
    "projects.xauction.feature4": "Comprehensive user authentication and reputation system",
    "projects.xauction.challenges": "The main challenge was handling high-concurrency real-time bidding requests while ensuring data consistency and system stability. Performance was optimized through Redis caching and message queues, with distributed locks preventing overselling issues.",
    
    "projects.diverrec.title": "DiverRec Recommendation System",
    "projects.diverrec.desc": "Deep learning-based intelligent recommendation engine providing personalized content recommendation services",
    "projects.diverrec.longDesc": "DiverRec is an advanced recommendation system that uses machine learning algorithms to analyze user behavior patterns and provide highly personalized content recommendations. It supports multiple recommendation strategies and real-time model updates.",
    
    "projects.pegasus.title": "Pegasus Cloud Platform",
    "projects.pegasus.desc": "Enterprise-grade cloud management platform providing container orchestration and microservices governance",
    "projects.pegasus.longDesc": "Pegasus is a modern cloud-native management platform that provides complete containerization solutions for enterprises. It integrates core functions such as service discovery, load balancing, monitoring and alerting.",
    
    "projects.omc.title": "OMC Operations Center",
    "projects.omc.desc": "Unified operations management center providing system monitoring and automated operations functions",
    "projects.omc.longDesc": "OMC (Operations Management Center) is a comprehensive operations management platform that provides system monitoring, log analysis, automated deployment and other functions to help operations teams improve work efficiency.",
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en")

  const toggleLanguage = () => {
    setLanguage(prev => prev === "zh" ? "en" : "zh")
  }

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.zh] || key
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
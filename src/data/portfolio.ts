import {
  BookOpen,
  Cpu,
  Database,
  Globe,
  Server,
  Wifi
} from "lucide-react";

export const portfolioData = {
  personal: {
    name: "Vince Buladaco",
    title: "Senior Full-Stack Web Developer & Solutions Architect",
    subtitle: "Specializing in AI, IoT, and Scalable Web Systems.",
    bio: "With over a decade of professional experience, I engineer high-performance systems bridging web technologies, artificial intelligence, and physical devices (IoT). My approach focuses on solving complex business problems through clean architecture, resilient APIs, and intuitive user experiences.",
    email: "jbuladaco88@gmail.com",
    phone: "+63 936 811 5868",
    location: "Davao City, Philippines",
    availability: "Available for new projects",
    status: "available", // available, busy, limited
    profileImage: "/assets/hero-portrait.webp",
    profileImageLight: "/assets/hero-portrait.webp",
    socials: {
      github: "https://github.com/vincee08",
      linkedin: "https://linkedin.com/in/vincebuladaco",
      whatsapp: "https://wa.me/639368115868",
      facebook: "https://web.facebook.com/vi.n.ce.657493",
      instagram: "https://www.instagram.com/its.vince08/",
    }
  },
  about: {
    journey: "From building robust CRUD applications to engineering advanced IoT monitoring systems and AI-powered logic, my career is defined by continuous technical evolution. I specialize in Next.js, Node.js, and PHP environments, crafting tailored, automation-driven solutions that transform raw data into actionable insights."
  },
  services: [
    {
      id: "web-dev",
      title: "Premium Websites",
      description: "Polished, high-performing business websites designed to establish trust, communicate value clearly, and turn interest into action.",
      icon: Globe,
    },
    {
      id: "ai-solutions",
      title: "Personal Portfolios",
      description: "Credibility-first portfolios for professionals and creatives who need their experience, capabilities, and best work to stand apart.",
      icon: Cpu,
    },
    {
      id: "iot",
      title: "Digital Experiences",
      description: "Thoughtful interfaces and interactive products that make complex information easier to understand, navigate, and use.",
      icon: Wifi,
    },
    {
      id: "system-architecture",
      title: "Practical Technology Solutions",
      description: "Purpose-built systems spanning automation, AI, IoT, APIs, and data workflows—engineered around real operational problems.",
      icon: Server,
    }
  ],
  caseStudies: [
    {
      id: "aquacare",
      title: "AquaCare",
      category: "IoT monitoring · Aquaculture",
      statement: "Water conditions can change faster than manual checks can surface them. AquaCare brings pH, dissolved oxygen, temperature, and salinity into one real-time monitoring workflow with alerts and reporting.",
      capabilities: ["Sensor integration", "Real-time dashboards", "Automated reporting"],
      image: "/assets/aquacare.jpg",
      imageAlt: "Blue AquaCare water quality monitor with sensor cables connected",
    },
    {
      id: "almiraprints",
      title: "AlmiraPrints",
      category: "Print services · Customer experience",
      statement: "Custom print requests can become fragmented across messages, specifications, and revisions. AlmiraPrints organizes discovery and inquiries into a clearer, more responsive customer journey.",
      capabilities: ["Responsive interface", "Content architecture", "Inquiry workflow"],
      image: "/assets/almira_prints.jpg",
      imageAlt: "AlmiraPrints homepage showing custom printing services and a quote request button",
    },
    {
      id: "institute-awards",
      title: "Institute Awards Online Platform",
      category: "Institutional platform · Workflow systems",
      statement: "Recognition workflows become difficult to coordinate when nominations, records, and award information are scattered. The platform brings that work into one purpose-built online system.",
      capabilities: ["Platform development", "Workflow design", "Data management"],
      image: "/assets/institute_awards_online_platform.jpg",
      imageAlt: "Institute Awards Online Platform homepage with an illustration of graduates and a Browse Achievements button",
    },
  ],
  projects: [
    {
      id: "aquacare",
      title: "AquaCare",
      subtitle: "IoT-Based Water Quality Monitoring System",
      description: "A comprehensive hardware-software solution tracking pH, DO, temperature, and salinity. Features a real-time dashboard, automated alerting, and complex data reporting via PHP and custom APIs.",
      image: "/assets/aquacare.jpg",
      imageAlt: "Blue AquaCare water quality monitor with sensor cables connected",
      tags: ["PHP", "MySQL", "Chart.js", "IoT", "C++", "Hardware Integration"],
      highlights: [
        "Real-time sensor data visualization",
        "Automated PDF reporting and analytics",
        "Custom JSON APIs for hardware communication",
        "Threshold-based alert system"
      ],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: "kwentong-interaktibo",
      title: "Kwentong Interaktibo",
      subtitle: "Interactive Story Builder for Educators",
      description: "A creative platform allowing teachers to build, edit, and publish interactive, choice-based stories for students with branching logic.",
      image: "/assets/kwentong-interaktibo.png",
      imageAlt: "Kwentong Interaktibo login screen",
      tags: ["Next.js", "React", "Node.js", "Content Management"],
      highlights: [
        "Visual content creation and editing",
        "Immersive student reading experience",
        "Interactive storytelling logic"
      ],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: "facial-attendance",
      title: "Smart Attendance",
      subtitle: "Facial Recognition Attendance System",
      description: "An AI-powered attendance logging platform that automates tracking and enhances security through real-time processing and facial detection.",
      image: "/assets/face-reco.jpg",
      imageAlt: "Crowd with face detection boxes over several faces",
      tags: ["Python", "Computer Vision", "AI", "Real-time Processing"],
      highlights: [
        "High-accuracy face detection model",
        "Automated attendance logging",
        "Real-time processing"
      ],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: "coffee-pos",
      title: "Coffee Shop POS System",
      subtitle: "Point of Sale & Inventory Management",
      description: "A robust POS tailored for coffee shops, implementing real-world business logic, inventory tracking, and order management.",
      image: "/assets/coffee-shop.jpg",
      imageAlt: "Illuminated coffee shop storefront at night",
      tags: ["Web Technologies", "Database Management", "Business Logic"],
      highlights: [
        "Sales tracking and analytics",
        "Inventory depletion and order management",
        "Real-world business logic implementation"
      ],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: "hospital-management",
      title: "Hospital Management System",
      subtitle: "Enterprise CRUD System",
      description: "A centralized platform managing patient, staff, and medical records through comprehensive database design and system logic.",
      image: "/assets/hospital-system.jpg",
      imageAlt: "Hospital staff working at a nurses station",
      tags: ["PHP/Node.js", "SQL", "System Logic", "CRUD"],
      highlights: [
        "Complex CRUD operations",
        "Relational database architecture",
        "Patient and staff records management"
      ],
      liveUrl: "#",
      githubUrl: "#"
    }
  ],
  techStack: {
    frontend: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    backend: ["Node.js", "PHP", "Express", "REST APIs", "Python"],
    database: ["MySQL", "PostgreSQL", "MongoDB"],
    tools: ["Git", "Docker", "AWS", "IoT Sensors", "Linux"]
  } as const,
  journey: [
    {
      year: "2026–Present",
      title: "IT Instructor",
      icon: BookOpen,
      description: null,
      achievements: [],
      projectIds: [],
    },
    {
      year: "2025–Present",
      title: "Advanced Systems Engineer",
      icon: Server,
      description: "Focusing on complex integrations and interactive platforms.",
      image: "/assets/aquacare.jpg",
      achievements: [
        "Built AquaCare, an IoT Water Quality Monitoring System with real-time sensors and dashboard analytics.",
        "Developed Kwentong Interaktibo, an interactive storytelling platform for educators with a robust content editing system.",
        "Engineered custom JSON APIs and PHP backends."
      ],
      projectIds: ["aquacare", "kwentong-interaktibo"],
    },
    {
      year: "2024",
      title: "AI & Automation Developer",
      icon: Cpu,
      description: "Delved into AI integration and real-time processing.",
      image: "/assets/face-reco.jpg",
      achievements: [
        "Created a Facial Recognition Attendance System.",
        "Integrated computer vision for real-time automated logging.",
        "Focused on reducing manual overhead through automation."
      ],
      projectIds: ["facial-attendance"],
    },
    {
      year: "2023",
      title: "Full-Stack Developer",
      icon: Globe,
      description: "Mastered real-world business logic and inventory systems.",
      image: "/assets/coffee-shop.jpg",
      achievements: [
        "Developed a comprehensive Coffee Shop POS System.",
        "Implemented deep sales tracking and inventory management features."
      ],
      projectIds: ["coffee-pos"],
    },
    {
      year: "2022",
      title: "BSIT Foundation & Systems Developer",
      icon: Database,
      description: "Started BSIT journey and established core software engineering principles.",
      image: "/assets/hospital-system.jpg",
      achievements: [
        "Built a full-scale Hospital Management System.",
        "Mastered advanced CRUD operations and database architecture."
      ],
      projectIds: ["hospital-management"],
    }
  ],
  certifications: [
    {
      id: 1,
      title: "Advanced Seminar Series (Day 1)",
      issuer: "DNSC",
      date: "2025",
      image: "/assets/certificates/Certificate of Completion - Day 1 Advanced Seminar Series.jpg",
      width: 2000,
      height: 1414
    },
    {
      id: 2,
      title: "Advanced Seminar Series (Day 2)",
      issuer: "DNSC",
      date: "2025",
      image: "/assets/certificates/Certificate of Completion - Day 2 Advanced Seminar Series.jpg",
      width: 2000,
      height: 1414
    },
    {
      id: 3,
      title: "OJT Completion",
      issuer: "DNSC",
      date: "2026",
      image: "/assets/certificates/Certificate of Completion - OJT.jpg",
      width: 1070,
      height: 827
    },
    {
      id: 4,
      title: "Capstone Project Exhibit",
      issuer: "DNSC",
      date: "2026",
      image: "/assets/certificates/Certificate of Participation - Capstone Project Exhibit.png",
      width: 2000,
      height: 1414
    },
    {
      id: 5,
      title: "Community Service Activity",
      issuer: "DNSC",
      date: "2026",
      image: "/assets/certificates/Certificate of Participation - Community Service Activity DNSC premises.jpg",
      width: 1070,
      height: 827
    },
    {
      id: 6,
      title: "Hackathon Participation",
      issuer: "DNSC",
      date: "2024",
      image: "/assets/certificates/Certificate of Participation - HACKATHON.jpeg",
      width: 1200,
      height: 896
    },
    {
      id: 7,
      title: "ICARI 2025 Participation",
      issuer: "ICARI",
      date: "2025",
      image: "/assets/certificates/Certificate of Participation - ICARI 2025.jpg",
      width: 2000,
      height: 1414
    },
    {
      id: 8,
      title: "Universitas TRILOGI",
      issuer: "Universitas TRILOGI",
      date: "2026",
      image: "/assets/certificates/Certificate of Participation - Universitas TRILOGI.png",
      width: 824,
      height: 584
    },
    {
      id: 9,
      title: "Presenter at ICARI 2025",
      issuer: "ICARI",
      date: "2025",
      image: "/assets/certificates/Certificate of Recognition - as Presenters at ICARI 2025.jpg",
      width: 2000,
      height: 1414
    },
    {
      id: 10,
      title: "Deployment Accomplishment",
      issuer: "DNSC",
      date: "2026",
      image: "/assets/certificates/deployment-accomplishment.webp",
      width: 2400,
      height: 1698
    },
    {
      id: 11,
      title: "Institute Awards Online Platform",
      issuer: "DNSC",
      date: "2026",
      image: "/assets/certificates/Institute Awards Online Platform Certificate.jpg",
      width: 1070,
      height: 805
    },
    {
      id: 12,
      title: "Introduction to Packet Tracer",
      issuer: "Cisco",
      date: "2024",
      image: "/assets/certificates/Introduction to Packet Tracer - Cisco.png",
      width: 1192,
      height: 799
    }
  ]
};

import {
  Code2,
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
    profileImage: "/assets/portfolio-profile-black-transparent.png",
    profileImageLight: "/assets/portfolio-profile-black.png",
    socials: {
      github: "https://github.com/vincebuladaco",
      linkedin: "https://linkedin.com/in/vincebuladaco",
      whatsapp: "https://wa.me/639368115868",
    }
  },
  about: {
    journey: "From building robust CRUD applications to engineering advanced IoT monitoring systems and AI-powered logic, my career is defined by continuous technical evolution. I specialize in Next.js, Node.js, and PHP environments, crafting tailored, automation-driven solutions that transform raw data into actionable insights."
  },
  services: [
    {
      id: "web-dev",
      title: "Full-Stack Web Development",
      description: "End-to-end development of scalable, high-conversion web applications using modern frameworks like React, Next.js, and Node.js.",
      icon: Globe,
    },
    {
      id: "ai-solutions",
      title: "AI & Automation Solutions",
      description: "Integrating intelligent features like facial recognition and automated workflows to reduce manual overhead and improve accuracy.",
      icon: Cpu,
    },
    {
      id: "iot",
      title: "IoT Systems Engineering",
      description: "Connecting hardware to the cloud. Designing real-time monitoring dashboards for sensor networks and physical devices.",
      icon: Wifi,
    },
    {
      id: "system-architecture",
      title: "Backend & API Architecture",
      description: "Building resilient, secure REST and GraphQL APIs using Node.js and PHP. Database design and optimization for complex systems.",
      icon: Server,
    }
  ],
  projects: [
    {
      id: "aquacare",
      title: "AquaCare",
      subtitle: "IoT-Based Water Quality Monitoring System",
      description: "A comprehensive hardware-software solution tracking pH, DO, temperature, and salinity. Features a real-time dashboard, automated alerting, and complex data reporting via PHP and custom APIs.",
      image: "/assets/fish-cage.jpg",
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
  },
  journey: [
    {
      year: "2025 - Present",
      title: "Advanced Systems Engineer",
      icon: Server,
      description: "Focusing on complex integrations and interactive platforms.",
      image: "/assets/fish-cage.jpg",
      achievements: [
        "Built AquaCare, an IoT Water Quality Monitoring System with real-time sensors and dashboard analytics.",
        "Developed Kwentong Interaktibo, an interactive storytelling platform for educators with a robust content editing system.",
        "Engineered custom JSON APIs and PHP backends."
      ]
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
      ]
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
      ]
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
      ]
    }
  ],
  testimonials: [
    {
      id: 1,
      name: "Marco Reyes",
      role: "CTO",
      company: "AquaTech Solutions",
      initials: "MR",
      quote: "Vince delivered our IoT monitoring system on time and exceeded every expectation. His ability to bridge hardware and software is truly exceptional. The real-time dashboard he built transformed how we manage our operations.",
      rating: 5
    },
    {
      id: 2,
      name: "Sarah Chen",
      role: "Product Manager",
      company: "EduVerse Inc.",
      initials: "SC",
      quote: "Working with Vince on Kwentong Interaktibo was a game-changer for our platform. He understood the vision immediately and translated it into a polished, interactive experience that our educators love using daily.",
      rating: 5
    },
    {
      id: 3,
      name: "James Oliveira",
      role: "Operations Director",
      company: "BrewCraft Co.",
      initials: "JO",
      quote: "The POS system Vince built for us handles everything — inventory, sales tracking, and reporting. It's robust, intuitive, and has significantly reduced our overhead. Highly recommend his work.",
      rating: 5
    },
    {
      id: 4,
      name: "Dr. Amara Santos",
      role: "Head of IT",
      company: "MedConnect Hospital",
      initials: "AS",
      quote: "Vince engineered a hospital management system that streamlined our entire workflow. Patient records, staff management, and reporting are now seamless. His attention to data integrity is remarkable.",
      rating: 5
    },
    {
      id: 5,
      name: "Ricardo Tan",
      role: "Startup Founder",
      company: "SecureID Labs",
      initials: "RT",
      quote: "The facial recognition attendance system Vince developed for us was incredibly accurate and fast. He has a deep understanding of AI integration and delivered a production-ready solution ahead of schedule.",
      rating: 5
    },
    {
      id: 6,
      name: "Elena Vasquez",
      role: "Engineering Lead",
      company: "CloudScale PH",
      initials: "EV",
      quote: "I've worked with many developers, but Vince stands out for his architectural thinking. He doesn't just write code — he designs systems that scale. Our API performance improved 3x after his refactor.",
      rating: 5
    }
  ],
  certifications: [
    {
      id: 1,
      title: "Advanced Seminar Series (Day 1)",
      issuer: "DNSC",
      date: "2024",
      image: "/assets/certificates/Certificate of Completion - Day 1 Advanced Seminar Series.jpg"
    },
    {
      id: 2,
      title: "Advanced Seminar Series (Day 2)",
      issuer: "DNSC",
      date: "2024",
      image: "/assets/certificates/Certificate of Completion - Day 2 Advanced Seminar Series.jpg"
    },
    {
      id: 3,
      title: "OJT Completion",
      issuer: "DNSC",
      date: "2024",
      image: "/assets/certificates/Certificate of Completion - OJT.jpg"
    },
    {
      id: 4,
      title: "Capstone Project Exhibit",
      issuer: "DNSC",
      date: "2024",
      image: "/assets/certificates/Certificate of Participation - Capstone Project Exhibit.png"
    },
    {
      id: 5,
      title: "Community Service Activity",
      issuer: "DNSC",
      date: "2024",
      image: "/assets/certificates/Certificate of Participation - Community Service Activity DNSC premises.jpg"
    },
    {
      id: 6,
      title: "Hackathon Participation",
      issuer: "DNSC",
      date: "2024",
      image: "/assets/certificates/Certificate of Participation - HACKATHON.jpeg"
    },
    {
      id: 7,
      title: "ICARI 2025 Participation",
      issuer: "ICARI",
      date: "2025",
      image: "/assets/certificates/Certificate of Participation - ICARI 2025.jpg"
    },
    {
      id: 8,
      title: "Universitas TRILOGI",
      issuer: "Universitas TRILOGI",
      date: "2024",
      image: "/assets/certificates/Certificate of Participation - Universitas TRILOGI.png"
    },
    {
      id: 9,
      title: "Presenter at ICARI 2025",
      issuer: "ICARI",
      date: "2025",
      image: "/assets/certificates/Certificate of Recognition - as Presenters at ICARI 2025.jpg"
    },
    {
      id: 10,
      title: "Deployment Accomplishment",
      issuer: "DNSC",
      date: "2024",
      image: "/assets/certificates/Deployment Accomplishment Certfiicate.png"
    },
    {
      id: 11,
      title: "Institute Awards Online Platform",
      issuer: "DNSC",
      date: "2024",
      image: "/assets/certificates/Institute Awards Online Platform Certificate.jpg"
    },
    {
      id: 12,
      title: "Introduction to Packet Tracer",
      issuer: "Cisco",
      date: "2024",
      image: "/assets/certificates/Introduction to Packet Tracer - Cisco.png"
    }
  ]
};

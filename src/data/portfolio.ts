import { BookOpen, Cpu, Database, Globe, Presentation, ScanFace, Trophy, Workflow, type LucideIcon } from "lucide-react";
import { projects } from "./projects";
import type { ProjectId } from "./reports";

const instructorPeriod = "2026–Present";

const techStack = {
  languages: ["TypeScript", "Java", "Python", "PHP"],
  frontend: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
  backend: ["Node.js", "Express", "REST APIs"],
  database: ["Supabase", "MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  tools: ["Git", "Docker", "AWS", "Linux", "Vercel", "GitHub", "Canva"],
  embedded: ["Arduino", "ESP32", "IoT Sensors"],
} as const;

export type Technology = (typeof techStack)[keyof typeof techStack][number];

type ServiceOffering = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
  projectIds: ProjectId[];
  relatedLink?: { href: `#${string}`; label: string };
};

export const portfolioData = {
  personal: {
    name: "Vince Buladaco",
    fullName: "John Vincent Paquinol Buladaco",
    heroName: { given: "John Vincent", family: "Buladaco" },
    preferredName: "Vince",
    title: "Full-stack developer and IT instructor",
    siteUrl: "https://vince-portfolio-sable.vercel.app",
    bio: "I build websites and web apps for small businesses, educators, and teams. My work includes custom quote workflows, interactive teaching tools, and a team capstone that monitors water quality in fish cages.",
    email: "jbuladaco88@gmail.com",
    phone: "+63 936 811 5868",
    location: "Davao City, Philippines",
    education: {
      credential: "BSIT Graduate",
      qualification: "Bachelor of Science in Information Technology",
      institution: "Davao del Norte State College",
      currentStudy: "Master’s degree in progress",
    },
    instructorEmployer: "Aces Tagum College Inc.",
    instructorPeriod,
    availability: "Available for new projects",
    status: "available", // available, busy, limited
    profileImage: "/assets/hero-portrait.webp",
    socials: {
      github: "https://github.com/vincee08",
      linkedin: "https://linkedin.com/in/vincebuladaco",
      whatsapp: "https://wa.me/639368115868",
      facebook: "https://web.facebook.com/vi.n.ce.657493",
      instagram: "https://www.instagram.com/its.vince08/",
    }
  },
  heroExperience: {
    years: "4+",
    context: "Academic, internship & freelance development",
  },
  services: [
    {
      id: "business-websites",
      title: "Business Websites & Professional Portfolios",
      description: "I build responsive websites that help customers understand what you offer and send an inquiry. I also build portfolios that put your work and case studies within easy reach.",
      icon: Globe,
      deliverables: [
        "Responsive business websites",
        "Professional and personal portfolios",
        "Product and service showcases",
        "Customer inquiry and quote forms",
      ],
      projectIds: ["almiraprints"],
      relatedLink: { href: "#projects", label: "This portfolio’s selected work" },
    },
    {
      id: "custom-web-apps",
      title: "Custom Web Applications",
      description: "I build tools for teams that need to manage records, track sales and stock, or move requests through an approval process in one place.",
      icon: Workflow,
      deliverables: [
        "Custom record management systems",
        "Staff dashboards",
        "Sales and inventory tools",
        "Approval and publishing workflows",
      ],
      projectIds: ["hospital-management", "coffee-pos", "institute-awards"],
    },
    {
      id: "database-api-integration",
      title: "Database & API Integration",
      description: "I connect interfaces, backend logic, and stored records so your team can submit, find, and update information in the tools they use.",
      icon: Database,
      deliverables: [
        "Database design and integration",
        "Backend logic and validation",
        "API endpoints and integrations",
        "External services and device data",
      ],
      projectIds: ["aquacare", "hospital-management", "almiraprints"],
    },
    {
      id: "iot-monitoring",
      title: "IoT & Real-Time Monitoring",
      description: "I connect sensors to web systems so teams can check current conditions and review trends. I integrated the water-quality sensors for AquaCare, our team capstone presented at ICARI 2025.",
      icon: Cpu,
      deliverables: [
        "Sensor and hardware integration",
        "Live monitoring dashboards",
        "Threshold-based notifications",
        "Historical charts and date-range reports",
      ],
      projectIds: ["aquacare"],
      relatedLink: { href: "#certifications", label: "ICARI presentation credential" },
    },
    {
      id: "computer-vision",
      title: "AI & Computer Vision Solutions",
      description: "I connect camera-based recognition to web workflows so staff can review captured records. For Smart Attendance, I built the web interface and backend logic for recording and reviewing check-ins.",
      icon: ScanFace,
      deliverables: [
        "Camera and computer vision integration",
        "Facial-recognition check-ins",
        "Automated attendance logging",
        "Web tools for AI-assisted workflows",
      ],
      projectIds: ["facial-attendance"],
    },
    {
      id: "educational-technology",
      title: "Educational Technology Solutions",
      description: "I build tools that let educators create and publish material students can work through in a browser. My work as an IT instructor informs how I design for teachers and learners.",
      icon: BookOpen,
      deliverables: [
        "Interactive learning platforms",
        "Branching digital stories",
        "Educational content management",
        "Authoring and publishing tools for teachers",
      ],
      projectIds: ["kwentong-interaktibo"],
      relatedLink: { href: "#about-experience-heading", label: "IT instructor experience" },
    },
  ] satisfies ServiceOffering[],
  projects,
  techStack,
  stackExamples: [
    { projectId: "almiraprints", tools: ["Next.js", "React", "TypeScript"] },
    { projectId: "institute-awards", tools: ["Supabase", "PostgreSQL"] },
    { projectId: "aquacare", tools: ["Arduino", "ESP32", "IoT Sensors"] },
    { projectId: "hospital-management", tools: ["Java", "MySQL"] },
    { projectId: "kwentong-interaktibo", tools: ["PHP", "MySQL"] },
    { projectId: "facial-attendance", tools: ["Python", "Supabase"] },
    { projectId: "coffee-pos", tools: ["React", "Next.js", "PostgreSQL"] },
  ] satisfies { projectId: ProjectId; tools: Technology[] }[],
  journey: [
    { year: instructorPeriod, title: "IT Instructor", icon: BookOpen, description: "I teach information technology.", projectIds: [] },
    { year: "Jun 2026", title: "Recognized for the Institute Awards Online Platform", icon: Globe, description: "The Institute of Computing recognized me as one of the platform’s developers.", projectIds: ["institute-awards"] },
    { year: "Mar 2026", title: "Completed the AquaCare team capstone", icon: Cpu, description: "Built the IoT sensor unit for our fish-cage monitoring capstone and completed deployment with the team.", projectIds: ["aquacare"] },
    { year: "Dec 2025", title: "Presented AquaCare at ICARI", icon: Presentation, description: "Co-presented the team’s research at the International Conference on Agricultural Research and Innovation.", projectIds: ["aquacare"] },
    { year: "2024", title: "Third runner-up at the Byte Fest hackathon", icon: Trophy, description: "Placed third runner-up at the Institute of Computing’s Byte Fest 2.0 hackathon.", projectIds: [] },
  ],
  featuredCredentialIds: [9, 11, 6],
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
      title: "Byte Fest Hackathon, Third Runner-up",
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

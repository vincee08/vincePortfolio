import { BookOpen, CodeXml, Cpu, Database, PanelsTopLeft, ScanFace } from "lucide-react";
import { portfolioData } from "./portfolio";
import type { ProjectId } from "./reports";

const { personal } = portfolioData;

export const about = {
  heading: "I build digital systems that make everyday work easier.",
  bio: {
    beforeFullName: "My name is ",
    betweenNames: ", and I go by ",
    afterPreferredName: ". I hold a Bachelor of Science in Information Technology degree from Davao del Norte State College (DNSC) and am currently pursuing my master's degree. I work as a freelance web developer and an IT instructor at Aces Tagum College Inc.",
    paragraphs: [
      "My technical background encompasses full-stack web development, database management, system integration, and emerging technologies, including the Internet of Things (IoT) and computer vision. Through academic projects, professional internship, and freelance engagements, I have gained practical experience in designing and developing software solutions that address business, educational, and institutional needs.",
      "As a technology professional and educator, I combine technical expertise with analytical thinking, creativity, and a strong commitment to continuous learning. My goal is to develop reliable, efficient, and user-centered digital solutions while empowering aspiring IT professionals through practical, industry-relevant education.",
    ],
  },
  capabilities: [
    {
      title: "Full-stack web development",
      icon: CodeXml,
      description: "I build the interfaces and server logic that connect a public website to the work staff do behind it.",
      projectIds: ["almiraprints", "institute-awards"],
      previewId: "almiraprints",
    },
    {
      title: "Databases and system integration",
      icon: Database,
      description: "I connect applications to relational databases for tasks such as recording sales, updating stock, and managing patient records.",
      projectIds: ["coffee-pos", "hospital-management"],
    },
    {
      title: "IoT and sensor integration",
      icon: Cpu,
      description: "I built AquaCare’s IoT device and integrated its temperature, analog pH, and dissolved oxygen sensors for fish-cage monitoring.",
      projectIds: ["aquacare"],
    },
    {
      title: "Computer vision applications",
      icon: ScanFace,
      description: "I built the web interface and backend logic that turn camera-based recognition into attendance records staff can review.",
      projectIds: ["facial-attendance"],
    },
    {
      title: "UI/UX and business workflows",
      icon: PanelsTopLeft,
      description: "I design around day-to-day tasks, such as ringing up an order or moving a customer’s quote request into a staff queue.",
      projectIds: ["coffee-pos", "almiraprints"],
    },
    {
      title: "IT education and learning tools",
      icon: BookOpen,
      description: "I teach IT and have worked on an authoring tool educators can use to build and publish branching stories.",
      projectIds: ["kwentong-interaktibo"],
    },
  ],
  experience: [
    {
      title: "IT Instructor",
      context: personal.instructorEmployer,
      period: personal.instructorPeriod,
      description: "I teach information technology and guide students as they practice programming and break problems into manageable steps. I draw on practical software projects to connect classroom concepts with how applications are planned and built.",
      projectIds: [],
    },
    {
      title: "Freelance web developer",
      context: "Web applications for business, education, and organizations",
      description: "My work spans requirements, interface design, and implementation. I built quote intake and staff tools for AlmiraPrints and developed the Coffee Shop POS on my own, from interface design through sales and inventory logic. My other projects include educator tools for branching stories and a patient records system with database integration and privacy controls.",
      projectIds: ["almiraprints", "hospital-management", "coffee-pos", "kwentong-interaktibo"],
    },
    {
      title: "Programmer intern",
      context: `Institute of Computing Dean’s Office · ${personal.education.institution}`,
      description: "I gained experience supporting academic and administrative workflows through the Institute Awards Online Platform. As one of its developers, I worked on fixes for publishing and photo uploads, editing and archiving records, and the staff approval and rejection workflow.",
      projectIds: ["institute-awards"],
    },
    {
      title: "Academic and technical development",
      context: `Four years of Information Technology study · ${personal.education.institution}`,
      description: "My degree gave me a foundation in programming, software engineering, databases, and system integration. For our AquaCare capstone, I built the water-quality sensor unit. For Smart Attendance, I worked as a full-stack developer and system analyst, building the web interface and backend logic for attendance monitoring.",
      projectIds: ["aquacare", "facial-attendance"],
    },
  ],
  credentialHighlights: [
    { id: 9, description: "Co-presented the AquaCare capstone research at the conference." },
    { id: 3, description: "Completed my programmer internship at Davao del Norte State College." },
    { id: 11, description: "Recognized as one of the developers of the Institute Awards Online Platform." },
  ],
} satisfies {
  heading: string;
  bio: { beforeFullName: string; betweenNames: string; afterPreferredName: string; paragraphs: string[] };
  capabilities: { title: string; icon: typeof CodeXml; description: string; projectIds: ProjectId[]; previewId?: ProjectId }[];
  experience: { title: string; context: string; period?: string; description: string; projectIds: ProjectId[] }[];
  credentialHighlights: { id: number; description: string }[];
};

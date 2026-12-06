import { about } from "./about";
import { portfolioData } from "./portfolio";
import type { ProjectId } from "./reports";

export type JourneyCategory = "Education" | "Project" | "Professional Experience" | "Achievement";

export type JourneyMilestone = {
  id: string;
  date: string;
  dateTime?: string;
  category: JourneyCategory;
  title: string;
  organization?: string;
  description: string;
  projectIds?: readonly ProjectId[];
  credentialId?: number;
  preview?: "credential" | ProjectId;
  featured?: boolean;
};

const { personal } = portfolioData;
const college = personal.education.institution;
const institute = `Institute of Computing, ${college}`;
const [instructor, freelance, internship] = about.experience;

// Ongoing work leads the current year. Completed ranges are filed by their end year.
export const journey: readonly { year: number; milestones: readonly JourneyMilestone[] }[] = [
  {
    year: 2026,
    milestones: [
      {
        id: "it-instructor",
        date: personal.instructorPeriod,
        category: "Professional Experience",
        title: instructor.title,
        organization: personal.instructorEmployer,
        description: "I teach information technology and use practical software projects to help students develop programming and problem-solving skills.",
        featured: true,
      },
      {
        id: "masters-study",
        date: "August 2026 – Present",
        category: "Education",
        title: "Pursuing a master’s degree",
        description: "I’m pursuing graduate studies alongside software development and teaching to deepen my technical and academic expertise.",
      },
      {
        id: "freelance-development",
        date: "Ongoing",
        category: "Professional Experience",
        title: "Freelance Web Developer",
        description: "I design and build web applications for businesses, educators, and organizations, from requirements and responsive interfaces through backend implementation.",
        projectIds: freelance.projectIds,
      },
      {
        id: "kwentong-interaktibo",
        date: "Mar – Nov 2026",
        category: "Project",
        title: "Developed Kwentong Interaktibo",
        description: "Built an interactive storytelling platform where educators can write scenes, connect choices, and publish branching stories for students to explore.",
        projectIds: ["kwentong-interaktibo"],
        preview: "kwentong-interaktibo",
      },
      {
        id: "bsit-graduation",
        date: "June 2026",
        dateTime: "2026-06",
        category: "Education",
        title: `Earned my ${personal.education.qualification}`,
        organization: college,
        description: "Completed four years of study in programming, software engineering, databases, and systems integration. My academic projects included AquaCare’s sensor unit and Smart Attendance’s web interface and backend.",
        projectIds: ["aquacare", "facial-attendance"],
        featured: true,
      },
      {
        id: "community-service",
        date: "June 8, 2026",
        dateTime: "2026-06-08",
        category: "Achievement",
        title: "Community Service Activity",
        organization: institute,
        description: "Received a certificate of participation for taking part in the college’s on-campus community service activity.",
        credentialId: 5,
      },
      {
        id: "institute-awards-recognition",
        date: "June 1, 2026",
        dateTime: "2026-06-01",
        category: "Achievement",
        title: "Recognized for the Institute Awards Online Platform",
        organization: institute,
        description: "Received a certificate of recognition as one of the developers of the institute’s public awards portal and staff workspace.",
        projectIds: ["institute-awards"],
        credentialId: 11,
        preview: "credential",
        featured: true,
      },
      {
        id: "capstone-exhibit",
        date: "June 1, 2026",
        dateTime: "2026-06-01",
        category: "Achievement",
        title: "Exhibited AquaCare at the BSIT and BSIS Capstone Project Exhibit",
        organization: institute,
        description: "Presented AquaCare with my team at the 2026 exhibit, showing how the system monitors pH, dissolved oxygen, and temperature in milkfish cages.",
        projectIds: ["aquacare"],
        credentialId: 4,
      },
      {
        id: "programmer-internship",
        date: "Feb – May 2026",
        category: "Professional Experience",
        title: "Completed programmer internship",
        organization: internship.context,
        description: "Completed 486 hours of on-the-job training. I contributed to the Institute Awards Online Platform by fixing publishing and photo uploads and working on record editing, archiving, and staff approvals. My completion certificate is dated May 18, 2026.",
        projectIds: internship.projectIds,
        credentialId: 3,
      },
      {
        id: "trilogi-course",
        date: "April 24, 2026",
        dateTime: "2026-04-24",
        category: "Achievement",
        title: "User Experience Questionnaire Instruments",
        organization: "Universitas Trilogi",
        description: "Participated in an international course session on using questionnaires to evaluate user experience. The participation certificate was issued April 28, 2026.",
        credentialId: 8,
      },
      {
        id: "aquacare-deployment",
        date: "Feb 16 – Mar 27, 2026",
        category: "Project",
        title: "Completed and deployed the AquaCare team capstone",
        organization: `Institute of Aquatic and Applied Sciences, ${college}`,
        description: "Built the sensor unit for our fish-cage water quality monitor. My team presented, deployed, and implemented the system during this period. The deployment completion certificate was issued April 13, 2026.",
        projectIds: ["aquacare"],
        credentialId: 10,
        featured: true,
      },
    ],
  },
  {
    year: 2025,
    milestones: [
      {
        id: "icari-presentation",
        date: "December 1–3, 2025",
        category: "Achievement",
        title: "Presented AquaCare research at ICARI 2025",
        organization: "International Conference on Agricultural Research and Innovation",
        description: "Co-presented the team’s research on using IoT sensors to monitor water quality in milkfish cages. The conference recognized the team as presenters on December 3.",
        projectIds: ["aquacare"],
        credentialId: 9,
        preview: "credential",
        featured: true,
      },
      {
        id: "icari-participation",
        date: "December 1–3, 2025",
        category: "Achievement",
        title: "Participated in ICARI 2025",
        organization: "International Conference on Agricultural Research and Innovation",
        description: "Received a participation certificate signed by the ASSCAT college president for attending the international conference in Prosperidad, Agusan del Sur.",
        credentialId: 7,
      },
      {
        id: "seminar-day-two",
        date: "November 5, 2025",
        dateTime: "2025-11-05",
        category: "Achievement",
        title: "Advanced Seminar Series, Day 2",
        organization: institute,
        description: "Completed “The Power of Color in Graphic Design: Theory, Psychology, and Practice,” a seminar for fourth-year BSIT students.",
        credentialId: 2,
      },
      {
        id: "seminar-day-one",
        date: "October 8, 2025",
        dateTime: "2025-10-08",
        category: "Achievement",
        title: "Advanced Seminar Series, Day 1",
        organization: institute,
        description: "Completed “Journey from Science Practitioner to Information Technology Specialist,” a virtual seminar for fourth-year BSIT students. The completion certificate was issued October 17.",
        credentialId: 1,
      },
    ],
  },
  {
    year: 2024,
    milestones: [
      {
        id: "byte-fest-hackathon",
        date: "November 4, 2024",
        dateTime: "2024-11-04",
        category: "Achievement",
        title: "Third runner-up at the Byte Fest 2.0 Hackathon",
        organization: institute,
        description: "Placed third runner-up in the Institute of Computing hackathon themed “Digital Saga: Navigating the Tech Frontier.”",
        credentialId: 6,
        preview: "credential",
        featured: true,
      },
      {
        id: "packet-tracer",
        date: "February 5, 2024",
        dateTime: "2024-02-05",
        category: "Achievement",
        title: "Introduction to Packet Tracer",
        organization: "Cisco Networking Academy",
        description: "Completed the introductory course on Cisco’s network simulation tool, Packet Tracer.",
        credentialId: 12,
      },
      {
        id: "software-development",
        date: "2023–2024",
        category: "Project",
        title: "Software and Systems Development",
        description: "Built practical applications for managing patient records, tracking sales and inventory, and recording attendance through a camera-assisted workflow.",
        projectIds: ["hospital-management", "coffee-pos", "facial-attendance"],
      },
    ],
  },
  {
    year: 2022,
    milestones: [
      {
        id: "beginning-it-studies",
        date: "August 2022",
        dateTime: "2022-08",
        category: "Education",
        title: "Beginning of My IT Journey",
        organization: college,
        description: "Started my Bachelor of Science in Information Technology as a freshman, beginning my formal studies in programming, software development, and information technology.",
      },
    ],
  },
];

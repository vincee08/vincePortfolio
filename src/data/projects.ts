import type { ProjectId } from "./reports";

export type CaseWorkflow = {
  title: string;
  caption?: string;
  steps: {
    label: string;
    detail: string;
    example?: { label: string; value: string }[];
  }[];
};

export type CaseImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

type ProjectAccess = (
  | { visibility: "public"; status: "deployed"; liveUrl: string; githubUrl?: string }
  | { visibility: "private"; status?: "completed"; liveUrl?: never; githubUrl?: never }
) & { classification?: "capstone" };

export type Project = {
  id: ProjectId;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  illustrative?: true;
  featured?: true;
  tags: string[];
  caseStudy?: {
    problem: string;
    objective: string;
    users: string;
    role?: string;
    stack?: { name: string; purpose: string }[];
    coverSize?: Pick<CaseImage, "width" | "height">;
    workflow: CaseWorkflow;
    supportingImage?: CaseImage;
  };
} & ProjectAccess;

export const projects: Project[] = [
  {
    id: "aquacare",
    classification: "capstone",
    visibility: "private",
    title: "AquaCare",
    subtitle: "Aquaculture monitoring",
    description: "A team capstone that tracks pH, dissolved oxygen, and temperature in bangus fish cages in real time.",
    image: "/assets/aquacare.jpg",
    imageAlt: "AquaCare water-quality monitor in a blue enclosure with its sensor cables connected",
    imageCaption: "The AquaCare sensor unit built for the capstone.",
    featured: true,
    tags: ["Arduino Uno", "ESP32", "PHP", "MySQL"],
    caseStudy: {
      coverSize: { width: 1275, height: 832 },
      problem: "A spot check of a fish cage only captures water conditions at one moment. The team wanted a way to observe changes between checks.",
      objective: "Build a real-time monitoring system for pH, dissolved oxygen, and water temperature in bangus fish cages.",
      users: "Fish-cage operators monitoring the water conditions around their stock.",
      role: "Capstone co-developer · IoT device",
      stack: [
        { name: "Arduino Uno and ESP32", purpose: "The Arduino processes sensor readings. The ESP32 sends them to the web system over Wi-Fi." },
        { name: "PHP and MySQL", purpose: "The web system displays current readings and stores past measurements for review." },
      ],
      workflow: {
        title: "From sensor to water-quality record",
        steps: [
          { label: "Measure", detail: "The sensors collect pH, dissolved oxygen, and temperature readings at the fish cage." },
          { label: "Transmit", detail: "The controller processes the readings and sends them to the monitoring system." },
          { label: "Review", detail: "Operators can check current readings, review charts, and download water-quality records as documented in the capstone manuscript." },
        ],
      },
    },
  },
  {
    id: "almiraprints",
    status: "deployed",
    visibility: "public",
    title: "AlmiraPrints",
    subtitle: "Printing shop website",
    description: "A service catalog and quote flow that lets customers submit print requests and artwork for staff review.",
    image: "/assets/almira_prints.jpg",
    imageAlt: "AlmiraPrints homepage with a quote request button and examples of printed products",
    imageCaption: "AlmiraPrints public storefront.",
    featured: true,
    liveUrl: "https://almiraprints.vercel.app/",
    githubUrl: "https://github.com/vincee08/almiraprints",
    tags: ["Next.js", "React", "TypeScript", "Supabase"],
    caseStudy: {
      coverSize: { width: 1273, height: 625 },
      problem: "A custom print request needs details such as the product, quantity, deadline, and artwork. The shop needed one request form and a shared place for staff to review the details.",
      objective: "Let customers browse services and submit a quote request that staff can review and track in a private dashboard.",
      users: "Customers requesting custom prints and shop staff handling inquiries.",
      role: "Web developer · Quote requests and staff tools",
      stack: [
        { name: "Next.js, React, and TypeScript", purpose: "Build the service catalog, quote form, staff dashboard, and server endpoints." },
        { name: "Supabase", purpose: "Store requests in PostgreSQL and handle staff sign-in, private artwork storage, and live quote updates." },
      ],
      workflow: {
        title: "How a quote moves from customer to staff",
        steps: [
          { label: "Choose a service", detail: "Select the print service and quantity. The request summary updates as details are entered." },
          { label: "Send a request", detail: "Add contact details and optional artwork, then send the request to receive a reference number." },
          { label: "Review the inquiry", detail: "Staff can find the request in the private dashboard, open the artwork, and update its status." },
        ],
      },
      supportingImage: {
        src: "/assets/almiraprints-quote.webp",
        alt: "AlmiraPrints quote form next to a draft summary for 24 printed shirts, with the contact fields blank",
        caption: "The live quote form with an example print request. The draft summary updates as customers fill it in.",
        width: 1280,
        height: 960,
      },
    },
  },
  {
    id: "institute-awards",
    status: "deployed",
    visibility: "public",
    title: "Institute Awards Online Platform",
    subtitle: "Awards and recognition",
    description: "A searchable public awards portal with a dashboard for staff to manage recognitions and access.",
    image: "/assets/institute_awards_online_platform.jpg",
    imageAlt: "Institute Awards Online Platform homepage with a Browse Achievements button",
    imageCaption: "The public entry point to browse recognitions.",
    featured: true,
    liveUrl: "https://institute-awards-online-platform.vercel.app/",
    githubUrl: "https://github.com/vincee08/awards-online-platform",
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    caseStudy: {
      coverSize: { width: 1267, height: 622 },
      problem: "The Institute of Computing needed a public place to find achievements and a staff tool to manage award records and their visibility.",
      objective: "Make published recognitions searchable while giving authorized staff control over which records appear publicly.",
      users: "Students and other visitors browsing achievements, plus institute staff managing recognitions and administrator access.",
      role: "Co-developer · Award publishing and admin tools",
      stack: [
        { name: "React, TypeScript, and Vite", purpose: "Build the public awards browser and staff dashboard." },
        { name: "Supabase and PostgreSQL", purpose: "Store award records and images for the public portal and admin tools." },
        { name: "Firebase Authentication", purpose: "Sign in administrators and verify their identity at the API boundary." },
      ],
      workflow: {
        title: "From award record to public recognition",
        steps: [
          { label: "Create an award record", detail: "Authorized staff enter the award, its recipients, and other details. They can attach a photo." },
          { label: "Publish the record", detail: "Staff set the award to Visible to Public so it appears in the public portal." },
          { label: "Find the recognition", detail: "Visitors search by award or recipient and can narrow results by program." },
        ],
      },
    },
  },
  {
    id: "kwentong-interaktibo",
    status: "completed",
    visibility: "private",
    title: "Kwentong Interaktibo",
    subtitle: "Interactive storytelling",
    description: "A web tool for educators to create and publish stories with choices that change what students read next.",
    image: "/assets/kwentong-interaktibo.png",
    imageAlt: "Kwentong Interaktibo sign-in page",
    imageCaption: "The sign-in screen for the interactive story platform.",
    tags: ["PHP", "MySQL", "CSS", "JavaScript"],
    caseStudy: {
      coverSize: { width: 1919, height: 950 },
      problem: "A linear story gives every reader the same path. An educator writing a branching lesson needs a way to connect choices to different scenes.",
      objective: "Give educators one place to build, edit, and publish choice-based stories.",
      users: "Educators author stories. Students read them and choose what happens next.",
      role: "Web developer · Interactive storytelling platform",
      stack: [
        { name: "PHP", purpose: "Handle server-side requests for authoring and reading stories." },
        { name: "MySQL", purpose: "Store stories, scenes, and the choices that connect them." },
        { name: "CSS", purpose: "Style the authoring and reading interfaces." },
        { name: "JavaScript", purpose: "Handle interactions in the browser." },
      ],
      workflow: {
        title: "From story draft to reader choice",
        steps: [
          { label: "Write the scenes", detail: "An educator writes the scenes and connects them with choices." },
          { label: "Publish the story", detail: "The educator makes the story available to students." },
          { label: "Follow a branch", detail: "Each student chooses what happens next and reads the scene attached to that choice." },
        ],
      },
    },
  },
  {
    id: "facial-attendance",
    status: "completed",
    visibility: "private",
    title: "Smart Attendance",
    subtitle: "Attendance logging",
    description: "A camera-based system for tracking student and employee attendance in real time.",
    image: "/assets/smart attendance.png",
    imageAlt: "Illustrative Smart Attendance interface showing a face verification panel and a dashboard with sample check-ins",
    imageCaption: "Illustrative attendance dashboard and camera verification flow with sample data.",
    illustrative: true,
    tags: ["Python", "Camera", "Supabase", "PostgreSQL"],
    caseStudy: {
      coverSize: { width: 1365, height: 802 },
      problem: "Manual attendance takes someone away from other work to mark names and maintain records.",
      objective: "Build a real-time attendance monitoring system that makes it easier to track employees and students.",
      users: "Faculty and staff who record and review student and employee attendance.",
      role: "Full-stack developer and system analyst",
      stack: [
        { name: "Python", purpose: "Run the computer-vision processing that supports attendance logging." },
        { name: "Camera", purpose: "Capture the video used for attendance recognition." },
        { name: "Supabase", purpose: "Connect the application to the attendance data." },
        { name: "PostgreSQL", purpose: "Store attendance records." },
      ],
      workflow: {
        title: "Recognition to attendance log",
        caption: "Workflow illustration with a synthetic ID and time showing how a recognition becomes an attendance entry.",
        steps: [
          { label: "Capture", detail: "The system reads a face from a camera feed." },
          { label: "Recognize", detail: "The recognition step associates a match with an attendee.", example: [{ label: "Demo attendee", value: "ATT-007" }] },
          { label: "Log attendance", detail: "Record the matched attendee in the attendance log.", example: [{ label: "ATT-007 · 08:15", value: "Present" }] },
        ],
      },
    },
  },
  {
    id: "coffee-pos",
    status: "completed",
    visibility: "private",
    title: "Coffee Shop POS System",
    subtitle: "Point of sale and inventory",
    description: "A point-of-sale system that helps coffee shop owners track sales and manage inventory.",
    image: "/assets/coffee shop pos system.png",
    imageAlt: "Illustrative coffee shop checkout showing a drink menu, a sample order, and a sales summary",
    imageCaption: "Illustrative checkout and sales summary with sample order data.",
    illustrative: true,
    tags: ["React", "Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    caseStudy: {
      coverSize: { width: 1366, height: 769 },
      problem: "Recording orders and counting inventory in separate places makes it harder to keep stock levels aligned with sales.",
      objective: "Give coffee shop owners one system to track sales, record stock, and monitor inventory.",
      users: "Owners of small and midsize coffee shops who need to track sales and stock.",
      role: "Web developer and UI/UX designer",
      stack: [
        { name: "React", purpose: "Build the checkout, sales, and inventory interfaces." },
        { name: "Next.js", purpose: "Provide the web application framework for the frontend and backend." },
        { name: "TypeScript", purpose: "Define types for application code and data." },
        { name: "Supabase", purpose: "Connect the application to its data." },
        { name: "PostgreSQL", purpose: "Store sales and inventory records." },
      ],
      workflow: {
        title: "Coffee shop checkout",
        caption: "Workflow illustration using a sample drink order to show the link between checkout, sales, and stock.",
        steps: [
          { label: "Build the order", detail: "Enter the items and quantities at the counter.", example: [{ label: "Iced latte", value: "×2" }, { label: "Americano", value: "×1" }] },
          { label: "Record the sale", detail: "Complete the sale so the order appears in sales records.", example: [{ label: "Example sale", value: "3 items" }] },
          { label: "Review inventory", detail: "Check remaining stock after the sale is recorded." },
        ],
      },
    },
  },
  {
    id: "hospital-management",
    status: "completed",
    visibility: "private",
    title: "Hospital Management System",
    subtitle: "Records management",
    description: "A management system that helps hospital staff record, track, and monitor patients.",
    image: "/assets/hospital management system.png",
    imageAlt: "Illustrative hospital dashboard with a sample appointment schedule, patient queue, and recent admissions",
    imageCaption: "Illustrative hospital dashboard with fictional patient and staff records.",
    illustrative: true,
    tags: ["Java", "MySQL"],
    caseStudy: {
      coverSize: { width: 1164, height: 765 },
      problem: "Separately maintained records make patient, staff, and medical information harder to find and update.",
      objective: "Build a management system that helps hospital staff record, track, and monitor patients efficiently.",
      users: "Hospital staff responsible for managing patient and staff records.",
      role: "Full-stack web developer and system analyst",
      stack: [
        { name: "Java", purpose: "Build the application and its records-management logic." },
        { name: "MySQL", purpose: "Store and query patient, staff, and medical records." },
      ],
      workflow: {
        title: "Hospital records workflow",
        caption: "Workflow illustration with synthetic patient and staff IDs. It shows the records the system brings together.",
        steps: [
          { label: "Find a patient record", detail: "Open the relevant record in the patient directory.", example: [{ label: "Demo patient", value: "PT-042" }] },
          { label: "Check the medical record", detail: "Look up or update the medical information stored for that patient." },
          { label: "Manage staff records", detail: "Find and update staff information in the staff directory.", example: [{ label: "Demo staff", value: "ST-017" }] },
        ],
      },
    },
  },
];

export function caseStudyPath(project: Pick<Project, "id">) {
  return "/projects/" + project.id;
}

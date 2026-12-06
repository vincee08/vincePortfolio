import type { portfolioData } from "./portfolio";

export const credentialCategories = [
  { id: "recognition", title: "Recognition & Professional Achievements" },
  { id: "research", title: "Research & Academic Engagement" },
  { id: "training", title: "Technical Training & Learning" },
] as const;

type CredentialId = (typeof portfolioData.certifications)[number]["id"];

type CredentialRecord = {
  title: string;
  issuer: string;
  issuerLabel?: string;
  category: (typeof credentialCategories)[number]["id"];
  classification: "Recognition" | "Completion" | "Participation";
  date: string;
  detail?: string;
};

const dnsc = { issuer: "Davao del Norte State College", issuerLabel: "DNSC" };
const institute = { ...dnsc, issuer: `Institute of Computing, ${dnsc.issuer}` };
const conference = { issuer: "ICARI 2025 · Agusan del Sur State College of Agriculture and Technology", issuerLabel: "ICARI" };

// Document issue dates, except where the certificate explicitly lists a completion date.
export const credentialRecords: Record<CredentialId, CredentialRecord> = {
  1: { ...institute, title: "Advanced Seminar Series — Day 1", category: "training", classification: "Completion", date: "2025-10-17" },
  2: { ...institute, title: "Advanced Seminar Series — Day 2", category: "training", classification: "Completion", date: "2025-11-05" },
  3: { ...institute, title: "On-the-Job Training Completion", category: "recognition", classification: "Completion", date: "2026-05-18", detail: "486 training hours" },
  4: { ...institute, title: "BSIT and BSIS Capstone Project Exhibit 2026", category: "research", classification: "Participation", date: "2026-06-01", detail: "Project exhibition participation" },
  5: { ...dnsc, title: "Community Service Activity", category: "research", classification: "Participation", date: "2026-06-08" },
  6: { ...institute, title: "Byte Fest 2.0 Hackathon — Third Runner-Up", category: "recognition", classification: "Recognition", date: "2024-11-04" },
  7: { ...conference, title: "ICARI 2025 Conference Participation", category: "research", classification: "Participation", date: "2025-12-03", detail: "International conference participation" },
  8: { title: "User Experience Questionnaire Instruments", issuer: "Universitas Trilogi", category: "training", classification: "Participation", date: "2026-04-28" },
  9: { ...conference, title: "AquaCare Research Presentation at ICARI 2025", category: "research", classification: "Recognition", date: "2025-12-03" },
  10: { ...dnsc, title: "AquaCare Deployment Accomplishment", issuer: `Institute of Aquatic and Applied Sciences, ${dnsc.issuer}`, category: "recognition", classification: "Completion", date: "2026-04-13", detail: "Capstone deployment completion" },
  11: { ...institute, title: "Institute Awards Online Platform", category: "recognition", classification: "Recognition", date: "2026-06-01" },
  12: { title: "Introduction to Packet Tracer", issuer: "Cisco Networking Academy", issuerLabel: "Cisco", category: "training", classification: "Completion", date: "2024-02-05" },
};

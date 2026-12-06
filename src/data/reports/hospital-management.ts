import type { ProjectReport } from "./types";

export const hospitalManagement = {
  summary: "Hospital Management System organizes patient and related records for staff who need to record, track, and monitor patients. The project combines a Java application with a MySQL database and includes security work intended to protect patient records.",
  background: "Staff need to find the right patient record and update it as information changes. This project brings record-management tasks into an application backed by a relational database so staff can maintain and retrieve related information.",
  objectives: [
    "Organize patient, medical, and staff information in a relational database.",
    "Give hospital staff an application for finding and updating records.",
    "Protect access to patient records through implemented security features.",
  ],
  stakeholders: [
    { label: "Hospital staff", detail: "Locate existing patient and staff records and maintain them as details change." },
    { label: "Staff who manage medical information", detail: "Use the records workflow to retrieve and update the information associated with a patient." },
    { label: "Patients", detail: "Have an interest in the accuracy and privacy of the records staff maintain about them." },
  ],
  scope: "The developer-confirmed scope covers tracking patients, record-management screens, integration with MySQL, and privacy-related features. The supplied dashboard is an illustrative interface with fictional records.",
  limitations: "The Java framework, exact access controls, retention policy, interoperability, deployment environment, and compliance or security assessment await confirmation.",
  responsibilities: [
    "I worked as a full-stack web developer and system analyst. I implemented the frontend and backend and connected the application to MySQL.",
    "I implemented security features to protect the privacy of patient records. Specific controls, test methods, and deployment responsibilities await confirmation.",
  ],
  architecture: {
    description: "This logical view shows the confirmed application layers. Record-management screens send requests to Java application logic, which retrieves or updates records in MySQL. The implementation includes privacy-related controls.",
    stages: [
      { label: "Staff interface", detail: "Lets staff find and maintain records." },
      { label: "Java application", detail: "Handles record-management logic and applies implemented security controls." },
      { label: "MySQL", detail: "Stores patient, staff, and medical records as related data." },
    ],
  },
  features: [
    { label: "Patient records", detail: "Staff can find the relevant patient record to record or check current information." },
    { label: "Medical and staff records", detail: "The application provides workflows for information associated with patients and staff." },
    { label: "Privacy-related controls", detail: "The implementation includes measures intended to limit improper access to patient records." },
  ],
  implementation: [
    "The interface and Java backend share a database-backed records workflow. The application keeps patient and associated information available for retrieval and updates.",
    "Handling private records was part of development. The exact mechanisms and behavior under different staff permissions await confirmation.",
  ],
  validation: [
    "The project notes establish the functional scope, Java and MySQL stack, and the developer’s privacy work. The portfolio walkthrough uses fictional record identifiers.",
    "Executed record-integrity tests, permission checks, deployment validation, and security-assessment results await confirmation.",
  ],
  impact: "The project demonstrates a central workflow for maintaining and looking up patient records. Actual clinical adoption and operational improvements await confirmation.",
  future: [
    "Document the implemented controls and verify access with synthetic records and representative staff roles.",
    "Define audit, retention, backup, and recovery requirements before production use with patient information.",
  ],
  conclusion: "The project brings together Java application development, relational data integration, and privacy considerations for a hospital records workflow.",
  sources: [{ label: "Project purpose, contribution, and confirmed technologies supplied by Vince Buladaco" }],
  related: ["facial-attendance", "coffee-pos"],
} satisfies ProjectReport;

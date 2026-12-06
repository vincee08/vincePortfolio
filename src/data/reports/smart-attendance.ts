import type { ProjectReport } from "./types";

export const smartAttendance = {
  summary: "Smart Attendance explores real-time attendance tracking for students and employees. A camera provides input for recognition. The system records attendance and presents records in a web interface for faculty and staff.",
  background: "Faculty and staff need a current attendance record while managing classes and other duties. The project combines camera input and a records interface to reduce the manual work of marking and reviewing check-ins.",
  objectives: [
    "Use camera input and Python-based processing to support attendee recognition.",
    "Store attendance entries so faculty and staff can review them in a web interface.",
    "Support tracking of both student and employee attendance in the same system.",
  ],
  stakeholders: [
    { label: "Faculty", detail: "Review attendance for the students they are responsible for." },
    { label: "Staff", detail: "Review recorded student and employee attendance and identify entries that require follow-up." },
    { label: "Students and employees", detail: "Participate in the check-in process. Their attendance is the subject of the recorded entries." },
  ],
  scope: "The project covers camera-based recognition, attendance logging, and a web interface for reviewing records. The portfolio visual represents the workflow using fictional check-ins.",
  limitations: "Enrollment procedures, recognition thresholds, retry behavior, processing latency, image retention, and production access policies await confirmation.",
  responsibilities: [
    "I worked as a full-stack developer and system analyst. I built the web interface and developed the backend logic for the attendance system.",
    "Individual ownership of model selection, test execution, and deployment awaits confirmation.",
  ],
  architecture: {
    description: "This is a logical view of the confirmed components. A camera supplies input to Python processing. Attendance information is stored through Supabase in PostgreSQL and is available in the web interface.",
    stages: [
      { label: "Camera", detail: "Supplies the image used for recognition." },
      { label: "Python processing", detail: "Processes the camera input for the recognition step." },
      { label: "Supabase and PostgreSQL", detail: "Connect the application to persistent attendance records." },
      { label: "Web interface", detail: "Lets faculty and staff review recorded attendance." },
    ],
  },
  features: [
    { label: "Camera-based check-in", detail: "Provides image input for associating a check-in with an attendee." },
    { label: "Attendance recording", detail: "Stores the attendance entry after the recognition step." },
    { label: "Records review", detail: "Gives faculty and staff a browser interface for reviewing attendance." },
  ],
  implementation: [
    "The system separates image processing from attendance storage and review. A recognition event becomes a persistent record that staff can revisit.",
    "The project notes establish the workflow and stack. The recognition library, duplicate check-in rules, and integration details await confirmation.",
  ],
  validation: [
    "The project description and developer confirmation establish the intended workflow. The portfolio diagram uses synthetic entries to explain it.",
    "Recorded tests for recognition success and failure, duplicate handling, and real-time performance await confirmation. Sample counts in the illustration are fictional.",
  ],
  impact: "The project demonstrates how a camera-based check-in can feed a reviewable attendance record. Measured time savings, accuracy, and institutional deployment remain to be verified.",
  future: [
    "Measure recognition errors across lighting and camera conditions using approved test data.",
    "Confirm retention and access rules, and define a manual review path for uncertain or missed check-ins.",
  ],
  conclusion: "Smart Attendance connects the recognition step to a records interface for faculty and staff to review student and employee attendance.",
  sources: [{ label: "Role, project workflow, and confirmed technology stack supplied by Vince Buladaco" }],
  related: ["aquacare", "institute-awards"],
} satisfies ProjectReport;

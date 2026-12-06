import type { ProjectReport } from "./types";

export const instituteAwards = {
  summary: "The Institute Awards Online Platform has a public achievement browser and a staff workspace for managing recognition records. Staff control which records are published. Visitors can search published achievements and narrow results by academic program.",
  background: "The Institute of Computing needed a public way to present achievements and an internal process for maintaining them. The team built the public browser and administrative tools around the same recognition records so staff can update entries without maintaining a separate public listing.",
  objectives: [
    "Publish approved recognition records with recipient and program information.",
    "Help visitors find awards and recipients using search and program filters.",
    "Give authorized staff tools to edit and archive records and manage administrator access.",
  ],
  stakeholders: [
    { label: "Students and public visitors", detail: "Find recognition records by award, recipient, or academic program." },
    { label: "Institute staff", detail: "Create recognition records, add photos, set visibility, and update or archive entries when needed." },
    { label: "Administrators", detail: "Review pending administrator access and manage account approval." },
  ],
  scope: "The system covers public discovery of published achievements and administration of recognition records and staff access. The staff interface includes photo handling and visibility settings.",
  limitations: "Public results depend on published records and the deployed data service. A public-page check during portfolio review showed an achievement-loading error. The publishing workflow is documented from the source and was reviewed without changing records on the live system.",
  responsibilities: [
    "As a co-developer I fixed publishing and photo uploads, repaired the edit and archive API routes, and fixed administrator approval and rejection actions.",
    "The implementation is a team project. My documented fixes are tracked separately in the project’s commit history.",
  ],
  technologies: [
    { label: "React Router and Tailwind CSS", detail: "Route and style the public pages and staff tools." },
    { label: "Vercel API routes", detail: "Run administrative endpoints that verify credentials and handle record changes." },
  ],
  architecture: {
    description: "The public browser reads published awards from Supabase. The staff flow is separate. Staff authenticate through Firebase, and administrative endpoints verify their tokens before making record changes.",
    stages: [
      { label: "Staff workspace", detail: "Staff enter award details, recipients, images, and visibility." },
      { label: "Administrative API", detail: "Verifies Firebase identity and handles authorized edits and archive requests." },
      { label: "Supabase", detail: "Stores recognition records in PostgreSQL and supports award images." },
      { label: "Public browser", detail: "Shows published entries and filters them by search terms and program." },
    ],
  },
  features: [
    { label: "Achievement search", detail: "Visitors can look up awards and recipients and narrow the result set by program." },
    { label: "Award editor and media", detail: "Staff enter award details and attach a photo when one is available." },
    { label: "Publication and archiving", detail: "Staff can publish a recognition or retain an archived record outside the public listing." },
    { label: "Administrator approval", detail: "Admin-management tools let authorized staff approve or reject pending accounts." },
  ],
  implementation: [
    "The public and administrative views use different access paths. The public view filters for published awards. Administrative actions go through the protected API.",
    "The project history records fixes to publishing on local and hosted environments, unavailable edit or archive methods, and administrator approval actions.",
  ],
  validation: [
    "Source review traced the award form’s publication setting, the public query’s published filter, and the staff API’s token verification.",
    "The public route and search interface rendered during portfolio review. Retrieval of award records returned a service error. A completed staff acceptance test and the resulting deployment status await confirmation.",
  ],
  impact: "The Institute of Computing recognized me as one of the platform’s developers in June 2026. The platform provides a public discovery interface and a staff-controlled recognition workflow. Usage and publication totals await confirmation.",
  outcomeSummary: "The Institute of Computing recognized me as a platform co-developer in June 2026.",
  future: [
    "Add a release check that publishes a synthetic record, confirms it appears publicly, then archives it in a test environment.",
    "Add monitoring for portal data retrieval so staff can identify service failures that interrupt public access.",
  ],
  conclusion: "The project makes recognition an explicit publishing workflow, with staff controls for managing what the public can find.",
  sources: [
    { label: "Project source and architecture overview", href: "https://github.com/vincee08/awards-online-platform" },
    { label: "Award edit and archive API fix", href: "https://github.com/vincee08/awards-online-platform/commit/c4cb5ca" },
    { label: "Institute of Computing recognition certificate", href: "/#certifications" },
  ],
  related: ["kwentong-interaktibo", "almiraprints"],
} satisfies ProjectReport;

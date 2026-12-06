import type { ProjectReport } from "./types";

export const almiraprints = {
  summary: "AlmiraPrints is a custom-printing storefront and an inquiry workspace for shop staff. Customers explore available services, submit specifications and optional artwork, and receive a reference number after the request is saved. Staff can review the request and update its status from a protected dashboard.",
  background: "AlmiraPrints handles work with variable quantities, sizes, materials, deadlines, and artwork. The website links the public catalog to a structured quote flow so customers can start from a specific service or an example of previous work.",
  objectives: [
    "Help customers identify the printing service that fits their request.",
    "Capture the specifications and optional artwork needed for a staff review.",
    "Give staff a shared queue for reviewing inquiries, opening artwork, and tracking status.",
  ],
  stakeholders: [
    { label: "Print customers", detail: "Browse services and completed work, describe a custom job, and keep the request reference." },
    { label: "Shop staff", detail: "Find incoming quotes and messages, review artwork, and update quote status." },
    { label: "Staff account administrators", detail: "Provision staff accounts that can access the private workspace." },
  ],
  scope: "The public site includes the catalog, gallery, quote form, and contact form. The protected workspace covers quote and message review, status updates, and artwork access. Quote artwork supports one optional file up to 10 MB.",
  limitations: "The quote flow records a request for review. Shop staff confirm pricing, availability, and production timing separately. The dashboard is the current inbox for both forms.",
  responsibilities: [
    "I implemented the quote backend and staff dashboard and added the Supabase schema for quotes and staff.",
    "I added private storage for contact messages and contributed to the website’s service and project presentation. The repository records this work in separate commits.",
  ],
  technologies: [
    { label: "Tailwind CSS and Radix UI", detail: "Style the responsive storefront and provide interaction primitives." },
    { label: "React Hook Form and Zod", detail: "Handle form state and validate request data." },
    { label: "Vercel", detail: "Hosts the public site and Next.js application routes." },
  ],
  architecture: {
    description: "Next.js serves both the public experience and staff routes. The application validates inquiries, stores private request records in Supabase, and acknowledges a quote after saving the record and any required artwork.",
    stages: [
      { label: "Public storefront", detail: "Customers choose a service and prepare specifications and optional artwork." },
      { label: "Next.js endpoints", detail: "Validate the request and coordinate the save and acknowledgment." },
      { label: "Supabase", detail: "Stores private request rows and artwork and handles staff authentication." },
      { label: "Staff dashboard", detail: "Shows saved inquiries and receives new quote updates through Realtime." },
    ],
  },
  features: [
    { label: "Service and project discovery", detail: "Customers can browse printing categories and examples before opening the quote form." },
    { label: "Live quote summary", detail: "The form reflects selected services, quantities, and other entered details in the draft summary." },
    { label: "Private artwork and inquiries", detail: "Artwork uploads to private storage. The quote and contact records are visible in the staff workspace." },
    { label: "Staff review", detail: "Staff can search and filter requests, inspect artwork, and update a quote’s status." },
  ],
  implementation: [
    "A quote may involve both a database row and a file. The workflow returns success after the required data is saved, so the reference corresponds to a request staff can review.",
    "The implementation moved inquiry handling into a private dashboard. The contact route reuses a reference for matching retries, reducing duplicate entries after a retry.",
  ],
  validation: [
    "Repository unit tests cover quote and contact validation, the 10 MB artwork boundary, save failures, and acknowledgment behavior. Catalog tests cover search and links into the quote flow.",
    "A local Supabase integration test covers private records and artwork, duplicate prevention, staff access, status updates, and new-quote events.",
    "The portfolio screenshot shows the live quote form updating a draft for 24 shirts. The screenshot was captured without sending the request.",
  ],
  impact: "The public catalog and quote form are available online. The saved reference connects the customer’s submitted specifications and artwork with the staff review workflow. Conversion and processing-time data await confirmation.",
  outcomeSummary: "The live storefront gives customers a quote reference that staff can use to locate the request and its artwork.",
  future: [
    "Measure how often visitors complete the quote flow and where they leave it.",
    "Explore customer status lookup using request references and an appropriate verification step.",
  ],
  conclusion: "AlmiraPrints connects a service storefront to the private review tools the shop uses to handle custom-print inquiries.",
  sources: [
    { label: "Project README and inquiry delivery documentation", href: "https://github.com/vincee08/almiraprints" },
    { label: "Quote backend and staff dashboard commit", href: "https://github.com/vincee08/almiraprints/commit/1365c03" },
    { label: "Public quote form", href: "https://almiraprints.vercel.app/quote" },
  ],
  related: ["coffee-pos", "institute-awards"],
} satisfies ProjectReport;

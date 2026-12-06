import type { ProjectReport } from "./types";

export const coffeePos = {
  summary: "Coffee Shop POS System is a solo project for small and midsize cafés. The point-of-sale (POS) workflow links taking an order, recording the sale, and checking stock so owners can review sales and inventory in one application.",
  background: "Counter staff and shop owners need different parts of the same transaction. Staff need to capture the order while the owner needs records for sales and stock review. The project groups those tasks in a shared workflow.",
  objectives: [
    "Capture ordered items and quantities at the counter.",
    "Store sales so owners can review recorded transactions.",
    "Let owners record stock and check inventory alongside sales.",
  ],
  stakeholders: [
    { label: "Café owners", detail: "Review sales activity and track remaining stock." },
    { label: "Counter staff", detail: "Enter orders and record sales as they serve customers." },
  ],
  scope: "The documented project includes checkout, sales records, and stock review in a web application. The portfolio shows an illustrative order and sample sales figures.",
  limitations: "Payment provider integration, receipts, inventory units, offline operation, and multi-location support await confirmation.",
  responsibilities: [
    "I designed the user experience and interface and implemented both the frontend and backend.",
    "This was a solo project. Details about production deployment and the scope of automated tests await confirmation.",
  ],
  architecture: {
    description: "The React interface collects order details and shows sales and inventory views. Next.js supports the web and server logic. Supabase connects the application to PostgreSQL, where sales and inventory records are stored.",
    stages: [
      { label: "React checkout", detail: "Captures order items and quantities." },
      { label: "Next.js and TypeScript", detail: "Handle application inputs and the logic connecting sales and stock workflows." },
      { label: "Supabase and PostgreSQL", detail: "Persist sales and inventory records for review." },
    ],
  },
  features: [
    { label: "Order entry", detail: "Counter staff build an order from the items and quantities the customer selects." },
    { label: "Sales tracking", detail: "Recorded transactions give the owner a history of completed sales." },
    { label: "Stock and inventory review", detail: "Owners can record stock and check remaining inventory alongside sales activity." },
  ],
  implementation: [
    "I designed the checkout around a short path from order entry to a recorded sale. The back-office workflow puts sales and stock review in the same application.",
    "TypeScript provides common types for the frontend and backend. The exact persistence rules for voids, refunds, and stock deductions await confirmation.",
  ],
  validation: [
    "The project notes and confirmed role establish the scope and stack. The portfolio walkthrough shows a synthetic order moving from checkout to sales and inventory review.",
    "Executed tests, reconciliation results, and any production trial await confirmation. The figures in the product illustration are sample values.",
  ],
  impact: "The project demonstrates a single application for checkout, sales review, and inventory tasks. Sales volume, processing time, and shop adoption await confirmation.",
  future: [
    "Test inventory reconciliation across purchases, voids, refunds, and simultaneous orders.",
    "Evaluate receipt support and offline checkout against the needs of a café counter.",
  ],
  conclusion: "The project shows how a single developer designed and implemented both the point-of-sale interface and the server-side workflows that support it.",
  sources: [{ label: "Solo project scope, role, and technology stack supplied by Vince Buladaco" }],
  related: ["almiraprints", "hospital-management"],
} satisfies ProjectReport;

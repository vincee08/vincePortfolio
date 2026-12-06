export type ReportEntry = { label: string; detail: string };

export type ProjectReport = {
  summary: string;
  background: string;
  objectives: string[];
  stakeholders: ReportEntry[];
  scope: string;
  limitations: string;
  responsibilities: string[];
  technologies?: ReportEntry[];
  architecture: {
    description: string;
    stages: ReportEntry[];
  };
  features: ReportEntry[];
  implementation: string[];
  validation: string[];
  impact: string;
  outcomeSummary?: string;
  future: string[];
  conclusion: string;
  sources: { label: string; href?: string }[];
  related: string[];
};

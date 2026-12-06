import type { ProjectReport } from "./types";

export const kwentongInteraktibo = {
  summary: "Kwentong Interaktibo gives educators a way to author stories that branch at decision points. Educators write scenes, connect choices to subsequent scenes, and publish the story for students to explore. Readers follow the path determined by their choices.",
  background: "A branching lesson has two kinds of content to maintain. The author writes the scenes and also defines where each choice leads. The project brings both tasks into one authoring interface and separates them from the student’s reading experience.",
  objectives: [
    "Provide tools for writing and editing scenes and the choices that connect them.",
    "Let educators publish an interactive story for student access.",
    "Display the scene that corresponds to the student’s selected choice.",
  ],
  stakeholders: [
    { label: "Educators", detail: "Create lesson stories, edit branching paths, and decide when students can read the story." },
    { label: "Students", detail: "Read the current scene and choose how the story continues." },
  ],
  scope: "The documented scope includes educator authoring, story publishing, and browser-based reading. The report describes the PHP and MySQL implementation identified by the developer.",
  limitations: "Hosting and authentication details, supported media formats, and classroom evaluation results await confirmation.",
  responsibilities: [
    "I developed the interactive storytelling platform for educators.",
    "My documented contribution covers the authoring and publishing experience. Additional details about database design, testing, deployment, and collaboration await confirmation.",
  ],
  architecture: {
    description: "The logical flow shows the confirmed browser, PHP, and MySQL layers. A story consists of scenes and the choices that link them. The exact database tables and request contracts await confirmation.",
    stages: [
      { label: "Author or reader", detail: "Creates content, publishes a story, or follows a choice in the browser." },
      { label: "PHP application", detail: "Handles story requests and retrieves the content needed for the authoring or reading view." },
      { label: "MySQL", detail: "Stores story content and the relationships between scenes and choices." },
    ],
  },
  features: [
    { label: "Scene authoring", detail: "Educators write and edit the story in units that students can read one at a time." },
    { label: "Branching choices", detail: "An author connects each choice to the scene that follows it." },
    { label: "Publishing and reading", detail: "Once the educator publishes a story, a reader can select a choice and continue along a connected path." },
  ],
  implementation: [
    "The design separates the content being read from the paths between scenes. This supports different outcomes from the same starting point.",
    "The authoring interaction must keep links between scenes understandable as content changes. How the implemented editor handles missing targets and loops awaits confirmation.",
  ],
  validation: [
    "The portfolio includes the project’s sign-in screen, and the feature and stack descriptions come from the project notes and developer confirmation.",
    "Functional test results for publishing, complete branch traversal, and malformed story paths await confirmation.",
  ],
  impact: "The project demonstrates a way to package branching lessons as shareable browser-based stories. Classroom adoption and learning outcomes await confirmation.",
  future: [
    "Add a branch map that helps authors spot unreachable scenes and missing choice targets.",
    "Add a preview that lets educators walk every available path before publication.",
  ],
  conclusion: "Kwentong Interaktibo makes branching structure part of the educator’s authoring task and gives students a choice-driven reading experience.",
  sources: [{ label: "Project sign-in screen and stack and workflow details supplied by Vince Buladaco" }],
  related: ["institute-awards", "facial-attendance"],
} satisfies ProjectReport;

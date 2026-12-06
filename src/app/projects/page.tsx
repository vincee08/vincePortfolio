import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { ProjectCollection } from "@/components/ui/ProjectCollection";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import "./catalog.css";

export const metadata = pageMetadata(
  "Projects | Vince Buladaco",
  "Explore Vince Buladaco’s web projects and case studies in aquaculture, education, inventory, and records management.",
  "/projects",
);

const liveProjects = projects.filter((project) => project.visibility === "public");
const privateProjects = projects.filter((project) => project.visibility === "private");

export default function ProjectsPage() {
  return (
    <main className="site-container route-content project-catalog" id="main-content" tabIndex={-1}>
      <header className="route-header catalog-header">
        <Link className="text-link back-link" href="/#projects"><ArrowLeft aria-hidden="true" size={17} /> Back to selected work</Link>
        <h1>All projects</h1>
        <p>Explore seven projects across web development, education, records management, and monitoring hardware. Each case study includes a technical report.</p>
        <nav className="catalog-jump-links" aria-label="Jump to project group">
          <a className="text-link" href="#live-projects">Live projects <ArrowDown aria-hidden="true" size={16} /></a>
          <a className="text-link" href="#private-projects">Private projects <ArrowDown aria-hidden="true" size={16} /></a>
        </nav>
      </header>
      <section className="catalog-group" id="live-projects" aria-labelledby="live-projects-heading">
        <h2 className="subsection-title" id="live-projects-heading">Live projects</h2>
        <ProjectCollection items={liveProjects} visibility="public" />
      </section>
      <section className="catalog-group" id="private-projects" aria-labelledby="private-projects-heading">
        <header className="catalog-group-header">
          <h2 className="subsection-title" id="private-projects-heading">Private projects</h2>
          <p>The case studies are public. The applications and source code remain private.</p>
        </header>
        <ProjectCollection items={privateProjects} visibility="private" />
      </section>
    </main>
  );
}

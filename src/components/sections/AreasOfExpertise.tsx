import { ArrowUpRight, BriefcaseBusiness, Globe, Layers3, Workflow } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function AreasOfExpertise() {
  return (
    <section id="services" className="section" aria-labelledby="services-heading" tabIndex={-1}>
      <div className="site-container">
        <div className="section-head">
          <div>
            <h2 id="services-heading" className="section-title">Services</h2>
          </div>
          <p className="section-intro">Websites, portfolios, and custom systems for businesses and professionals.</p>
        </div>
        <ul className="expertise-grid">
          {portfolioData.services.map(({ id, title, description }) => {
            const Icon = serviceIcons[id] ?? Globe;
            return (
              <li className="expertise-card" key={id}>
                <Icon aria-hidden="true" size={24} />
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            );
          })}
        </ul>
        <a href="#contact" className="text-link mt-6">Discuss your project <ArrowUpRight aria-hidden="true" size={18} /></a>
      </div>
    </section>
  );
}

const serviceIcons: Record<string, typeof Globe> = {
  "web-dev": Globe,
  "ai-solutions": BriefcaseBusiness,
  iot: Layers3,
  "system-architecture": Workflow,
};

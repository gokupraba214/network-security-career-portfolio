import {
  ArrowRight,
  Building2,
  ChevronDown,
  Cloud,
  Code2,
  GraduationCap,
  ListChecks,
  MessageSquareText,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { careerPathways } from "@/content/career-paths";

const pathwayIcons = {
  cloud: Cloud,
  workflow: Workflow,
  shield: ShieldCheck,
} as const;

export function CareerPathsSection() {
  return (
    <section
      className="career-section"
      id="career-paths"
      aria-labelledby="career-paths-title"
    >
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">02 / Career exploration</p>
          <h2 id="career-paths-title">Career Paths</h2>
        </div>

        <div className="career-list">
          {careerPathways.map((pathway) => {
            const Icon = pathwayIcons[pathway.icon];

            return (
              <article
                className="career-card"
                key={pathway.title}
              >
                <div className="career-card-heading">
                  <span className="career-role-icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <div className="career-role-title">
                    <h3>{pathway.title}</h3>
                    <span className="status-label">{pathway.direction}</span>
                  </div>
                </div>

                <p className="career-purpose">{pathway.purpose}</p>

                <details className="career-details">
                  <summary>
                    <span>Explore role details</span>
                    <ChevronDown size={17} aria-hidden="true" />
                  </summary>
                  <div className="career-detail-grid">
                    <section className="career-detail">
                      <h4>
                        <ShieldCheck size={16} aria-hidden="true" />
                        Security relevance
                      </h4>
                      <p>{pathway.securityRelevance}</p>
                    </section>

                    <section className="career-detail">
                      <h4>
                        <ListChecks size={16} aria-hidden="true" />
                        Main responsibilities
                      </h4>
                      <ul>
                        {pathway.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>

                    <section className="career-detail">
                      <h4>
                        <Code2 size={16} aria-hidden="true" />
                        Technical skills
                      </h4>
                      <ul className="career-skill-list">
                        {pathway.technicalSkills.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>

                    <section className="career-detail">
                      <h4>
                        <MessageSquareText size={16} aria-hidden="true" />
                        Professional skills
                      </h4>
                      <ul className="career-skill-list">
                        {pathway.professionalSkills.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>

                    <section className="career-detail">
                      <h4>
                        <GraduationCap size={16} aria-hidden="true" />
                        Qualifications and certifications
                      </h4>
                      <ul>
                        {pathway.qualifications.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>

                    <section className="career-detail">
                      <h4>
                        <Building2 size={16} aria-hidden="true" />
                        Possible industries
                      </h4>
                      <ul>
                        {pathway.industries.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>

                    <section className="career-detail career-progression">
                      <h4>
                        <ArrowRight size={16} aria-hidden="true" />
                        Career progression
                      </h4>
                      <p>{pathway.progression}</p>
                    </section>

                    <div className="career-sources">
                      <span>Sources</span>
                      {pathway.sources.map((source) => (
                        <a
                          href={source.href}
                          key={source.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {source.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import {
  Activity,
  Cloud,
  KeyRound,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { futureProspects } from "@/content/future-prospects";

const prospectIcons = {
  layers: Layers,
  platform: Workflow,
  kubernetes: Cloud,
  ai: Activity,
  "supply-chain": ShieldCheck,
  "zero-trust": KeyRound,
} as const;

export function FutureProspectsSection() {
  return (
    <section
      className="section-shell future-section"
      id="future-prospects"
      aria-labelledby="future-prospects-title"
    >
      <div className="section-heading">
        <p className="eyebrow">04 / Future prospects</p>
        <h2 id="future-prospects-title">Future Prospects</h2>
        <p>
          These trends may shape Cloud Engineer responsibilities and learning;
          survey findings reflect their study samples.
        </p>
      </div>

      <div className="future-grid">
        {futureProspects.map((prospect) => {
          const Icon = prospectIcons[prospect.icon];

          return (
            <article className="future-card" key={prospect.title}>
              <div className="future-card-heading">
                <span className="future-icon" aria-hidden="true">
                  <Icon size={21} />
                </span>
                <h3>{prospect.title}</h3>
              </div>
              <p className="future-summary">{prospect.summary}</p>
              <div className="future-impact">
                <h4>Cloud Engineer impact</h4>
                <p>{prospect.impact}</p>
              </div>
              {prospect.evidence && (
                <p className="future-evidence">{prospect.evidence}</p>
              )}
              <div className="future-skill-list">
                <h4>Skills to build</h4>
                <ul>
                  {prospect.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
              <div className="future-sources">
                {prospect.sources.map((source) => (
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
            </article>
          );
        })}
      </div>
    </section>
  );
}

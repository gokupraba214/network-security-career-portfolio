import {
  BriefcaseBusiness,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  Network,
  Server,
  Workflow,
} from "lucide-react";
import {
  competencyGoals,
  skillGroups,
  transferableStrengths,
} from "@/content/skills";

const skillIcons = {
  cloud: Cloud,
  network: Network,
  systems: Server,
  devops: Workflow,
  programming: Code2,
  database: Database,
  operations: BriefcaseBusiness,
} as const;

export function SkillsSection() {
  return (
    <section
      className="section-shell skills-section"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="section-heading">
        <p className="eyebrow">05 / Skills and competency gaps</p>
        <h2 id="skills-title">Skills &amp; Competency Gaps</h2>
        <p>
          Experience labels show where I learned or practised each skill;
          development goals are listed separately.
        </p>
      </div>

      <div className="skill-grid">
        {skillGroups.map((group) => {
          const Icon = skillIcons[group.icon];

          return (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-heading">
                <span className="skill-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <h3>{group.title}</h3>
              </div>
              <ul className="skill-items">
                {group.skills.map((skill) => (
                  <li className="skill-item" key={skill.name}>
                    <strong>{skill.name}</strong>
                    <div className="skill-provenance-list">
                      {skill.experience.map((experience) => (
                        <span
                          className={`skill-provenance skill-provenance-${experience.type}`}
                          key={experience.label}
                        >
                          {experience.label}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="transferable-strengths">
        <h3>Transferable strengths</h3>
        <ul>
          {transferableStrengths.map((strength) => (
            <li key={strength}>{strength}</li>
          ))}
        </ul>
      </div>

      <div className="competency-section">
        <div className="competency-heading">
          <div>
            <p className="eyebrow">Future learning goals</p>
            <h3>Competency gaps to develop</h3>
          </div>
        </div>

        <div className="competency-grid">
          {competencyGoals.map((goal) => (
            <article className="competency-card" key={goal.title}>
              <span className="status-label">Future goal</span>
              <h4>{goal.title}</h4>
              <details className="competency-details">
                <summary>
                  <span>Practical activity &amp; expected evidence</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </summary>
                <div>
                  <p>
                    <strong>Practical activity</strong>
                    {goal.activity}
                  </p>
                  <p>
                    <strong>Expected evidence</strong>
                    {goal.evidence}
                  </p>
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

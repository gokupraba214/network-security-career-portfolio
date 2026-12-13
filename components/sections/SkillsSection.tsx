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
      className="skills-section"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">05 / Skills and competency gaps</p>
          <h2 id="skills-title">Skills &amp; Competency Gaps</h2>
          <p>
            Proficiency labels distinguish my current ability from the experience
            source, while development goals are listed separately.
          </p>
        </div>

        <div className="proficiency-legend" aria-label="Proficiency level legend">
          <h3>Skills and proficiency levels</h3>
          <div>
            <span className="proficiency-badge proficiency-beginner">
              <strong>Beginner</strong> fundamentals and guided basic tasks
            </span>
            <span className="proficiency-badge proficiency-intermediate">
              <strong>Intermediate</strong> routine tasks with some independence
            </span>
            <span className="proficiency-badge proficiency-professional">
              <strong>Professional</strong> used in workplace responsibilities
            </span>
          </div>
        </div>

        <div className="skill-grid">
          {skillGroups.map((group) => {
            const Icon = skillIcons[group.icon];

            return (
              <details className="skill-card skill-details" key={group.title}>
                <summary>
                  <div className="skill-card-heading">
                    <span className="skill-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <span className="skill-summary-meta">
                    <span>{group.skills.length} skills</span>
                    <ChevronDown size={17} aria-hidden="true" />
                  </span>
                </summary>
                <ul className="skill-items">
                  {group.skills.map((skill) => (
                    <li className="skill-item" key={skill.name}>
                      <strong>{skill.name}</strong>
                      <span
                        className={`proficiency-badge proficiency-${skill.proficiency.toLowerCase()}`}
                      >
                        {skill.proficiency}
                      </span>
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
              </details>
            );
          })}
        </div>

        <div className="transferable-strengths">
          <h3>Transferable Strengths</h3>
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
          <p className="committed-action">
            <strong>First committed action</strong>
            “Complete an AWS VPC networking and security lab after my major
            academic commitments, then document the architecture and
            configurations.”
          </p>

          <div className="competency-grid">
            {competencyGoals.map((goal) => (
              <article className="competency-card" key={goal.title}>
                {goal.title === "Cloud Infrastructure Architecture" ? (
                  <span className="status-label status-label-priority">Highest priority</span>
                ) : (
                  <span className="status-label">Future goal</span>
                )}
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
      </div>
    </section>
  );
}

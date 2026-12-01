import { developmentStages } from "@/content/development-plan";

export function DevelopmentPlanSection() {
  return (
    <section
      className="section-shell development-section"
      id="development-plan"
      aria-labelledby="development-plan-title"
    >
      <div className="section-heading">
        <p className="eyebrow">06 / Assignment section</p>
        <h2 id="development-plan-title">My Personal Career Development Plan</h2>
        <p>
          A staged plan for developing seven identified competency gaps, paced
          around academic deadlines. Timings are relative, not calendar
          commitments.
        </p>
      </div>

      <div className="development-timeline">
        {developmentStages.map((stage) => (
          <article className="development-stage" key={stage.number}>
            <span className="development-stage-marker" aria-hidden="true">
              {stage.number}
            </span>
            <div className="development-stage-card">
              <header className="development-stage-heading">
                <div>
                  <p className="eyebrow">Stage {stage.number}</p>
                  <h3>{stage.title}</h3>
                </div>
                <span className="development-timeframe">{stage.timeframe}</span>
              </header>
              <p className="development-stage-focus">{stage.focus}</p>
              <div className="development-goal-grid">
                {stage.goals.map((goal) => (
                  <article className="development-goal" key={goal.skill}>
                    <div className="development-goal-heading">
                      <h4>{goal.skill}</h4>
                      {goal.priority && (
                        <span className="development-priority-label">
                          Primary gap
                        </span>
                      )}
                    </div>
                    <dl className="development-goal-details">
                      <div>
                        <dt>Activity</dt>
                        <dd>{goal.activity}</dd>
                      </div>
                      <div>
                        <dt>Evidence</dt>
                        <dd>{goal.evidence}</dd>
                      </div>
                      <div>
                        <dt>Timeline</dt>
                        <dd>{goal.timeline}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

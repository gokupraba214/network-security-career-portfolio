import {
  reflectionAnswers,
  reflectionHighlights,
} from "@/content/reflection";

export function ReflectionSection() {
  return (
    <section
      className="reflection-section"
      id="reflection"
      aria-labelledby="reflection-title"
    >
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">07 / Personal reflection</p>
          <h2 id="reflection-title">Personal Reflection</h2>
          <p>
            A first-person reflection grounded in my work, current learning and
            career direction, with Cloud Infrastructure Architecture as my
            confirmed priority.
          </p>
        </div>

        <div className="reflection-layout">
          <div className="reflection-answers">
            {reflectionAnswers.map((answer) => (
              <article className="reflection-answer" key={answer.number}>
                <span className="reflection-answer-number" aria-hidden="true">
                  {answer.number}
                </span>
                <div>
                  <h3>{answer.question}</h3>
                  <p>{answer.response}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className="reflection-aside" aria-label="Career direction summary">
            <div className="reflection-highlight">
              <p className="eyebrow">Career direction</p>
              {reflectionHighlights.slice(0, 2).map((highlight) => (
                <div className="reflection-highlight-item" key={highlight.label}>
                  <span>{highlight.label}</span>
                  <strong>{highlight.value}</strong>
                </div>
              ))}
            </div>
            <div className="reflection-highlight reflection-highlight-priority">
              <p className="eyebrow">Confirmed competency gap</p>
              <p>
                <strong>Cloud Infrastructure Architecture</strong>
              </p>
              <p>
                My first committed action is documented in reflection question
                05.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

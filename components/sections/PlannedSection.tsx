type PlannedSectionProps = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export function PlannedSection({
  id,
  number,
  title,
  description,
}: PlannedSectionProps) {
  return (
    <section
      className="section-shell planned-section"
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="planned-card">
        <div>
          <p className="eyebrow">{number} / Assignment section</p>
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{description}</p>
        </div>
        <span className="status-label">Planned · later phase</span>
      </div>
    </section>
  );
}

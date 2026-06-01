import { qualificationStages } from "@/lib/data";

export function QualificationTimeline() {
  return (
    <section className="timeline-block">
      <div className="section-head compact-head">
        <p className="eyebrow">Selection timeline</p>
        <h2>From open marathon to the final top three.</h2>
      </div>

      <div className="timeline-track">
        {qualificationStages.map((stage) => (
          <article className="timeline-card" key={stage.step}>
            <span>{stage.step}</span>
            <strong>{stage.count}</strong>
            <h3>{stage.title}</h3>
            <p>{stage.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

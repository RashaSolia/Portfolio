import { experience, study } from "../data";

function Entry({ when, title, org, points }) {
  return (
    <div className="tl-item">
      <div className="tl-when">{when || <span className="dash">&mdash;</span>}</div>
      <div className="tl-main">
        <h3>{title}</h3>
        {org ? <p className="org">{org}</p> : null}
        <ul>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Timeline() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Experience and study</p>
          <h2 className="h2">
            Teaching, and the <span className="serif">training</span> behind it.
          </h2>
          <p className="lede">
            Three teaching roles, one intensive camp, one diploma and a degree.
          </p>
        </div>

        <div className="timeline-block" data-reveal>
          <p className="timeline-label">Experience</p>
          {experience.map((entry) => (
            <Entry
              key={entry.role}
              when={entry.when}
              title={entry.role}
              org={entry.org}
              points={entry.points}
            />
          ))}
        </div>

        <div className="timeline-block" data-reveal style={{ "--d": 1 }}>
          <p className="timeline-label">Education and training</p>
          {study.map((entry) => (
            <Entry
              key={entry.course}
              when={entry.when}
              title={entry.course}
              org={entry.org}
              points={entry.points}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

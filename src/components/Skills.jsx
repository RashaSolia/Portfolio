import { skills } from "../data";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="h2">
            What I reach for, and <span className="serif">what for</span>.
          </h2>
          <p className="lede">
            Grouped by the job each one does, rather than one long list.
          </p>
        </div>

        <div className="skill-groups">
          {skills.map((group, index) => (
            <div
              className="skill-group"
              key={group.group}
              data-reveal
              style={{ "--d": index }}
            >
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

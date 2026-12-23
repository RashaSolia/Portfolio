import { featured, more } from "../data";
import ProjectMedia from "./ProjectMedia";
import { IconArrowUpRight, IconCode } from "./icons";

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Selected work</p>
          <h2 className="h2">
            Four projects. Two in <span className="serif">Angular</span>, one
            React build with a team, one in plain JavaScript.
          </h2>
          <p className="lede">
            The four I would show first, with the part I built and the stack
            each one runs on. Three of them have a case study.
          </p>
        </div>

        <div className="work-grid">
          {featured.map((project, index) => (
            <article
              className="card-shell"
              key={project.id}
              data-project={project.id}
              data-reveal
              style={{ "--d": index % 2 }}
            >
              <div className="card tilt">
              {project.caseStudy ? (
                <a
                  className="card-media"
                  href={project.caseStudy}
                  aria-label={`${project.name}: read the case study`}
                >
                  <ProjectMedia project={project} />
                </a>
              ) : (
                <div className="card-media">
                  <ProjectMedia project={project} />
                </div>
              )}

              <div className="card-body">
                <div className="card-top">
                  <h3>
                    {project.caseStudy ? (
                      <a href={project.caseStudy}>{project.name}</a>
                    ) : (
                      project.name
                    )}
                  </h3>
                  <span className="meta">{project.meta}</span>
                </div>
                <p>{project.summary}</p>
                <div className="chips">
                  {project.stack.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <div className="card-links">
                  {project.caseStudy ? (
                    <a className="link-pair link-pair--case" href={project.caseStudy}>
                      Case study
                      <IconArrowUpRight />
                    </a>
                  ) : null}
                  {project.live ? (
                    <a
                      className="link-pair link-pair--live"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live
                      <IconArrowUpRight />
                    </a>
                  ) : null}
                  <a
                    className="link-pair"
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Code
                    <IconCode />
                  </a>
                </div>
              </div>
              </div>
            </article>
          ))}
        </div>

        <div className="more-list" data-reveal>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
            Also built
          </p>
          <ul>
            {more.map((project) => (
              <li key={project.name}>
                <a
                  className="more-item"
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    <span className="name">{project.name}</span>
                    <span className="note">{project.note}</span>
                  </span>
                  <span className="stack">{project.stack}</span>
                  <span className="go">
                    Code <IconArrowUpRight />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

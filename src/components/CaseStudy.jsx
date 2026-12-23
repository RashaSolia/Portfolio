import Header from "./Header";
import Footer from "./Footer";
import Contact from "./Contact";
import ProjectMedia from "./ProjectMedia";
import { caseStudies } from "../cases";
import { usePointer, useReveal } from "../lib/motion";
import { IconArrowLeft, IconArrowRight, IconArrowUpRight, IconCode } from "./icons";

export default function CaseStudy({ study }) {
  useReveal();
  usePointer();

  const next = caseStudies[study.next];
  const media = {
    ...study,
    preview: { poster: study.media.poster },
    alt: study.media.alt,
  };

  return (
    <>
      <a className="skip" href="#problem">
        Skip to the case study
      </a>
      <Header variant="case" />

      <main>
        <article className="case" data-project={study.id}>
          <header className="wrap case-hero">
            <a className="back" href="/#work">
              <IconArrowLeft />
              All work
            </a>
            <p className="eyebrow">{study.kicker}</p>
            <h1 className="case-title">{study.name}</h1>
            <p className="case-lede">{study.lede}</p>

            <ul className="case-facts">
              <li>
                <span>Role</span>
                <strong>{study.role}</strong>
              </li>
              <li>
                <span>Year</span>
                <strong>{study.year}</strong>
              </li>
              <li>
                <span>Links</span>
                <strong className="case-fact-links">
                  {study.live ? (
                    <a href={study.live} target="_blank" rel="noopener noreferrer">
                      Live <IconArrowUpRight />
                    </a>
                  ) : null}
                  <a href={study.code} target="_blank" rel="noopener noreferrer">
                    Code <IconCode />
                  </a>
                </strong>
              </li>
            </ul>
          </header>

          <div className="wrap case-media tilt">
            <ProjectMedia project={media} eager />
          </div>

          <section className="case-band" aria-label="At a glance">
            <div className="wrap case-band-inner">
              <p className="case-band-summary" data-reveal>
                {study.summary}
              </p>
              <ul className="case-band-stack" data-reveal>
                {study.stackGroups
                  .flatMap((group) => group.items)
                  .map((item) => (
                    <li key={item}>{item}</li>
                  ))}
              </ul>
            </div>
          </section>

          <div className="wrap case-body">
            <aside className="case-rail" aria-label="At a glance">
              <div className="rail-block">
                <p className="rail-label">Role</p>
                <p className="rail-value">{study.role}</p>
              </div>
              {study.stackGroups.map((group) => (
                <div className="rail-block" key={group.group}>
                  <p className="rail-label">{group.group}</p>
                  <ul className="rail-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="rail-block">
                <p className="rail-label">Links</p>
                <ul className="rail-list">
                  {study.live ? (
                    <li>
                      <a href={study.live} target="_blank" rel="noopener noreferrer">
                        Live site
                      </a>
                    </li>
                  ) : null}
                  <li>
                    <a href={study.code} target="_blank" rel="noopener noreferrer">
                      Source code
                    </a>
                  </li>
                  <li>
                    <a href="/#contact">Get in touch</a>
                  </li>
                </ul>
              </div>
            </aside>

            <div className="case-prose">
              <section id="problem" data-reveal>
                <p className="eyebrow">The problem</p>
                {study.problem.map((paragraph) => (
                  <p className="case-p" key={paragraph.slice(0, 24)}>
                    {paragraph}
                  </p>
                ))}
              </section>

              {study.pull ? (
                <figure className="case-pull" data-reveal>
                  <blockquote>{study.pull}</blockquote>
                </figure>
              ) : null}

              <section data-reveal>
                <p className="eyebrow">What I built</p>
                <ol className="build-list">
                  {study.built.map((item, index) => (
                    <li key={item.title}>
                      <span className="num" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section data-reveal>
                <p className="eyebrow">Decisions, and why</p>
                <div className="decisions">
                  {study.decisions.map((item) => (
                    <div className="decision" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section data-reveal>
                <p className="eyebrow">Screens</p>
                <div className="gallery">
                  {study.gallery.map((shot) => (
                    <figure key={shot.src}>
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                        width="1800"
                        height="1125"
                      />
                      <figcaption>{shot.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>

              {study.note ? (
                <p className="case-note" data-reveal>
                  {study.note}
                </p>
              ) : null}
            </div>
          </div>

          <nav className="wrap case-next" aria-label="Next case study">
            <a href={`/work/${next.id}/`}>
              <span className="case-next-label">Next case study</span>
              <span className="case-next-name">{next.name}</span>
              <IconArrowRight />
            </a>
          </nav>
        </article>

        <Contact />
      </main>

      <Footer />
    </>
  );
}

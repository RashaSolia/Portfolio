import { stack } from "../data";
import {
  IconGitHub,
  IconLinkedIn,
  IconX,
  IconInstagram,
  IconArrowDown,
} from "./icons";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Frontend developer</p>

          <h1 className="display">
            Rasha Solia<span className="dot">.</span>
          </h1>

          <p className="lede">
            I build responsive web apps in <span className="serif">Angular</span>{" "}
            and React, and I teach frontend to people meeting it for the first
            time. Most of what I enjoy is the fiddly part: forms that validate
            properly, tables people read every day, loading and error states
            that hold up.
          </p>

          <div className="hero-actions">
            <a
              className="btn btn--solid"
              href="/Rasha-Solia-CV.pdf"
              download="Rasha Solia - CV.pdf"
            >
              Download CV
            </a>
            <a className="btn btn--accent" href="mailto:rashasolia@gmail.com">
              rashasolia@gmail.com
            </a>
            <div className="socials">
              <a
                href="https://github.com/RashaSolia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <IconGitHub />
              </a>
              <a
                href="https://www.linkedin.com/in/rashasolia1112/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <IconLinkedIn />
              </a>
              <a
                href="https://x.com/rashasolia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <IconX />
              </a>
              <a
                href="https://www.instagram.com/rashasolia/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <IconInstagram />
              </a>
            </div>
          </div>

          <a className="hero-cue" href="#work">
            <span>Selected work</span>
            <IconArrowDown />
          </a>
        </div>

        <aside className="spec" aria-label="At a glance">
          <dl>
            <div className="row">
              <dt>Currently</dt>
              <dd className="status">Junior frontend developer</dd>
            </div>
            <div className="row">
              <dt>Based in</dt>
              <dd>6th of October City, Egypt</dd>
            </div>
            <div className="row">
              <dt>Open to</dt>
              <dd>Junior frontend roles, Cairo or remote</dd>
            </div>
            <div className="row">
              <dt>Also</dt>
              <dd>Teaching frontend, Python and robotics</dd>
            </div>
          </dl>
          <p className="spec-foot">
            <span className="mono">BSc Computer Science, 2024</span>
          </p>
        </aside>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <ul>
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ul>
            {stack.map((item) => (
              <li key={`${item}-b`}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

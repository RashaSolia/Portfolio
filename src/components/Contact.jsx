import { IconGitHub, IconLinkedIn, IconX, IconInstagram } from "./icons";

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-inner">
        <div data-reveal>
          <p className="eyebrow" style={{ marginBottom: "1rem" }}>
            Contact
          </p>
          <h2>
            Have a role, or a project that needs a{" "}
            <span className="serif">frontend</span>?
          </h2>
          <a className="mail" href="mailto:rashasolia@gmail.com">
            rashasolia@gmail.com
          </a>
        </div>

        <div className="contact-side" data-reveal style={{ "--d": 1 }}>
          <p className="note">
            Email is the quickest way to reach me. I read everything and reply
            within a day.
          </p>
          <a
            className="btn"
            href="/Rasha-Solia-CV.pdf"
            download="Rasha Solia - CV.pdf"
          >
            Download CV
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
      </div>
    </section>
  );
}

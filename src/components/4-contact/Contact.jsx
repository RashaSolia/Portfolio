import "./contact.css";
import Lottie from "lottie-react";
import animationEmail from "../../animation/animationEmail.json";

function Contact() {
  return (
    <section className="contact-us" id="contact">
      <h1 className="title">
        <span className="icon-envelope"></span> Contact Me
      </h1>
      <p className="subtitle">
        The contact form is being updated. For now, the quickest way to reach me
        is by email at{" "}
        <a className="email-link" href="mailto:rashasolia@gmail.com">
          rashasolia@gmail.com
        </a>
        , or on{" "}
        <a
          href="https://www.linkedin.com/in/rashasolia1112/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>{" "}
        or{" "}
        <a
          href="https://github.com/RashaSolia"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        .
      </p>
      <div className="flex" style={{ justifyContent: "space-between" }}>
        <div className="animation email">
          <Lottie style={{ height: "300px" }} animationData={animationEmail} />
        </div>
      </div>
    </section>
  );
}

export default Contact;

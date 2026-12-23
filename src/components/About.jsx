export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className="about-grid">
          <div data-reveal>
            <p className="eyebrow" style={{ marginBottom: "1.25rem" }}>
              About
            </p>
            <h2 className="h2">
              I build the parts of a product people actually{" "}
              <span className="serif">touch</span>.
            </h2>
          </div>

          <div>
            <div className="about-copy" data-reveal style={{ "--d": 1 }}>
              <p>
                I came to frontend from engineering. I finished a Computer
                Science degree at Helwan University in 2024, did Route Academy's
                frontend diploma, then ITI's six-month intensive camp in
                frontend and cross-platform mobile development. Most of what I
                know came from building things rather than from lectures.
              </p>
              <p>
                Since then I have built Marketly with a team, an Angular
                storefront on my own, and Musafer as my graduation project. I
                also teach: frontend fundamentals and Python at E-Youth,
                robotics to children, and frontend sessions for students at
                Helwan.
              </p>
              <p>
                Teaching is how I learned to read code I did not write, and it
                shows up in how I build: clear structure, states that are
                handled, and no surprises for whoever picks it up next.
              </p>
            </div>

            <dl className="about-aside" data-reveal style={{ "--d": 2 }}>
              <div className="fact">
                <dt>Languages</dt>
                <dd>Arabic (native), English (good)</dd>
              </div>
              <div className="fact">
                <dt>Degree</dt>
                <dd>BSc Computer Science, Software Engineering, 2024</dd>
              </div>
              <div className="fact">
                <dt>Looking for</dt>
                <dd>Junior frontend role, Cairo or remote</dd>
              </div>
              <div className="fact">
                <dt>Teaching</dt>
                <dd>Frontend, Python, robotics</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

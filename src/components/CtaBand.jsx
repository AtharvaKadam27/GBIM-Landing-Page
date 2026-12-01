import { IconDiagonalArrow } from "./ui";

const UNDERSTAND_POINTS = [
  "What is being done?",
  "Why it is being done?",
  "How performance is improving?",
  "What the next growth opportunities are?",
];

function CircleCheckIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      className="partner-check-icon"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="7.5" fill="#ffffff" />
      <path
        d="M4.8 8.2 7 10.4 11.4 5.8"
        stroke="#160708"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CtaBand() {
  return (
    <section className="partner-cta-section">
      <div className="container">
        <div className="partner-cta-stage reveal">
          <div className="partner-cta-card">
            <div className="partner-cta-bg" aria-hidden="true" />
            <div className="partner-cta-window" aria-hidden="true" />

            <div className="partner-cta-left">
              <h2>
                <span className="partner-tag-white">A Collaborative</span>{" "}
                <span className="partner-head-text">SEO</span>
                <br />
                <span className="partner-tag-red">Partnership,</span>{" "}
                <span className="partner-head-text">Not Just A Service.</span>
              </h2>

              <p className="partner-lead-copy">
                With transparent reporting, structured execution, and a dedicated
                team approach, GBIM ensures that businesses always understand:
              </p>

              <ul className="partner-points-grid">
                {UNDERSTAND_POINTS.map((item) => (
                  <li key={item}>
                    <CircleCheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="partner-sub-copy">
                Because successful SEO is not just about rankings. It is about
                building the right strategy, executing consistently, measuring
                what matters, and having a partner who understands your business
                goals.
              </p>

              <div className="partner-btn-wrap">
                <a className="btn btn-light" href="#contact">
                  <span>Grow With GBIM</span>
                  <span className="btn-circle" aria-hidden="true">
                    <IconDiagonalArrow size={17} />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="partner-cta-visual">
            <img
              src="/images/cta-handshake.png"
              alt="Smiling business executive shaking hands in a collaborative partnership"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

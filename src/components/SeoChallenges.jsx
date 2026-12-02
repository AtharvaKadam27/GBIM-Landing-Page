import { useState } from "react";
import { PillButton } from "./ui";
import { CHALLENGES } from "../data/content";

function IconWarning() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5 1.8 20.5h20.4L12 2.5Zm0 6.8c.6 0 1 .4 1 1v4.4a1 1 0 1 1-2 0v-4.4c0-.6.4-1 1-1Zm0 9.6a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
    </svg>
  );
}

function IconBulb() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-4.4 12.4c.7.6 1.2 1.4 1.3 2.3h6.2c.1-.9.6-1.7 1.3-2.3A7 7 0 0 0 12 2Zm-2.6 16.5h5.2a1 1 0 0 1 0 2H9.4a1 1 0 0 1 0-2Zm1.1 3h3a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2Z" />
    </svg>
  );
}

function IconSearchCircle() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.9" />
      <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

function IconRouteFlag() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="6.5" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M6.5 9.5v2.2c0 1.4 1.1 2.5 2.5 2.5h5.2c1.4 0 2.5 1.1 2.5 2.5V19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="m14.5 17 2.2 2.2 2.2-2.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 11V4.8l5 2-5 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneDashboard() {
  return (
    <div className="phone-stage">
      <div className="phone-float-badge phone-badge-search" aria-hidden="true">
        <IconSearchCircle />
      </div>
      <div className="phone-float-badge phone-badge-route" aria-hidden="true">
        <IconRouteFlag />
      </div>

      <div className="phone">
        <div className="phone-notch" aria-hidden="true">
          <span className="notch-cam" />
        </div>

        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          <span className="status-dots">••• 5G ▮</span>
        </div>

        <img
          src="/images/seo-insights-phone.png"
          alt="SEO Insights — Organic traffic dashboard"
          className="phone-screen-img"
          width="484"
          height="862"
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default function SeoChallenges() {
  const [active, setActive] = useState(1); // 02 selected by default as in reference
  const current = CHALLENGES[active];

  return (
    <section className="challenges-section" id="challenges">
      <div className="container">
        <div className="challenges-head">
          <h2>
            SEO <span className="challenges-badge">Challenges</span>
            <br />
            We Help Businesses
            <br />
            Overcome
          </h2>

          <div className="challenges-head-right">
            <p>
              We identify what&apos;s holding back your SEO growth and build the right
              strategy to overcome it.
            </p>
            <PillButton href="#contact">Turn Challenges Into Growth</PillButton>
          </div>
        </div>

        <div className="challenge-grid">
          <div className="challenge-rows" role="tablist" aria-label="SEO challenges">
            {CHALLENGES.map((c, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={active === i}
                className={`challenge-row${active === i ? " active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="num">{String(i + 1).padStart(2, "0")}.</span>
                <span className="challenge-row-label">
                  {c.parts.map((part, pIdx) =>
                    part.bold ? <strong key={pIdx}>{part.text}</strong> : <span key={pIdx}>{part.text}</span>
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className="challenge-phone-col">
            <PhoneDashboard />
          </div>

          <div className="challenge-copy">
            <div className="challenge-kicker">
              <IconWarning />
              <span>THE CHALLENGE:</span>
            </div>
            <p className="challenge-desc">{current.challengeCopy}</p>

            <div className="challenge-kicker approach-kicker">
              <IconBulb />
              <span>OUR APPROACH:</span>
            </div>
            <p className="approach-intro">{current.approachIntro}</p>
            <ul className="approach-list">
              {current.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="approach-closing">{current.closingCopy}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

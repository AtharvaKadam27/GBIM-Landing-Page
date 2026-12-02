import { IconDiagonalArrow, PillButton } from "./ui";
import { CASE_STUDIES } from "../data/content";

function CaseLogoMetropolis() {
  return (
    <svg width="176" height="30" viewBox="0 0 216 36" fill="none" aria-label="METROPOLIS">
      <text
        x="0"
        y="27"
        fill="#28A75B"
        fontFamily="Poppins, sans-serif"
        fontWeight="600"
        fontSize="27"
        letterSpacing="0.5"
      >
        METROP
      </text>
      <defs>
        <radialGradient id="metro-orb" cx="42%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#A7F3A0" />
          <stop offset="45%" stopColor="#28A75B" />
          <stop offset="100%" stopColor="#146C38" />
        </radialGradient>
      </defs>
      <circle cx="141.5" cy="17.5" r="10.2" stroke="#28A75B" strokeWidth="3.2" />
      <circle cx="141.5" cy="17.5" r="7.2" fill="#CEE558" />
      <circle cx="141.5" cy="17.5" r="4.6" fill="url(#metro-orb)" />
      <circle cx="140" cy="16" r="1.2" fill="#fff" opacity="0.7" />
      <text
        x="156"
        y="27"
        fill="#28A75B"
        fontFamily="Poppins, sans-serif"
        fontWeight="600"
        fontSize="27"
        letterSpacing="0.5"
      >
        LIS
      </text>
    </svg>
  );
}

function CaseLogoFurny() {
  return (
    <svg width="142" height="32" viewBox="0 0 172 38" fill="none" aria-label="FURNY">
      <path
        d="M6 17c0-2.8 2.2-5 5-5h16c2.8 0 5 2.2 5 5v6H6v-6Zm-3 3.5A2.5 2.5 0 0 1 5.5 18H7v8H3v-5.5Zm28 0A2.5 2.5 0 0 1 33.5 18H35v8h-4v-5.5ZM8 26h22v2.5H8V26Z"
        fill="#0CC4D4"
      />
      <text
        x="44"
        y="27"
        fill="#0CC4D4"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="26"
        letterSpacing="1.6"
      >
        FURNY
      </text>
    </svg>
  );
}

function CaseLogoKitaboo() {
  return (
    <svg width="166" height="36" viewBox="0 0 198 42" fill="none" aria-label="KITABOO">
      <path
        d="M4 9c5-2.5 10-2.5 14 0v18c-4-2-9-2-14 0V9Zm14 0c4-2.5 9-2.5 14 0v18c-5-2-10-2-14 0V9Z"
        stroke="#6B7AFF"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <text
        x="42"
        y="24"
        fill="#FFFFFF"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="23"
        letterSpacing="1.2"
      >
        KITABOO
      </text>
      <text
        x="42"
        y="36"
        fill="rgba(255,255,255,0.68)"
        fontFamily="Poppins, sans-serif"
        fontWeight="400"
        fontSize="8.5"
        letterSpacing="0.4"
      >
        The Digital Textbook Platform
      </text>
    </svg>
  );
}

const HOVER_LOGOS = {
  METROPOLIS: CaseLogoMetropolis,
  FURNY: CaseLogoFurny,
  KITABOO: CaseLogoKitaboo,
};

export default function CaseStudies() {
  return (
    <section className="dark-band" id="work">
      <div className="container">
        <div className="cases-head">
          <div className="cases-head-left">
            <div className="cases-eyebrow">
              <span className="cases-dot" aria-hidden="true" />
              SELECTED WORK
            </div>
            <h2>
              Our Strategies That
              <br />
              Turn <span className="cases-roi-badge">SEO Into ROI</span>
            </h2>
          </div>

          <div className="cases-head-right">
            <p>
              Since 2005, we&apos;ve helped businesses grow through tailored SEO strategies
              that drive visibility, qualified traffic, and measurable results across
              traditional and AI-powered search.
            </p>
            <PillButton variant="btn-light" href="#stories">
              View all case studies
            </PillButton>
          </div>
        </div>

        <div className="case-grid">
          {CASE_STUDIES.map((c) => {
            const HoverLogo = HOVER_LOGOS[c.brand];
            return (
              <article className="case-card" key={c.brand}>
                <div className="case-default-layer">
                  <div className="case-media">
                    <img src={c.img} alt={c.alt} loading="lazy" />
                    {c.type && <span className="case-type-badge">{c.type}</span>}
                    <div className={`case-brand-pill ${c.pillCls}`}>
                      <img src={c.logoImg} alt={c.brand} className="case-brand-logo" loading="lazy" />
                    </div>
                  </div>

                  <div className="case-body">
                    <p className="case-tag">Branding &amp; SEO Growth</p>
                    <div className="case-hero-stat">{c.heroStat}</div>
                    <div className="case-hero-label">{c.heroLabel}</div>

                    <div className="case-stats">
                      {c.stats.map((s) => (
                        <div key={s.label}>
                          <strong>{s.value}</strong>
                          <span>{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="case-hover-layer">
                  <div className="case-hover-top">
                    <div className="case-hover-logo">
                      {HoverLogo ? <HoverLogo /> : <span>{c.brand}</span>}
                    </div>
                    <a
                      className="case-hover-arrow"
                      href="#stories"
                      aria-label={`View ${c.brand} case study`}
                    >
                      <IconDiagonalArrow size={24} />
                    </a>
                  </div>

                  <div className="case-hover-bottom">
                    <div className="case-hover-stat">{c.heroStat}</div>
                    <div className="case-hover-label">{c.heroLabel}</div>
                    <div className="case-hover-divider" aria-hidden="true" />
                    <div className="case-stats case-hover-metrics">
                      {c.stats.map((s) => (
                        <div key={s.label}>
                          <strong>{s.value}</strong>
                          <span>{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

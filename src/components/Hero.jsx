import {
  IconDiagonalArrow,
  IconSparkleCluster,
  IconTrendUp,
  IconTrophy,
  SaFamilyLogo,
} from "./ui";
import { ABOUT_STATS, IMG } from "../data/content";

function BeyondWord() {
  return (
    <span className="hero-beyond-wrap">
      <span className="sr-only">Beyond</span>
      <svg
        className="hero-beyond-svg"
        viewBox="0 0 198 78"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="beyond-brush" x="-4%" y="-4%" width="108%" height="108%">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <g
          filter="url(#beyond-brush)"
          stroke="#B32F2A"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* B */}
          <path d="M35 12 L21 57" strokeWidth="6.4" />
          <path
            d="M11 22 C16 12, 34 9, 55 11 C64 12, 65 25, 48 31 C36 35, 29 34, 29 34 C48 32, 59 38, 53 49 C47 59, 25 60, 10 55"
            strokeWidth="5.8"
          />
          {/* e */}
          <path
            d="M60 44 C69 44, 78 39, 77 32 C76 26, 65 27, 61 36 C56 46, 62 55, 73 53 C79 52, 83 47, 86 43"
            strokeWidth="5.4"
          />
          {/* y */}
          <path
            d="M89 32 C86 40, 86 49, 92 50 C98 51, 105 42, 109 32 L98 60 C94 69, 86 73, 79 70 C74 68, 74 62, 79 59"
            strokeWidth="5.4"
          />
          {/* o */}
          <path
            d="M124 31 C116 31, 111 38, 112 46 C113 53, 121 55, 127 49 C133 43, 132 33, 124 31 Z"
            strokeWidth="5.3"
          />
          {/* n */}
          <path
            d="M137 32 L133 52 M135 41 C141 32, 149 30, 151 37 C152 43, 149 51, 153 52 C156 53, 159 49, 162 45"
            strokeWidth="5.3"
          />
          {/* d */}
          <path
            d="M177 34 C169 31, 161 37, 160 45 C159 52, 165 55, 172 50 M188 12 L173 51 C172 54, 175 56, 180 51"
            strokeWidth="5.4"
          />
        </g>
      </svg>
    </span>
  );
}

function ClientLogoTata() {
  return (
    <svg width="48" height="35" viewBox="0 0 112 72" fill="none" aria-label="TATA">
      <ellipse cx="56" cy="24" rx="35" ry="20" fill="#2262AD" />
      <path
        d="M23.5 19.5C30 16.2 42 15.6 50.5 16.5C52.6 16.7 53.5 18 53.5 20.5V43.2C51.3 43 49.2 42.6 47.4 42.1V22.5C47.4 21 46.6 20.4 44.5 20.3C36.8 20.1 28.5 21.8 21.2 24.5C21.5 22.6 22.3 20.8 23.5 19.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M88.5 19.5C82 16.2 70 15.6 61.5 16.5C59.4 16.7 58.5 18 58.5 20.5V43.2C60.7 43 62.8 42.6 64.6 42.1V22.5C64.6 21 65.4 20.4 67.5 20.3C75.2 20.1 83.5 21.8 90.8 24.5C90.5 22.6 89.7 20.8 88.5 19.5Z"
        fill="#FFFFFF"
      />
      <g fill="#2262AD">
        <path d="M17 51h21v4.6H29.9V67h-4.8V55.6H17V51Z" />
        <path d="M36.5 67 45 51h5.2l8.5 16h-5.3l-5.8-11.2L41.8 67h-5.3Z" />
        <path d="M56 51h21v4.6h-8.1V67h-4.8V55.6H56V51Z" />
        <path d="M75.5 67 84 51h5.2l8.5 16h-5.3l-5.8-11.2L80.8 67h-5.3Z" />
      </g>
    </svg>
  );
}

function ClientLogoReliance() {
  return (
    <svg width="78" height="32" viewBox="0 0 212 70" fill="none" aria-label="Reliance Animation Academy">
      <rect x="6" y="4" width="200" height="40" fill="#0B4EA2" stroke="#08387A" strokeWidth="1.2" />
      <g fill="#FFFFFF">
        <path d="M22 33V15h11.5c3.8 0 6.2 2 6.2 5.2 0 2.7-1.6 4.4-4.2 5l4.8 7.8h-4.1l-4.4-7.3h-6.3V33H22Zm3.5-10.2h7.6c2.1 0 3.2-1 3.2-2.6s-1.1-2.5-3.2-2.5h-7.6v5.1Z" />
        <path d="M51 33.3c-4.7 0-7.7-2.9-7.7-7s3-7.1 7.6-7.1c4.5 0 7.2 2.9 7.2 6.8v1.2H46.8c.4 2.2 1.9 3.4 4.3 3.4 1.6 0 3.1-.5 4.2-1.5l1.9 2.2c-1.5 1.4-3.7 2-6.2 2Zm-4.2-8.2h7.9c-.3-1.9-1.7-3.2-3.9-3.2-2.2 0-3.6 1.2-4 3.2Z" />
        <path d="M63 33V15h3.6v14.8h9.6V33H63Z" />
        <path d="M80 33V15h3.6v18H80Z" />
        <path d="M87.5 33 96 14.5h3.5L108 33h-3.8l-6.4-14.4L91.3 33h-3.8Z" />
        <path d="M111.5 33V15h3.4l9.6 12.2V15h3.5v18h-3.3l-9.7-12.3V33h-3.5Z" />
        <path d="M141.5 33.4c-5.4 0-9-3.7-9-9.4s3.6-9.4 9-9.4c3.4 0 6.1 1.4 7.7 3.9l-3 1.9c-1-1.6-2.7-2.5-4.7-2.5-3.4 0-5.4 2.4-5.4 6.1s2 6.1 5.4 6.1c2.1 0 3.8-.9 4.9-2.6l3 1.9c-1.7 2.5-4.4 4-7.9 4Z" />
        <path d="M160 33.3c-4.7 0-7.7-2.9-7.7-7s3-7.1 7.6-7.1c4.5 0 7.2 2.9 7.2 6.8v1.2h-11.3c.4 2.2 1.9 3.4 4.3 3.4 1.6 0 3.1-.5 4.2-1.5l1.9 2.2c-1.5 1.4-3.7 2-6.2 2Zm-4.2-8.2h7.9c-.3-1.9-1.7-3.2-3.9-3.2-2.2 0-3.6 1.2-4 3.2Z" />
      </g>
      <path d="M93.3 32.5 97.8 22.8l4.5 9.7h-9Z" fill="#EE2E24" />
      <text
        x="106"
        y="61"
        textAnchor="middle"
        fill="#D62828"
        fontFamily="Poppins, sans-serif"
        fontWeight="400"
        fontSize="14.5"
      >
        Animation Academy
      </text>
    </svg>
  );
}

function ClientLogoSbi() {
  return (
    <svg width="62" height="30" viewBox="0 0 78 38" fill="none" aria-label="SBI">
      <circle cx="15" cy="17" r="11" fill="#00B5EF" />
      <circle cx="15" cy="15.5" r="2.7" fill="#fff" />
      <rect x="13.8" y="17.5" width="2.4" height="10.5" fill="#fff" />
      <text
        x="30"
        y="23"
        fill="#22236E"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="17"
        letterSpacing="-0.3"
      >
        SBI
      </text>
      <text
        x="29"
        y="32"
        fill="#6B7280"
        fontFamily="Poppins, sans-serif"
        fontSize="4.6"
        fontWeight="500"
      >
        THE BANKER TO EVERY INDIAN
      </text>
    </svg>
  );
}

function ClientLogoSundaram() {
  return (
    <svg width="68" height="30" viewBox="0 0 88 38" fill="none" aria-label="Sundaram">
      <ellipse cx="44" cy="15.5" rx="34" ry="11.5" fill="#179B50" />
      <text
        x="44"
        y="19.8"
        textAnchor="middle"
        fill="#fff"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="12.5"
      >
        Sundaram
      </text>
      <text
        x="44"
        y="34"
        textAnchor="middle"
        fill="#D62828"
        fontFamily="Poppins, sans-serif"
        fontWeight="600"
        fontSize="5.4"
        letterSpacing="0.5"
      >
        BOOKS FOR SUCCESS
      </text>
    </svg>
  );
}

export default function Hero() {
  return (
    <>
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>
                For Businesses
                <br />
                Looking <BeyondWord />
                <br />
                Traditional SEO
              </h1>
              <p className="hero-sub">
                From Logo Design To Digital Experiences, We Help Brands Stand Out In A Crowded
                World. Our Design Studio Thrives Fresh Ideas, Clean Aesthetics.
              </p>
              <a className="btn-hero-cta" href="#challenges">
                <span>Meet Your SEO Partner</span>
                <span className="btn-hero-circle" aria-hidden="true">
                  <IconDiagonalArrow size={17} />
                </span>
              </a>
            </div>

            <div className="hero-visual">
              <div className="hero-portrait-card">
                <div className="hero-badge hero-badge-trend" aria-hidden="true">
                  <IconTrendUp size={21} />
                </div>

                <div className="hero-photo-frame">
                  <img
                    src={IMG.heroPortrait}
                    alt="Dr. Virat Patel, Founder of SA Family Dentist"
                    loading="eager"
                  />
                  <span className="hero-play-btn" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M8.5 5.5v13l10.5-6.5-10.5-6.5Z"
                        stroke="#fff"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                <div className="hero-badge hero-badge-trophy" aria-hidden="true">
                  <IconTrophy size={22} />
                </div>

                <div className="hero-card-footer">
                  <div>
                    <div className="hero-person-name">Dr. Virat Patel</div>
                    <div className="hero-person-role">
                      <span>FOUNDER</span>
                      <strong>SA Family</strong>
                    </div>
                  </div>
                  <SaFamilyLogo />
                </div>
              </div>

              <div className="hero-perf-card" aria-label="SEO performance, 3 month growth plus 45 percent">
                <div className="hero-badge hero-badge-sparkle" aria-hidden="true">
                  <IconSparkleCluster size={25} />
                </div>

                <div className="perf-head">
                  <div>
                    <span className="perf-eyebrow">SEO PERFORMANCE</span>
                    <h4 className="perf-title">SA Family Dentist&apos;s website</h4>
                  </div>
                  <span className="perf-pill">
                    <IconTrendUp size={12} /> Peak Growth
                  </span>
                </div>

                <div className="perf-chart-box" aria-hidden="true">
                  <div className="perf-y-axis">
                    <span>150</span>
                    <span>100</span>
                    <span>50</span>
                    <span>0</span>
                  </div>
                  <div className="perf-bars-area">
                    {[
                      { h: "52%", m: "Jan" },
                      { h: "74%", m: "Feb" },
                      { h: "94%", m: "Mar" },
                    ].map((b) => (
                      <div className="perf-bar-col" key={b.m}>
                        <div className="perf-bar-track">
                          <div className="perf-bar" style={{ height: b.h }} />
                        </div>
                        <span>{b.m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="perf-metrics">
                  <div className="perf-metric-box">
                    <span>3 Month Growth</span>
                    <strong className="perf-green">+45%</strong>
                  </div>
                  <div className="perf-metric-box">
                    <span>Peak Month</span>
                    <strong>March</strong>
                  </div>
                </div>

                <p className="perf-footnote">Based on real campaign performance</p>
              </div>

              <div className="hero-trust-pill" aria-label="400+ big brands trust us">
                <div className="trust-stat">
                  <div className="trust-top">
                    <strong>400+</strong>
                    <span>Big</span>
                  </div>
                  <p>
                    brands trust us
                    <br />
                    very much
                  </p>
                </div>
                <div className="trust-logos">
                  <ClientLogoTata />
                  <ClientLogoReliance />
                  <ClientLogoSbi />
                  <ClientLogoSundaram />
                  <span className="trust-more">
                    And many
                    <br />
                    more...
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom-glow" aria-hidden="true" />
        <svg
          className="hero-bottom-curve"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,4 Q720,96 1440,4 L1440,84 L0,84 Z" fill="#ffffff" />
        </svg>
      </section>

      <div className="hero-stats-wrap">
        <div className="container">
          <div className="hero-stats-band">
            {ABOUT_STATS.map((s) => {
              const num = s.value.replace(/\+$/, "");
              const hasPlus = s.value.endsWith("+");
              return (
                <div className="hero-stat-item" key={s.label}>
                  <div className="hero-stat-num">
                    {num}
                    {hasPlus && <span className="hero-stat-plus">+</span>}
                  </div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

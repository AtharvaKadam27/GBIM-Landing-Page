import { useState } from "react";
import { IconArrow, PillButton, SaFamilyLogo } from "./ui";
import { GOOGLE_REVIEWS, TESTIMONIALS } from "../data/content";

function GoogleReviewsBadge() {
  return (
    <svg width="58" height="26" viewBox="0 0 72 32" fill="none" aria-label="Google Reviews 5 stars">
      <text x="0" y="13" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="13.5" letterSpacing="-0.4">
        <tspan fill="#4285F4">G</tspan>
        <tspan fill="#EA4335">o</tspan>
        <tspan fill="#FBBC05">o</tspan>
        <tspan fill="#4285F4">g</tspan>
        <tspan fill="#34A853">l</tspan>
        <tspan fill="#EA4335">e</tspan>
      </text>
      <text x="1" y="23" fontFamily="Poppins, sans-serif" fontWeight="500" fontSize="6.5" fill="#6B7280">
        Reviews
      </text>
      {[30, 37, 44, 51, 58].map((cx) => (
        <path
          key={cx}
          d={`M${cx} 18.2l.8 1.7 1.9.3-1.4 1.3.3 1.9-1.6-.9-1.6.9.3-1.9-1.4-1.3 1.9-.3.8-1.7Z`}
          fill="#F59E0B"
        />
      ))}
    </svg>
  );
}

function ClientBrandMark({ type }) {
  if (type === "sa-family") return <SaFamilyLogo />;
  if (type === "tgh-dental") {
    return (
      <svg width="104" height="36" viewBox="0 0 120 40" fill="none" aria-label="TGH Dental">
        <rect x="2" y="6" width="28" height="28" rx="8" fill="#0EA5E9" opacity="0.14" />
        <text x="16" y="25" textAnchor="middle" fill="#0284C7" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="12">
          TGH
        </text>
        <text x="38" y="19" fill="#1E293B" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="11">
          TGH
        </text>
        <text x="38" y="31" fill="#64748B" fontFamily="Poppins, sans-serif" fontWeight="400" fontSize="9.5" letterSpacing="1">
          DENTAL
        </text>
      </svg>
    );
  }
  return (
    <svg width="90" height="36" viewBox="0 0 100 40" fill="none" aria-label="TGH">
      <rect x="2" y="6" width="30" height="28" rx="8" fill="#B32F2A" opacity="0.12" />
      <text x="17" y="25" textAnchor="middle" fill="#B32F2A" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="12">
        TGH
      </text>
      <text x="40" y="24" fill="#1E293B" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="11.5">
        GROUP
      </text>
    </svg>
  );
}

function ReviewGroup({ prefix }) {
  return (
    <div className="reviews-group" aria-hidden={prefix === "dup" || undefined}>
      {GOOGLE_REVIEWS.map((r) => (
        <article className="review-card" key={`${prefix}-${r.name}`}>
          <div className="review-head">
            <div className="review-author">
              <img src={r.img} alt={r.name} loading="lazy" />
              <div>
                <strong>{r.name}</strong>
                <span>{r.role}</span>
              </div>
            </div>
            <GoogleReviewsBadge />
          </div>
          <p className="review-quote">{r.quote}</p>
        </article>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const current = TESTIMONIALS[active];
  const prev = () => setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-head">
          <h2>
            Real experiences.
            <br />
            Real <span className="testimonials-impact-badge">Impact</span>
          </h2>
          <PillButton href="#contact">Talk To Expert</PillButton>
        </div>

        <div className="testimonials-grid">
          <div className="reviews-marquee" aria-label="Google client reviews">
            <div className="reviews-track">
              <ReviewGroup prefix="a" />
              <ReviewGroup prefix="dup" />
            </div>
          </div>

          <div className="video-carousel">
            <button
              type="button"
              className="carousel-arrow-btn carousel-arrow-prev"
              aria-label="Previous client video testimonial"
              onClick={prev}
            >
              <span className="flip-arrow" aria-hidden="true">
                <IconArrow size={17} />
              </span>
            </button>

            <article className="video-testi-card">
              <div className="video-testi-photo">
                <img
                  src={current.img}
                  alt={`${current.name}, ${current.roleLabel} ${current.company}`}
                  loading="lazy"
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

              <div className="video-testi-footer">
                <div>
                  <div className="hero-person-name">{current.name}</div>
                  <div className="hero-person-role">
                    <span>{current.roleLabel}</span>
                    <strong>{current.company}</strong>
                  </div>
                </div>
                <ClientBrandMark type={current.brandType} />
              </div>
            </article>

            <button
              type="button"
              className="carousel-arrow-btn carousel-arrow-next"
              aria-label="Next client video testimonial"
              onClick={next}
            >
              <IconArrow size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

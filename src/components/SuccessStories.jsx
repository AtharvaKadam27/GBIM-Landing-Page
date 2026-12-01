import { useRef } from "react";
import { IconArrow, IconDiagonalArrow, IconSparkleCluster } from "./ui";
import { STORIES } from "../data/content";

function BrandPillLogo({ type, brand }) {
  if (type === "gs-caltex") {
    return (
      <span className="story-brand-pill">
        <svg width="106" height="22" viewBox="0 0 120 26" fill="none" aria-label="GS Caltex">
          <circle cx="13" cy="13" r="10" fill="#00829B" />
          <path d="M5.5 11.5c4-3 11-3 15 0-3 4-11 4-15 0Z" fill="#7AC143" />
          <path d="M7 15.5c3.5 2.4 8.5 2.4 12 0" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
          <text x="28" y="18" fill="#0E4A6F" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="14">
            GS
          </text>
          <text x="51" y="18" fill="#374151" fontFamily="Poppins, sans-serif" fontWeight="400" fontSize="13">
            Caltex
          </text>
        </svg>
      </span>
    );
  }
  if (type === "sa-family") {
    return (
      <span className="story-brand-pill">
        <svg width="104" height="22" viewBox="0 0 120 26" fill="none" aria-label="SA Family Dentist">
          <circle cx="12" cy="13" r="9.5" stroke="#6B4C9A" strokeWidth="1.8" />
          <text x="12" y="16.8" textAnchor="middle" fill="#6B4C9A" fontFamily="Georgia, serif" fontWeight="700" fontSize="9.5">
            SA
          </text>
          <text x="26" y="17" fill="#374151" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="11.5">
            SA Family
          </text>
        </svg>
      </span>
    );
  }
  return (
    <span className="story-brand-pill">
      <svg width="100" height="22" viewBox="0 0 116 26" fill="none" aria-label={brand}>
        <rect x="2" y="4" width="22" height="18" rx="5" fill="#0284C7" />
        <text x="13" y="16.5" textAnchor="middle" fill="#fff" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="8">
          TGH
        </text>
        <text x="29" y="17" fill="#1E293B" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="11.5">
          {brand}
        </text>
      </svg>
    </span>
  );
}

function AiBadgeRow() {
  return (
    <div className="story-ai-icons" aria-hidden="true">
      <span className="story-ai-dot">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M12 2c1 5.6 3.4 8 10 10-6.6 2-9 4.4-10 10-1-5.6-3.4-8-10-10 6.6-2 9-4.4 10-10Z" fill="#2563EB" />
        </svg>
      </span>
      <span className="story-ai-dot">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="7" stroke="#111827" strokeWidth="1.7" strokeDasharray="3 2" />
          <circle cx="12" cy="12" r="2.8" stroke="#111827" strokeWidth="1.5" />
        </svg>
      </span>
      <span className="story-ai-dot">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M12 3v18M6 6l6 4.5L18 6M5 10h14v6H5v-6Z" stroke="#20808D" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  );
}

function StoryLaptop({ story }) {
  return (
    <div className="story-laptop" aria-hidden="true">
      <div className="laptop-screen">
        <div className="laptop-topbar">
          <span className="laptop-brand">{story.brand}</span>
          <span className="laptop-nav">Products · Solutions · About</span>
        </div>
        <div className="laptop-searchbar">
          <span>{story.query}</span>
          <span className="laptop-search-btn">⌕</span>
        </div>
        <div className="laptop-tabs">
          <span className="active">All</span>
          <span>Products</span>
          <span>Solutions</span>
          <span>Overview</span>
        </div>
        <div className="laptop-ai-box">
          <div className="laptop-ai-head">✦ AI Overview</div>
          <p>{story.aiSummary}</p>
          <span className="laptop-learn">Learn more →</span>
        </div>
        <div className="laptop-cards-row">
          {story.cards.map((card) => (
            <div className="laptop-mini-card" key={card.title}>
              <div className="laptop-mini-thumb" />
              <strong>{card.title}</strong>
              <span>{card.desc}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="laptop-base">
        <div className="laptop-keys" />
      </div>
    </div>
  );
}

export default function SuccessStories() {
  const rowRef = useRef(null);
  const scrollByCard = (dir) => {
    if (!rowRef.current) return;
    rowRef.current.scrollBy({ left: dir * 490, behavior: "smooth" });
  };

  return (
    <section className="stories" id="stories">
      <div className="container">
        <div className="stories-head">
          <h2>
            Real AI Search{" "}
            <span className="stories-search-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="10.5" cy="10.5" r="6" stroke="#fff" strokeWidth="2" />
                <path d="m15.2 15.2 4.3 4.3" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                <path d="M10.5 7.5c.3 1.7 1.1 2.5 2.8 2.8-1.7.3-2.5 1.1-2.8 2.8-.3-1.7-1.1-2.5-2.8-2.8 1.7-.3 2.5-1.1 2.8-2.8Z" fill="#fff" />
              </svg>
            </span>{" "}
            Optimisation
            <br />
            <span className="stories-success-badge">Success</span> Stories
          </h2>

          <div className="stories-head-right">
            <p>
              How We Helped Businesses Adapt To The New
              <br />
              Search Landscape
            </p>
            <div className="stories-nav-btns">
              <button
                type="button"
                className="carousel-arrow-btn carousel-arrow-prev"
                aria-label="Previous success story"
                onClick={() => scrollByCard(-1)}
              >
                <span className="flip-arrow" aria-hidden="true">
                  <IconArrow size={16} />
                </span>
              </button>
              <button
                type="button"
                className="carousel-arrow-btn carousel-arrow-next"
                aria-label="Next success story"
                onClick={() => scrollByCard(1)}
              >
                <IconArrow size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="stories-scroller" ref={rowRef}>
        {STORIES.map((s) => (
          <article className="story-ai-card" key={s.id}>
            <a href="#contact" className="story-corner-btn" aria-label={`View ${s.brand} case study`}>
              <span className="story-corner-sparkle" aria-hidden="true">
                <IconSparkleCluster size={28} />
              </span>
              <span className="story-corner-arrow" aria-hidden="true">
                <IconDiagonalArrow size={26} />
              </span>
            </a>

            <div className="story-top-tags">
              <span className="story-case-pill">{s.tag}</span>
              <BrandPillLogo type={s.brandType} brand={s.brand} />
            </div>

            <div className="story-heading">
              <h3>{s.title}</h3>
              <p>{s.subtitle}</p>
            </div>

            <div className="story-body-grid">
              <div className="story-metrics-col">
                {s.metrics.map((m) => (
                  <div className="story-metric-block" key={m.label}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                    <small>{m.sub}</small>
                  </div>
                ))}
                <AiBadgeRow />
              </div>

              <StoryLaptop story={s} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

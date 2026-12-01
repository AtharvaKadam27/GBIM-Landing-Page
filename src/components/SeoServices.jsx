import { useRef } from "react";
import { IconArrow, IconDiagonalArrow, PillButton } from "./ui";
import { SEO_SERVICES } from "../data/content";

export default function SeoServices() {
  const trackRef = useRef(null);

  const scrollByCard = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 300, behavior: "smooth" });
  };

  return (
    <section id="services" className="dark-band seo-services-band">
      <div className="container">
        <div className="seo-head">
          <div className="seo-head-left">
            <div className="cases-eyebrow">
              <span className="cases-dot" aria-hidden="true" />
              OUR SERVICES
            </div>
            <h2>
              SEO Services Tailored
              <br />
              Around Your Business
              <br />
              Goals
            </h2>
          </div>

          <div className="seo-head-right">
            <p>
              We tailor SEO strategies to your industry, audience, competition, and growth
              goals for maximum impact.
            </p>
            <PillButton variant="btn-light" href="#contact">
              Discover Your Growth Potential
            </PillButton>
          </div>
        </div>

        <div className="seo-carousel-wrap">
          <button
            type="button"
            className="seo-nav-btn seo-nav-prev"
            aria-label="Previous SEO services"
            onClick={() => scrollByCard(-1)}
          >
            <span className="flip-arrow" aria-hidden="true">
              <IconArrow size={17} />
            </span>
          </button>

          <div className="seo-cards-track" ref={trackRef}>
            {SEO_SERVICES.map((s) => (
              <a className="seo-service-card" href="#contact" key={s.title}>
                <img src={s.img} alt={s.title} loading="eager" />
                <div className="seo-service-scrim" aria-hidden="true" />
                <div className="seo-service-content">
                  <h3>{s.title}</h3>
                  <div className="seo-service-extra">
                    <p>{s.desc}</p>
                    <span className="seo-hover-circle" aria-hidden="true">
                      <IconDiagonalArrow size={18} />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <button
            type="button"
            className="seo-nav-btn seo-nav-next"
            aria-label="Next SEO services"
            onClick={() => scrollByCard(1)}
          >
            <IconArrow size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}

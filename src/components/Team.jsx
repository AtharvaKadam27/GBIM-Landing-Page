import { useState } from "react";
import { IconArrow, PillButton } from "./ui";

const TEAM_ROLES = [
  {
    role: "Project Manager",
    subtitle: "Strategy & Campaign Direction",
    description:
      "Ensures strategy alignment, communication, prioritisation, and campaign direction.",
    bullets: [
      "Strategy alignment",
      "Communication",
      "Prioritisation",
      "Campaign direction",
    ],
    img: "/images/team-rahul.jpg",
    alt: "Dedicated SEO Project Manager reviewing campaign strategy",
  },
  {
    role: "Technical SEO Lead",
    subtitle: "Site Architecture & Core Web Vitals",
    description:
      "Resolves crawlability blockers, indexing gaps, structured data, and site speed bottlenecks.",
    bullets: [
      "Crawl & index audits",
      "Schema & structured data",
      "Core Web Vitals fixes",
      "Migration governance",
    ],
    img: "/images/team-nirav.jpg",
    alt: "Technical SEO Lead overseeing site performance",
  },
  {
    role: "SEO Strategist",
    subtitle: "Keyword Intelligence & AI Search",
    description:
      "Maps high-intent search demand across Google rankings, AI Overviews, and LLM citations.",
    bullets: [
      "Search intent mapping",
      "Competitor gap analysis",
      "AEO & GEO roadmaps",
      "Conversion-led funnels",
    ],
    img: "/images/team-ankita.jpg",
    alt: "SEO Strategist planning search growth roadmap",
  },
  {
    role: "Content & On-Page Lead",
    subtitle: "Topical Authority & Editorial SEO",
    description:
      "Crafts search-first landing pages, topic clusters, and entity-rich content that converts.",
    bullets: [
      "Topical cluster architecture",
      "On-page optimisation",
      "E-E-A-T content signals",
      "CTR & snippet tuning",
    ],
    img: "/images/team-priya.jpg",
    alt: "Content and On-Page SEO Lead",
  },
  {
    role: "Analytics & CRO Lead",
    subtitle: "Attribution, DM Cockpit & ROI",
    description:
      "Connects keyword movement and organic traffic directly to qualified pipeline and revenue.",
    bullets: [
      "GA4 & GSC attribution",
      "DM Cockpit reporting",
      "Funnel drop-off analysis",
      "Monthly growth reviews",
    ],
    img: "/images/team-sneha.jpg",
    alt: "Analytics and CRO Lead monitoring organic ROI",
  },
];

export default function Team() {
  const [index, setIndex] = useState(0);
  const total = TEAM_ROLES.length;
  const active = TEAM_ROLES[index];

  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <section id="team" className="team-section">
      <div className="team-shell">
        <div className="team-left reveal">
          <h2>
            A Dedicated <span className="team-badge">Team</span>
            <br />
            Behind Your SEO Growth
          </h2>
          <p>
            At GBIM, SEO success is driven by a coordinated team focused on
            strategy, execution, and continuous optimisation to achieve your
            business goals.
          </p>
          <div className="team-cta-wrap">
            <PillButton href="#contact">Turn Challenges Into Growth</PillButton>
          </div>
        </div>

        <div className="team-right reveal">
          {index === 0 ? (
            <article className="team-showcase-card team-showcase-image-card" key="project-manager-og">
              <img
                src="/images/team-project-manager.png"
                alt="Project Manager — Strategy & Campaign Direction: Strategy alignment, communication, prioritisation, and campaign direction"
                className="team-showcase-img"
                width="1024"
                height="505"
                loading="eager"
              />
              <button
                type="button"
                className="team-img-hotspot team-img-prev"
                aria-label="Previous team role"
                onClick={handlePrev}
              />
              <button
                type="button"
                className="team-img-hotspot team-img-next"
                aria-label="Next team role"
                onClick={handleNext}
              />
            </article>
          ) : (
            <article className="team-showcase-card" key={active.role}>
              <div className="team-photo-pane">
                <img
                  src={active.img}
                  alt={active.alt}
                  className="team-photo"
                />
              </div>

              <div className="team-details-pane">
                <h3>{active.role}</h3>
                <p className="team-role-sub">{active.subtitle}</p>
                <p className="team-role-desc">{active.description}</p>

                <ul className="team-role-bullets">
                  {active.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="team-nav-row">
                  <button
                    type="button"
                    className="team-arrow-btn team-arrow-prev"
                    aria-label="Previous team role"
                    onClick={handlePrev}
                  >
                    <span className="team-arrow-flip" aria-hidden="true">
                      <IconArrow size={17} />
                    </span>
                  </button>
                  <button
                    type="button"
                    className="team-arrow-btn team-arrow-next"
                    aria-label="Next team role"
                    onClick={handleNext}
                  >
                    <IconArrow size={17} />
                  </button>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

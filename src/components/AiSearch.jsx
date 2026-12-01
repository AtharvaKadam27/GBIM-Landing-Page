import { IconSparkleCluster, PillButton } from "./ui";
import { IMG } from "../data/content";

function BadgeGemini() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Gemini">
      <defs>
        <linearGradient id="gemini-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
      </defs>
      <path
        d="M12 2c1 5.6 3.4 8 10 10-6.6 2-9 4.4-10 10-1-5.6-3.4-8-10-10 6.6-2 9-4.4 10-10Z"
        fill="url(#gemini-grad)"
      />
    </svg>
  );
}

function BadgeOpenAi() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="ChatGPT">
      <path
        d="M19.8 10.2a4.9 4.9 0 0 0-.42-4.03 5 5 0 0 0-5.38-2.4A4.9 4.9 0 0 0 10.3 2a5 5 0 0 0-4.78 3.46A4.9 4.9 0 0 0 2.24 7.8a5 5 0 0 0 .62 5.85 4.9 4.9 0 0 0 .42 4.03 5 5 0 0 0 5.38 2.4A4.9 4.9 0 0 0 12.36 22a5 5 0 0 0 4.78-3.47 4.9 4.9 0 0 0 3.28-2.34 5 5 0 0 0-.62-5.99ZM12.36 20.68a3.67 3.67 0 0 1-2.36-.85l.12-.07 3.92-2.26a.64.64 0 0 0 .32-.55v-5.52l1.66.96a.06.06 0 0 1 .03.05v4.57a3.69 3.69 0 0 1-3.69 3.67Zm-7.93-3.39a3.67 3.67 0 0 1-.44-2.47l.12.07 3.92 2.26a.64.64 0 0 0 .64 0l4.78-2.76v1.91a.06.06 0 0 1-.02.05l-3.96 2.29a3.69 3.69 0 0 1-5.04-1.35Zm-1.03-8.56a3.67 3.67 0 0 1 1.92-1.61v4.66a.63.63 0 0 0 .32.55l4.78 2.76-1.66.96a.06.06 0 0 1-.05 0L4.75 13.77a3.69 3.69 0 0 1-1.35-5.04Zm13.6 3.16-4.78-2.76 1.66-.96a.06.06 0 0 1 .05 0l3.96 2.29a3.68 3.68 0 0 1-.57 6.64v-4.66a.64.64 0 0 0-.32-.55Zm1.65-2.49-.12-.07-3.92-2.26a.64.64 0 0 0-.64 0L9.19 9.83V7.92a.06.06 0 0 1 .02-.05l3.96-2.28a3.68 3.68 0 0 1 5.48 3.81Zm-10.37 3.41-1.66-.96a.06.06 0 0 1-.03-.05V7.23a3.68 3.68 0 0 1 6.05-2.82l-.12.07-3.92 2.26a.64.64 0 0 0-.32.55v5.52Zm.9-1.94 2.13-1.23 2.13 1.23v2.46l-2.13 1.23-2.13-1.23V10.87Z"
        fill="#111827"
      />
    </svg>
  );
}

function BadgePerplexity() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Perplexity">
      <g stroke="#20808D" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M12 3v18M6.5 4.8l5.5 4.4 5.5-4.4M5 9.2h14v7.6H5V9.2Z" />
        <path d="M5 9.2 12 3l7 6.2M8.2 9.2v7.6M15.8 9.2v7.6M7.5 16.8l4.5 4.2 4.5-4.2" />
      </g>
    </svg>
  );
}

export default function AiSearch() {
  return (
    <section className="ai-band" id="ai-search">
      <div className="container">
        <div className="ai-grid">
          <div className="ai-left">
            <h2>
              AI SEO, AEO &amp;{" "}
              <span className="ai-spark-circle" aria-hidden="true">
                <IconSparkleCluster size={20} />
              </span>{" "}
              GEO:
              <br />
              Preparing Brands for the
              <br />
              <span className="ai-future-badge">Future</span> Of Search
            </h2>

            <div className="ai-paragraphs">
              <p>
                For years, SEO success was measured by getting users to click through the
                top 10 search results. But search behaviour is changing.
              </p>
              <p>
                Today, users are looking for direct answers through Google AI Overviews,
                ChatGPT, Gemini, Perplexity, and other AI-powered platforms. Users are
                increasingly looking for direct answers instead of exploring multiple search
                results to find information.
              </p>
              <p>
                At GBIM, we continuously adapt our SEO strategies to match how people
                search today. Our approach has evolved from traditional ranking optimisation
                to zero-click search optimisation, where the goal is to make your brand
                visible, trustworthy, and understandable within AI-generated answers.
              </p>
            </div>

            <div className="ai-cta-wrap">
              <PillButton href="#contact">Get Your Brand Ready for AI Search</PillButton>
            </div>
          </div>

          <div className="ai-visual-card">
            <img
              src={IMG.aiOverviewDesk}
              alt="Laptop showing Google AI Overview search results"
              loading="eager"
            />

            <div className="ai-float-badge ai-badge-gemini">
              <BadgeGemini />
            </div>

            <div className="ai-glass-box">
              <div className="ai-float-badge ai-badge-openai">
                <BadgeOpenAi />
              </div>
              <div className="ai-float-badge ai-badge-perplexity">
                <BadgePerplexity />
              </div>
              <p>
                Search Is Moving Beyond
                <br />
                Traditional Rankings
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

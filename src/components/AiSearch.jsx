import { IconSparkleCluster, PillButton } from "./ui";
import { IMG } from "../data/content";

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
              alt="Laptop showing Google AI Overview search results — Search Is Moving Beyond Traditional Rankings"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

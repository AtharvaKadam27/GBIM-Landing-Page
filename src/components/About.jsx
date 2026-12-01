import { PillButton } from "./ui";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-left">
            <h2>
              SEO Company That
              <br />
              Drives Rankings, Traffic &amp;
              <br />
              <span className="about-business-badge">Business</span> Growth
            </h2>

            <div className="about-cta-wrap">
              <PillButton href="#contact">Let&apos;s Build Your Search Success Together</PillButton>
            </div>
          </div>

          <div className="about-right">
            <p>
              SEO is no longer just about ranking higher on Google. It is about{" "}
              <strong>
                building visibility across search engines and AI-powered platforms where your
                customers are looking for answers, earning their trust, and turning organic
                traffic into meaningful business opportunities.
              </strong>
            </p>
            <p>
              As an experienced SEO Company serving businesses across India, with 21+ years of
              expertise, we help businesses create <strong>data-driven SEO strategies</strong>{" "}
              that improve search visibility, attract qualified audiences, and support long-term
              growth. Our approach combines technical SEO, content strategy, authority building,
              and continuous optimisation to deliver measurable results.
            </p>
            <p>
              From understanding your business goals to tracking SEO performance, we work as an
              extension of your team. Our strategies continuously adapt to changing search
              behaviour, algorithm updates, and the evolution of AI-powered search.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

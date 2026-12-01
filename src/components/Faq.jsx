import { useState } from "react";
import { PillButton } from "./ui";
import { FAQS } from "../data/content";

function FaqCircleArrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8.5 15.5 15.5 8.5M10 8.5h5.5V14"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-left reveal">
            <div className="faq-eyebrow">
              <span className="faq-eyebrow-dot" aria-hidden="true" />
              FAQ
            </div>
            <h2>
              Frequently
              <br />
              <span className="faq-nowrap">
                asked <span className="faq-red">questions</span>
                <span className="faq-dot">.</span>
              </span>
            </h2>
            <p>Still curious? Start with a roadmap conversation.</p>
            <div className="faq-cta-wrap">
              <PillButton href="#contact">Build my Roadmap</PillButton>
            </div>
          </div>

          <div className="faq-list reveal">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div className={`faq-item${isOpen ? " open" : ""}`} key={f.q}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{f.q}</span>
                    <span className="faq-arrow-circle" aria-hidden="true">
                      <FaqCircleArrow />
                    </span>
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-inner">{f.a}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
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
      <img
        src="/images/hero-beyond.png"
        alt=""
        aria-hidden="true"
        className="hero-beyond-img"
        width="519"
        height="221"
        loading="eager"
      />
    </span>
  );
}

const STATS_DURATION_MS = 900;

function parseStatTarget(value) {
  const num = Number.parseInt(value, 10);
  return {
    target: Number.isNaN(num) ? 0 : num,
    hasPlus: value.endsWith("+"),
  };
}

const STAT_ITEMS = ABOUT_STATS.map((s) => ({
  ...s,
  ...parseStatTarget(s.value),
}));

const STAT_TARGETS = STAT_ITEMS.map((item) => item.target);

function HeroStatsBand() {
  const bandRef = useRef(null);
  const [counts, setCounts] = useState(() => STAT_TARGETS.map(() => 0));
  const startedRef = useRef(false);

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return undefined;

    let rafId = 0;

    const runCounter = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
        setCounts(STAT_TARGETS);
        return;
      }

      const startTime = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - startTime) / STATS_DURATION_MS);
        // Fast ease-out quartic curve so counters shoot up rapidly from 0 and settle cleanly
        const eased = 1 - (1 - progress) ** 4;
        setCounts(STAT_TARGETS.map((target) => Math.round(target * eased)));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setCounts(STAT_TARGETS);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      runCounter();
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runCounter();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="hero-stats-wrap">
      <div className="container">
        <div className="hero-stats-band" ref={bandRef}>
          {STAT_ITEMS.map((item, idx) => (
            <div className="hero-stat-item" key={item.label}>
              <div className="hero-stat-num">
                {counts[idx]}
                {item.hasPlus && <span className="hero-stat-plus">+</span>}
              </div>
              <div className="hero-stat-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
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

              <div className="hero-perf-card">
                <div className="hero-badge hero-badge-sparkle" aria-hidden="true">
                  <IconSparkleCluster size={25} />
                </div>
                <img
                  src="/images/hero-perf-card.png"
                  alt="SEO performance: SA Family Dentist's website, 3 month growth +45%, peak month March"
                  className="hero-perf-img"
                  width="316"
                  height="355"
                  loading="eager"
                />
              </div>

              <div className="hero-trust-pill">
                <img
                  src="/images/hero-trust-pill.png"
                  alt="400+ big brands trust us very much: TATA, Reliance Animation Academy, SBI, Sundaram"
                  className="hero-trust-img"
                  width="1024"
                  height="249"
                  loading="eager"
                />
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

      <HeroStatsBand />
    </>
  );
}

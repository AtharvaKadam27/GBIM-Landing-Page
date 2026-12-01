import { useEffect, useRef, useState } from "react";
import { NavLogo, IconChevron, IconPhoneSolid } from "./ui";
import { NAV_LINKS } from "../data/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);
  const mobileOpenRef = useRef(false);

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (mobileOpenRef.current || y <= 80) {
        setHidden(false);
      } else if (y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 4) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHidden = hidden && !mobileOpen;

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${isHidden ? " nav-hidden" : ""}`}>
      <div className="container">
        <div className="header-pill">
          <NavLogo />

          <nav aria-label="Primary">
            <ul className="main-nav">
              <li>
                <a className="nav-drop-btn" href="#services">
                  Digital marketing <IconChevron size={14} />
                </a>
              </li>

              <li>
                <a className="nav-drop-btn" href="#cockpit">
                  Marketing technologies <IconChevron size={14} />
                </a>
              </li>

              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-cta">
            <a className="btn-nav-call" href="#contact">
              <IconPhoneSolid size={15} />
              Schedule a call
            </a>
            <button
              type="button"
              className="hamburger"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-nav" aria-label="Mobile">
            <a href="#services" onClick={() => setMobileOpen(false)}>Digital marketing</a>
            <a href="#cockpit" onClick={() => setMobileOpen(false)}>Marketing technologies</a>
            <a href="#about" onClick={() => setMobileOpen(false)}>About us</a>
            <a href="#stories" onClick={() => setMobileOpen(false)}>Blog</a>
            <a href="#team" onClick={() => setMobileOpen(false)}>Career</a>
            <a href="#contact" onClick={() => setMobileOpen(false)}>Contact us</a>
            <a className="btn-nav-call" href="#contact" onClick={() => setMobileOpen(false)}>
              <IconPhoneSolid size={15} />
              Schedule a call
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

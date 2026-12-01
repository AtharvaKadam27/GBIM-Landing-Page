import { IconMailSolid } from "./ui";
import { FOOTER_COLS } from "../data/content";

const OTHER_BRANCHES = ["Pune", "Bangalore", "Vadodara", "Delhi"];

function FooterBrandMark() {
  return (
    <a href="#home" className="footer-logo" aria-label="GBIM home">
      <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="#B32F2A" />
        <path
          d="M27.6 15.2c0-2.6-1.8-4.4-3.7-4.4-1.5 0-2.7 1.1-3.9 2.6-1.2-1.5-2.4-2.6-3.9-2.6-1.9 0-3.7 1.8-3.7 4.4v7.6c0 4 3 6.5 7.6 6.5 4.6 0 7.6-2.5 7.6-6.5v-1.8h-7.4"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="16.2" r="1.35" fill="#fff" />
      </svg>
      <span>GBIM</span>
    </a>
  );
}

function PartnerBadges() {
  return (
    <div className="footer-cert-badges" aria-label="Google Partner and Industry Certifications">
      <div className="cert-box-gp" title="Google Partner">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.4-1.6 4.1-5.5 4.1-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3.4 14.7 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12S6.8 21.5 12 21.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12Z" />
          <path fill="#34A853" d="M3.7 16.5l3.2-2.5c.9 2.1 2.9 3.6 5.1 3.6 1.9 0 3.5-.7 4.6-1.8l2.9 2.2c-1.8 1.9-4.4 3.5-7.5 3.5-3.8 0-7-2.2-8.3-5Z" />
          <path fill="#FBBC05" d="M3.7 7.5 6.9 10c-.4 1.2-.4 2.8 0 4l-3.2 2.5C2.9 15.1 2.5 13.6 2.5 12s.4-3.1 1.2-4.5Z" />
          <path fill="#4285F4" d="M21.1 12.2c0-.6-.1-1.2-.2-1.8H12v3.8h5.2c-.3 1.4-1.1 2.6-2.2 3.3l2.9 2.2c1.9-1.7 3.2-4.3 3.2-7.5Z" />
        </svg>
        <span>Google Partner</span>
      </div>

      <div className="cert-gads" title="Google Ads Certified">
        <svg width="26" height="24" viewBox="0 0 28 24" aria-hidden="true">
          <path d="M11.6 3.5 3.8 17a3 3 0 0 0 5.2 3l7.8-13.5a3 3 0 0 0-5.2-3Z" fill="#FBBC04" />
          <path d="M16.4 3.5 24.2 17a3 3 0 0 1-5.2 3L11.2 6.5a3 3 0 0 1 5.2-3Z" fill="#4285F4" />
          <circle cx="6.4" cy="18.5" r="3" fill="#34A853" />
        </svg>
        <div className="cert-gads-txt">
          <strong>Google Ads</strong>
          <span>CERTIFIED</span>
        </div>
      </div>

      <div className="cert-ga" title="Google Analytics Certified Professional">
        <svg width="28" height="22" viewBox="0 0 32 24" fill="none" aria-hidden="true">
          <rect x="2" y="13" width="5" height="9" rx="1.5" fill="#F9AB00" />
          <rect x="10" y="8" width="5" height="14" rx="1.5" fill="#F57C00" />
          <rect x="18" y="3" width="5" height="19" rx="1.5" fill="#E37400" />
        </svg>
        <div className="cert-ga-txt">
          <strong>Google Analytics</strong>
          <span>CERTIFIED PROFESSIONAL</span>
        </div>
      </div>

      <div className="cert-laurel" title="Most Trusted Digital Marketing Agency">
        <svg width="42" height="38" viewBox="0 0 46 42" fill="none" aria-hidden="true">
          <path
            d="M11 33C6 27 5 18 9 11m3 24c-2-5-2-11 0-17M35 33c5-6 6-15 2-22m-3 24c2-5 2-11 0-17"
            stroke="#A52420"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="23" cy="19" r="10.5" stroke="#D1D5DB" strokeWidth="1" />
          <text x="23" y="15.5" textAnchor="middle" fill="#102A3B" fontSize="4.6" fontWeight="700" fontFamily="Poppins, sans-serif">
            MOST
          </text>
          <text x="23" y="20.5" textAnchor="middle" fill="#102A3B" fontSize="4.6" fontWeight="700" fontFamily="Poppins, sans-serif">
            TRUSTED
          </text>
          <text x="23" y="27" textAnchor="middle" fill="#A52420" fontSize="6.5" fontWeight="800" fontFamily="Poppins, sans-serif">
            18+
          </text>
        </svg>
      </div>
    </div>
  );
}

function FooterSocialTiles() {
  return (
    <div className="footer-social-tiles">
      <a
        href="#home"
        className="social-tile tile-ig"
        aria-label="GBIM on Instagram"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="#fff" strokeWidth="2" />
          <circle cx="12" cy="12" r="3.6" stroke="#fff" strokeWidth="2" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="#fff" />
        </svg>
      </a>
      <a
        href="#home"
        className="social-tile tile-fb"
        aria-label="GBIM on Facebook"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
          <path d="M13.6 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.2-1.4 1.4-1.4h1.5V5.2c-.3 0-1.2-.1-2.2-.1-2.1 0-3.5 1.3-3.5 3.6V11H8.4v2.8h2.4V21h2.8Z" />
        </svg>
      </a>
      <a
        href="#home"
        className="social-tile tile-tw"
        aria-label="GBIM on Twitter"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
          <path d="M21 6.8a6.8 6.8 0 0 1-2 .5 3.4 3.4 0 0 0 1.5-1.9 6.8 6.8 0 0 1-2.2.8A3.4 3.4 0 0 0 12.5 9.3a9.6 9.6 0 0 1-7-3.6 3.4 3.4 0 0 0 1 4.5 3.4 3.4 0 0 1-1.5-.4v.1a3.4 3.4 0 0 0 2.7 3.3 3.4 3.4 0 0 1-1.5.1 3.4 3.4 0 0 0 3.2 2.4A6.8 6.8 0 0 1 4 17.2a9.6 9.6 0 0 0 5.2 1.5c6.3 0 9.7-5.2 9.7-9.7v-.4A6.9 6.9 0 0 0 21 6.8Z" />
        </svg>
      </a>
      <a
        href="#home"
        className="social-tile tile-yt"
        aria-label="GBIM on YouTube"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
          <path d="M20.5 8.2a2.4 2.4 0 0 0-1.7-1.7C17.3 6.1 12 6.1 12 6.1s-5.3 0-6.8.4a2.4 2.4 0 0 0-1.7 1.7C3.1 9.7 3.1 12 3.1 12s0 2.3.4 3.8a2.4 2.4 0 0 0 1.7 1.7c1.5.4 6.8.4 6.8.4s5.3 0 6.8-.4a2.4 2.4 0 0 0 1.7-1.7c.4-1.5.4-3.8.4-3.8s0-2.3-.4-3.8ZM10.2 14.8V9.2l4.9 2.8-4.9 2.8Z" />
        </svg>
      </a>
      <a
        href="#home"
        className="social-tile tile-li"
        aria-label="GBIM on LinkedIn"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
          <path d="M6.9 8.9H4V20h2.9V8.9ZM5.4 7.6a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM10 20h2.9v-5.6c0-.3 0-.6.1-.8.3-.6.9-1.2 1.9-1.2 1.3 0 1.9 1 1.9 2.5V20h2.9v-5.5c0-2.6-1.4-3.9-3.3-3.9-1.5 0-2.2.9-2.6 1.5V8.9H10V20Z" />
        </svg>
      </a>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top-band">
        <div className="container">
          <div className="footer-grid">
            {FOOTER_COLS.map((col) => (
              <div className="footer-dir-col" key={col.title}>
                <h4>{col.title}</h4>
                <span className="footer-col-rule" aria-hidden="true" />
                <div className="footer-links">
                  {col.links.map((label) => (
                    <a key={label} href="#contact">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-mid-band">
        <div className="container">
          <div className="footer-mid-grid">
            <div className="footer-hq-col">
              <FooterBrandMark />
              <div className="footer-hq-title">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5c0 4.6 5.2 10.3 6.1 11.2.2.2.6.2.8 0 .9-.9 6.1-6.6 6.1-11.2A6.5 6.5 0 0 0 12 2.5Zm0 8.8a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6Z" />
                </svg>
                HEAD OFFICE
              </div>
              <p className="footer-hq-addr">
                1404-1405, Rupa Solitaire,
                <br />
                Sector-1, Millenium Business Park,
                <br />
                Mahape, Navi Mumbai,
                <br />
                Maharashtra (400 710), INDIA.
              </p>
            </div>

            <div className="footer-branch-col">
              <div className="footer-branch-title">OTHER BRANCH</div>
              <ul className="footer-branch-list">
                {OTHER_BRANCHES.map((city) => (
                  <li key={city}>{city}</li>
                ))}
              </ul>
              <PartnerBadges />
            </div>

            <div className="footer-direct-col">
              <a href="mailto:sales@gbim.com" className="footer-direct-link">
                <IconMailSolid size={16} />
                <span>sales@gbim.com</span>
              </a>
              <a href="#contact" className="footer-direct-link">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                </svg>
                <span>Schedule A Call</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-band">
        <div className="container">
          <div className="footer-bottom">
            <span className="footer-copy">©Copyright 2025 GBIM™. All rights reserved</span>

            <p className="footer-notice">
              Important Notice: Beware of Job Offer Scams-{" "}
              <a href="#contact" className="footer-notice-link">
                Click Here
              </a>
            </p>

            <div className="footer-follow">
              <span>Follow Us:</span>
              <FooterSocialTiles />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

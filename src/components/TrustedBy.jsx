import { PillButton } from "./ui";

const TRUSTED_BRANDS = [
  { name: "FURNY", src: "/images/brand-furny.png", height: 60 },
  { name: "Global People Strategist", src: "/images/brand-global-people.png", height: 54 },
  { name: "StyleSpeak", src: "/images/brand-stylespeak.png", height: 60 },
  { name: "Sundaram", src: "/images/brand-sundaram.png", height: 64 },
  { name: "SBI", src: "/images/brand-sbi.png", height: 58 },
  { name: "Reliance Animation Academy", src: "/images/brand-reliance.png", height: 62 },
  { name: "TATA", src: "/images/brand-tata.png", height: 64 },
  { name: "Della Group", src: "/images/brand-della.png", height: 68 },
  { name: "VU California", src: "/images/brand-vu.png", height: 66 },
  { name: "Rustomjee", src: "/images/brand-rustomjee.png", height: 34 },
];

function MarqueeGroup({ prefix }) {
  return (
    <div className="marquee-group" aria-hidden={prefix === "dup" || undefined}>
      {TRUSTED_BRANDS.map(({ name, src, height }) => (
        <div className="marquee-item" key={`${prefix}-${name}`}>
          <img
            src={src}
            alt={name}
            className="marquee-logo"
            style={{ height }}
            loading="eager"
          />
        </div>
      ))}
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section className="trusted">
      <div className="container">
        <div className="trusted-head">
          <h2>
            <span className="trusted-badge">Trusted</span> By Businesses
            <br />
            Across Industries
          </h2>
          <PillButton href="#contact">Partner With Us</PillButton>
        </div>
      </div>

      <div className="marquee" aria-label="Trusted by client logos">
        <div className="marquee-track">
          <MarqueeGroup prefix="a" />
          <MarqueeGroup prefix="dup" />
        </div>
      </div>
    </section>
  );
}

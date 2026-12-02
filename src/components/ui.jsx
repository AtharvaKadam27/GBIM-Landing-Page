/* Shared UI atoms: logo, icons, buttons, section headings. */

export function LogoMark({ size = 36 }) {
  return (
    <img
      className="logo-mark"
      src="/images/gbim-mark.png"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
    />
  );
}

export function BrandLogo({ className = "nav-logo", imgClassName = "nav-logo-img" }) {
  return (
    <a href="#home" className={className} aria-label="GBIM home">
      <img
        className={imgClassName}
        src="/images/gbim-logo.png"
        alt="GBIM"
        width="531"
        height="152"
      />
    </a>
  );
}

export function NavLogo() {
  return <BrandLogo className="nav-logo" imgClassName="nav-logo-img" />;
}

export function Logo({ dark = false }) {
  return <BrandLogo className={`logo${dark ? " on-dark" : ""}`} imgClassName="logo-img" />;
}

export const IconArrow = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconChevron = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconPlay = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </svg>
);

export const IconCheck = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="m4.5 12.5 5 5 10-11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconStar = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9 2.9-6Z" />
  </svg>
);

export const IconClose = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const IconSparkle = ({ size = 22, className = "" }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1c.9 5.8 2.7 8.9 11 11-8.3 2.1-10.1 5.2-11 11C11.1 17.2 9.3 14.1 1 12 9.3 9.9 11.1 6.8 12 1Z" />
  </svg>
);

export const IconPhone = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

export const IconMail = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

export const IconPin = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export const IconPhoneSolid = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
  </svg>
);

export const IconMailSolid = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4 5.5A2.5 2.5 0 0 0 1.5 8v8A2.5 2.5 0 0 0 4 18.5h16a2.5 2.5 0 0 0 2.5-2.5V8A2.5 2.5 0 0 0 20 5.5H4Zm-.5 2.1 8.5 5.5 8.5-5.5v1.6L12 14.7 3.5 9.2V7.6Z"
    />
  </svg>
);

export const IconDiagonalArrow = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconTrendUp = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="m3 17 6-6 4 4 8-8" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 7h5v5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconTrophy = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4h10v2h3a1 1 0 0 1 1 1v2a4 4 0 0 1-4 4h-.35A5.01 5.01 0 0 1 13 15.9V18h3v2H8v-2h3v-2.1A5.01 5.01 0 0 1 7.35 13H7a4 4 0 0 1-4-4V7a1 1 0 0 1 1-1h3V4Zm-2 4v1a2 2 0 0 0 2 2V8H5Zm14 0h-2v3a2 2 0 0 0 2-2V8Z" />
  </svg>
);

export const IconSparkleCluster = ({ size = 25 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
    <path d="M11 5c.9 4.5 2.4 6 6.9 6.9-4.5.9-6 2.4-6.9 6.9-.9-4.5-2.4-6-6.9-6.9 4.5-.9 6-2.4 6.9-6.9Z" />
    <path d="M20.5 3.5c.45 2.1 1.15 2.8 3.25 3.25-2.1.45-2.8 1.15-3.25 3.25-.45-2.1-1.15-2.8-3.25-3.25 2.1-.45 2.8-1.15 3.25-3.25Z" />
    <path d="M21.5 16c.55 2.6 1.4 3.45 4 4-2.6.55-3.45 1.4-4 4-.55-2.6-1.4-3.45-4-4 2.6-.55 3.45-1.4 4-4Z" />
  </svg>
);

/** Pill button with flush circular diagonal arrow used across the design. */
export function PillButton({ children, variant = "", href = "#contact", onClick }) {
  const cls = `btn ${variant}`.trim();
  const inner = (
    <>
      <span>{children}</span>
      <span className="btn-circle" aria-hidden="true">
        <IconDiagonalArrow size={17} />
      </span>
    </>
  );
  if (onClick)
    return (
      <button type="button" className={cls} onClick={onClick}>
        {inner}
      </button>
    );
  return (
    <a className={cls} href={href}>
      {inner}
    </a>
  );
}

export function SaFamilyLogo() {
  return (
    <img
      src="/images/sa-family-logo.png"
      alt="SA Family Dentist"
      className="sa-family-logo"
      width="280"
      height="132"
      loading="eager"
    />
  );
}

export function Stars() {
  return (
    <div className="stars" aria-label="Rated 5 out of 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <IconStar key={i} />
      ))}
    </div>
  );
}

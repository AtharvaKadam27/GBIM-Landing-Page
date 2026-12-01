import { useEffect, useRef } from "react";

function DmCockpitMark() {
  return (
    <svg
      className="dm-cockpit-mark"
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M15.5 11.2c-4.5 1.2-8.2 5.4-8.2 10.1 0 4.4 3.2 7.2 7.5 6.4 4.8-.9 8.7-5.5 8.7-10.3 0-4.1-3-7.1-8-6.2Z"
        stroke="#4C1D95"
        strokeWidth="4.2"
      />
      <path
        d="M16.2 18.8 28.5 6.5M21.5 6.5h7v7"
        stroke="#10B981"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const RIGHT_BULLETS = [
  {
    label: "Keyword movement",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M8 5v14m0-14-3 3m3-3 3 3M16 19V5m0 14-3-3m3 3 3-3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Organic traffic trends",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="5" width="16" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="m8 14 3-3 2.5 2 3.5-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Leads and conversions",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M4 5h16l-6 7v5l-4 2v-7L4 5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "SEO activities status",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="m4.5 7.5 1.8 1.8 3-3.3M12 8h7.5M4.5 13.5l1.8 1.8 3-3.3M12 14h7.5M4.5 19.5l1.8 1.8 3-3.3M12 20h7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Monthly/ weekly performance insights",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7 3.5Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9.5 16v-3M12.5 16v-5M15.5 16v-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

const MARQUEE_PILLS = [
  { label: "Advanced SEO Analytics", kind: "spark" },
  { label: "Backlink Tracking & Monitoring", kind: "link" },
  { label: "Keyword Rank Tracker", kind: "rank" },
  { label: "Competitor Gap Insights", kind: "search" },
  { label: "AI Visibility Reporting", kind: "chart" },
];

function PillIcon({ kind }) {
  if (kind === "link") {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <path d="M10 14a4.5 4.5 0 0 1 0-6.4l2.2-2.2a4.5 4.5 0 0 1 6.4 6.4l-1.2 1.2M14 10a4.5 4.5 0 0 1 0 6.4l-2.2 2.2a4.5 4.5 0 0 1-6.4-6.4l1.2-1.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "rank") {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <path d="m4 17 6-6 4 4 6-7m-4 0h4v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "search") {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" />
        <path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "chart") {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <path d="M6 19v-6M12 19V8M18 19v-9" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8Z" />
    </svg>
  );
}

const BG_TILES = ["spark", "chart", "rocket", "search", "trend", "link", "chart", "spark", "rank", "rocket", "search", "trend"];

function drawDashboardFrame(ctx, w, h, t) {
  ctx.fillStyle = "#121A28";
  ctx.fillRect(0, 0, w, h);

  // Top app header bar
  ctx.fillStyle = "#0D131F";
  ctx.fillRect(0, 0, w, 34);
  ctx.fillStyle = "rgba(255,255,255,0.68)";
  ctx.font = "600 10px Poppins, sans-serif";
  ctx.fillText("DM Cockpit", 16, 21);
  ctx.fillStyle = "rgba(255,255,255,0.42)";
  ctx.font = "400 9px Poppins, sans-serif";
  ctx.fillText("Overview     Keywords     Backlinks     Site Audit", 92, 21);

  // Search bar on top-right
  ctx.fillStyle = "#1B2538";
  ctx.beginPath();
  ctx.roundRect(w - 154, 8, 138, 18, 6);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fillText("Filter modules...", w - 144, 20);

  // Left sidebar 3 live cards
  const leftCards = [
    { title: "Organic Traffic", stat: "14.8K", delta: "+45%", accent: "#22C55E" },
    { title: "Ranked Keywords", stat: "5,120", delta: "+312", accent: "#3B82F6" },
    { title: "Domain Health", stat: "94%", delta: "+12%", accent: "#F59E0B" },
  ];
  const activeLeft = Math.floor((t * 0.45) % 3);

  leftCards.forEach((c, idx) => {
    const y = 46 + idx * 106;
    const isSel = idx === activeLeft;
    ctx.fillStyle = isSel ? "#202D44" : "#182233";
    ctx.beginPath();
    ctx.roundRect(14, y, 128, 94, 10);
    ctx.fill();
    if (isSel) {
      ctx.strokeStyle = "#60A5FA";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    // Thumbnail box
    ctx.fillStyle = "#26344D";
    ctx.beginPath();
    ctx.roundRect(22, y + 10, 44, 44, 8);
    ctx.fill();
    ctx.fillStyle = c.accent;
    ctx.beginPath();
    ctx.arc(44, y + 32, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#E2E8F0";
    ctx.font = "600 10px Poppins, sans-serif";
    ctx.fillText(c.stat, 74, y + 28);
    ctx.fillStyle = c.accent;
    ctx.font = "600 9px Poppins, sans-serif";
    ctx.fillText(c.delta, 74, y + 44);
    ctx.fillStyle = "#94A3B8";
    ctx.font = "400 8.5px Poppins, sans-serif";
    ctx.fillText(c.title, 22, y + 72);
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(22, y + 80, 96, 4);
  });

  // Right grid of SEO module tiles
  const cols = 6;
  const rows = 4;
  const gx0 = 156;
  const gy0 = 46;
  const cw = 68;
  const ch = 74;
  const gap = 8;
  const hoverIdx = Math.floor((t * 0.9) % (cols * rows));
  const palette = ["#3B82F6", "#10B981", "#F59E0B", "#EC4899", "#8B5CF6", "#06B6D4"];
  const labels = [
    "Rankings", "Backlinks", "Crawl", "Speed", "GEO AI", "Clicks",
    "Traffic", "Gaps", "Mobile", "Schema", "Meta", "Links",
    "Index", "Vitals", "CTR", "Mentions", "Audit", "Alerts",
    "Leads", "ROI", "Content", "Local", "Pages", "Export",
  ];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const x = gx0 + c * (cw + gap);
      const y = gy0 + r * (ch + gap);
      const hot = idx === hoverIdx;

      ctx.fillStyle = hot ? "#263754" : "#182233";
      ctx.beginPath();
      ctx.roundRect(x, y, cw, ch, 8);
      ctx.fill();
      ctx.strokeStyle = hot ? "#93C5FD" : "rgba(255,255,255,0.08)";
      ctx.lineWidth = hot ? 1.5 : 1;
      ctx.stroke();

      // Icon square
      ctx.fillStyle = "#24324A";
      ctx.beginPath();
      ctx.roundRect(x + 12, y + 8, cw - 24, 34, 6);
      ctx.fill();

      ctx.fillStyle = palette[idx % palette.length];
      ctx.beginPath();
      ctx.arc(x + cw / 2, y + 25, 9, 0, Math.PI * 2);
      ctx.fill();

      // Tiny bar / trend line
      ctx.fillStyle = "#E2E8F0";
      ctx.font = "500 8px Poppins, sans-serif";
      ctx.fillText(labels[idx], x + 8, y + 54);
      ctx.fillStyle = "rgba(148, 163, 184, 0.55)";
      ctx.fillRect(x + 8, y + 61, cw - 16, 3);
    }
  }

  // Animated cursor gliding over the hovered tile
  const hc = hoverIdx % cols;
  const hr = Math.floor(hoverIdx / cols);
  const cx = gx0 + hc * (cw + gap) + cw * 0.58 + Math.sin(t * 2) * 4;
  const cy = gy0 + hr * (ch + gap) + ch * 0.52 + Math.cos(t * 2) * 3;
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy + 14);
  ctx.lineTo(cx + 4, cy + 10);
  ctx.lineTo(cx + 10, cy + 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

export default function DmCockpit() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    let rafId = 0;
    const start = performance.now();

    const tick = (now) => {
      const t = (now - start) / 1000;
      drawDashboardFrame(ctx, canvas.width, canvas.height, t);
      rafId = requestAnimationFrame(tick);
    };
    drawDashboardFrame(ctx, canvas.width, canvas.height, 0);
    rafId = requestAnimationFrame(tick);

    if (video && typeof canvas.captureStream === "function") {
      const stream = canvas.captureStream(30);
      video.srcObject = stream;
      video.play().catch(() => {});
    }

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section className="cockpit-section" id="cockpit">
      <div className="container">
        <div className="cockpit-grid">
          <div className="cockpit-purple-card">
            <div className="cockpit-bg-tiles" aria-hidden="true">
              {BG_TILES.map((kind, idx) => (
                <div className="cockpit-bg-tile" key={`${kind}-${idx}`}>
                  <PillIcon kind={kind} />
                </div>
              ))}
            </div>

            <div className="cockpit-video-frame">
              <canvas
                ref={canvasRef}
                width={620}
                height={380}
                className="cockpit-video-canvas"
                aria-hidden="true"
              />
              <video
                ref={videoRef}
                className="cockpit-video"
                autoPlay
                loop
                muted
                playsInline
                aria-label="DM Cockpit platform interactive walkthrough video"
              />
            </div>

            <div className="cockpit-pills-marquee" aria-label="DM Cockpit capabilities">
              <div className="cockpit-pills-track">
                {[0, 1].map((dup) => (
                  <div
                    className="cockpit-pills-group"
                    key={dup}
                    aria-hidden={dup === 1 || undefined}
                  >
                    {MARQUEE_PILLS.map((p) => (
                      <span className="cockpit-glass-pill" key={`${dup}-${p.label}`}>
                        <span className="cockpit-pill-icon" aria-hidden="true">
                          <PillIcon kind={p.kind} />
                        </span>
                        {p.label}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="cockpit-right">
            <h2>
              Transparent SEO Reporting
              <br />
              Through <DmCockpitMark /> DM Cockpit
            </h2>

            <p className="cockpit-lead">SEO should never feel like a black box.</p>

            <p className="cockpit-body-copy">
              With DM Cockpit, our in-house SEO reporting platform, clients get
              visibility into campaign progress, performance trends, and completed SEO
              activities.
            </p>

            <ul className="cockpit-bullets">
              {RIGHT_BULLETS.map((item) => (
                <li key={item.label}>
                  <span className="cockpit-bullet-circle" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <p className="cockpit-closing-copy">
              Unlike traditional SEO reports that only show outcomes, DM Cockpit provides
              visibility into both performance and the work driving those improvements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export const IMG = {
  heroPortrait: "/images/hero-virat.jpg",
  caseMetropolis: "/images/case-metropolis.jpg",
  caseFurny: "/images/case-furny.jpg",
  caseKitaboo: "/images/case-kitaboo.jpg",
  testiSaFamily: "/images/testimonial-sa-family.jpg",
  testiVirat: "/images/portrait-virat.jpg",
  testiAbhinav: "/images/portrait-abhinav.jpg",
  testiRitesh: "/images/portrait-ritesh.jpg",
  seoLocal: "/images/seo-local.jpg",
  seoInternational: "/images/seo-international.jpg",
  seoAi: "/images/seo-ai.jpg",
  seoAeoGeo: "/images/seo-aeo-geo.jpg",
  seoLlm: "/images/seo-llm.jpg",
  aiOverviewDesk: "/images/ai-overview-desk.jpg",
  seoOrganic: "/images/seo-organic.jpg",
  seoEnterprise: "/images/seo-enterprise.jpg",
  seoB2b: "/images/seo-b2b.jpg",
  seoEcommerce: "/images/seo-ecommerce.jpg",
  storyTgh: "/images/story-tgh.jpg",
  storyTghDental: "/images/story-tgh-dental.jpg",
  storySaFamily: "/images/story-sa-family.jpg",
  storyGsCaltex: "/images/svc-sem.jpg",
  teamNirav: "/images/team-nirav.jpg",
  teamAnkita: "/images/team-ankita.jpg",
  teamRahul: "/images/team-rahul.jpg",
  teamPriya: "/images/team-priya.jpg",
  teamSneha: "/images/team-sneha.jpg",
};

export const NAV_LINKS = [
  { label: "About us", href: "#about" },
  { label: "Blog", href: "#stories" },
  { label: "Career", href: "#team" },
  { label: "Contact us", href: "#contact" },
];

export const HERO_LOGOS = [
  { name: "Sundaram", cls: "wm-serif" },
  { name: "SBI", cls: "wm-bold" },
  { name: "TATA", cls: "wm-bold" },
  { name: "Reliance", cls: "wm-cond" },
  { name: "Della Group", cls: "wm-serif" },
  { name: "VU California", cls: "wm-light" },
];

export const ABOUT_STATS = [
  { value: "21+", label: "Years of Experience" },
  { value: "500+", label: "SEO Campaign Managed" },
  { value: "70+", label: "Industries Serviced" },
  { value: "90+", label: "Inhouse Experts" },
];

const CASE_METRICS = [
  { value: "400X", label: "Organic traffic within a month" },
  { value: "5000+", label: "Organic keywords ranked" },
  { value: "1 Month", label: "Growth period" },
];

export const CASE_STUDIES = [
  {
    brand: "METROPOLIS",
    pillCls: "case-pill-green",
    img: IMG.caseMetropolis,
    alt: "Laptop showing the Metropolis diagnostics website",
    heroStat: "54.34%",
    heroLabel: "Enquiries increased in a month",
    stats: CASE_METRICS,
  },
  {
    brand: "FURNY",
    pillCls: "case-pill-cyan",
    img: IMG.caseFurny,
    alt: "Smartphone showing the Furny furniture store",
    heroStat: "54.34%",
    heroLabel: "Enquiries increased in a month",
    stats: CASE_METRICS,
  },
  {
    brand: "KITABOO",
    pillCls: "case-pill-white",
    pillSub: "The Digital Textbook Platform",
    img: IMG.caseKitaboo,
    alt: "Laptop showing the Kitaboo digital bookstore",
    heroStat: "54.34%",
    heroLabel: "Enquiries increased in a month",
    stats: CASE_METRICS,
  },
];

export const GOOGLE_REVIEWS = [
  {
    name: "Elena Rostova",
    role: "CTO, NEXUS AI",
    quote:
      '"Finally, an automation partner who actually understands enterprise security requirements. No hand-waving, just solid execution."',
    img: IMG.teamAnkita,
  },
  {
    name: "Michael Rodriguez",
    role: "VP OF SALES, GROWTHLABS",
    quote:
      '"The team understood our complex integration requirements and built something that just works. Worth every penny."',
    img: IMG.testiAbhinav,
  },
  {
    name: "Alex Rivera",
    role: "COO, HAUS",
    quote:
      "The team didn't just build an automation; they re-engineered our entire operations workflow. We're moving twice as fast now.",
    img: IMG.testiRitesh,
  },
];

export const TESTIMONIALS = [
  {
    title: "SEO That Feels Like a Partnership.",
    quote:
      "GBIM is one of the best SEO partners I've worked with. They care about our business, our people, and our success, they always go beyond to deliver results.",
    name: "Dr. Virat Patel",
    roleLabel: "FOUNDER",
    company: "SA Family",
    brandType: "sa-family",
    img: IMG.testiSaFamily,
  },
  {
    title: "Honest, Transparent And Results Driven.",
    quote:
      "Working with GBIM has completely transformed our online presence. Their team is professional, responsive, and always focused on delivering results.",
    name: "Dr. Abhinav",
    roleLabel: "FOUNDER",
    company: "TGH Dental",
    brandType: "tgh-dental",
    img: IMG.testiAbhinav,
  },
  {
    title: "Real Results, Real Growth.",
    quote:
      "GBIM helped our business grow through clear strategies and consistent results. Their communication and reporting make the entire process easy to trust.",
    name: "Mr. Ritesh",
    roleLabel: "FOUNDER",
    company: "TGH",
    brandType: "tgh",
    img: IMG.testiRitesh,
  },
];

/* SEO Challenges — 6 rows driving the iPhone dashboard and right-hand Challenge/Approach panel. */
export const CHALLENGES = [
  {
    parts: [
      { text: "My Website Is " },
      { text: "Not Generating", bold: true },
      { text: " Enough Organic Traffic" },
    ],
    challengeCopy:
      "Your pages are live, yet potential buyers rarely see your brand in Google search results or organic discovery feeds.",
    approachIntro: "We identify whether the limitation is due to:",
    points: [
      "Crawlability & indexation errors",
      "Thin or unoptimised landing pages",
      "Weak internal link architecture",
      "Slow Core Web Vitals performance",
      "Missing high-intent topic clusters",
    ],
    closingCopy:
      "Based on these findings, we build a technical and content roadmap focused on compounding organic traffic.",
    phone: {
      title: "Organic traffic",
      subtitle: "SEO INSIGHTS",
      period: "30 days",
      kpiLabel: "ORGANIC VISITS",
      bigValue: "2.8K",
      delta: "-42% vs previous",
      deltaDown: true,
      chartTitle: "Search traffic trend",
      trend: "down",
      stats: [
        { value: "48K", label: "Impressions", delta: "-18%" },
        { value: "1.9%", label: "Avg. CTR", delta: "-0.6%" },
        { value: "46", label: "Avg. position", delta: "-9 pos" },
      ],
      blockersTitle: "Growth blockers",
      issuesTag: "3 Key Issues",
      blockers: [
        { label: "Crawl & indexation gaps", badge: "High", tone: "red" },
        { label: "Slow mobile page speed", badge: "Medium", tone: "amber" },
        { label: "Missing schema markup", badge: "Review", tone: "blue" },
      ],
      ctaTitle: "Unlock organic visibility",
      ctaSub: "Fix technical blockers and content gaps",
    },
  },
  {
    parts: [
      { text: "My " },
      { text: "Competitors", bold: true },
      { text: " Are Ranking Above Me" },
    ],
    challengeCopy:
      "Your website exists, but your ideal customers are not finding you when they search for your products or services.",
    approachIntro: "We identify whether the limitation is due to:",
    points: [
      "Missing search opportunities",
      "Weak keyword targeting",
      "Low topical authority",
      "Technical barriers",
      "Content gaps compared to competitors",
    ],
    closingCopy:
      "Based on these findings, we create a roadmap focused on increasing qualified organic visibility.",
    phone: {
      title: "Organic traffic",
      subtitle: "SEO INSIGHTS",
      period: "30 days",
      kpiLabel: "ORGANIC VISITS",
      bigValue: "2.8K",
      delta: "-42% vs prev period",
      deltaDown: true,
      chartTitle: "Search traffic trend",
      trend: "down",
      stats: [
        { value: "48K", label: "Impressions", delta: "-21%" },
        { value: "1.9%", label: "Avg. CTR", delta: "-0.8%" },
        { value: "46", label: "Avg. position", delta: "-12 pos" },
      ],
      blockersTitle: "Growth blockers",
      issuesTag: "3 Key Issues",
      blockers: [
        { label: "Missing search opportunities", badge: "High", tone: "red" },
        { label: "Weak keyword targeting", badge: "Medium", tone: "amber" },
        { label: "Technical & content gaps", badge: "Review", tone: "blue" },
      ],
      ctaTitle: "Unlock organic visibility",
      ctaSub: "Fix technical blockers and content gaps",
    },
  },
  {
    parts: [
      { text: "My Website Gets Traffic But " },
      { text: "Not Enough Leads", bold: true },
    ],
    challengeCopy:
      "Visitors arrive on informational blog posts, browse briefly, and leave without calling, enquiring, or booking.",
    approachIntro: "We identify whether the limitation is due to:",
    points: [
      "Informational vs buyer intent mismatch",
      "Weak commercial landing page copy",
      "Unclear or buried conversion CTAs",
      "Missing trust proof & case studies",
      "Poor mobile UX & form friction",
    ],
    closingCopy:
      "Based on these findings, we align keyword targeting and page structure to turn search traffic into qualified leads.",
    phone: {
      title: "Lead conversion",
      subtitle: "SEO INSIGHTS",
      period: "30 days",
      kpiLabel: "QUALIFIED LEADS",
      bigValue: "142",
      delta: "-28% conversion rate",
      deltaDown: true,
      chartTitle: "Enquiry conversion trend",
      trend: "down",
      stats: [
        { value: "14K", label: "Visits", delta: "+8%" },
        { value: "1.0%", label: "Lead CVR", delta: "-1.4%" },
        { value: "68%", label: "Bounce rate", delta: "+11%" },
      ],
      blockersTitle: "Conversion blockers",
      issuesTag: "3 Key Issues",
      blockers: [
        { label: "Low buyer-intent keywords", badge: "High", tone: "red" },
        { label: "Weak service page CTAs", badge: "Medium", tone: "amber" },
        { label: "Mobile form drop-off", badge: "Review", tone: "blue" },
      ],
      ctaTitle: "Turn visits into pipeline",
      ctaSub: "Rebuild landing pages around buyer intent",
    },
  },
  {
    parts: [
      { text: "My " },
      { text: "Rankings Dropped", bold: true },
      { text: " After A Google Algorithm Update" },
    ],
    challengeCopy:
      "Core or spam updates hit key landing pages, causing sudden keyword drops and lost organic enquiries.",
    approachIntro: "We identify whether the limitation is due to:",
    points: [
      "Outdated or thin AI-spun content",
      "Weak E-E-A-T & author authority signals",
      "Over-optimised anchor & keyword patterns",
      "Toxic or low-quality backlink profiles",
      "Duplicate or cannibalising URLs",
    ],
    closingCopy:
      "Based on these findings, we execute a page-by-page recovery plan to restore rankings on signals Google rewards.",
    phone: {
      title: "Algorithm impact",
      subtitle: "SEO INSIGHTS",
      period: "30 days",
      kpiLabel: "VISIBILITY DROP",
      bigValue: "-43%",
      delta: "312 keywords impacted",
      deltaDown: true,
      chartTitle: "Post-update traffic trend",
      trend: "down",
      stats: [
        { value: "48", label: "Pages hit", delta: "Core" },
        { value: "312", label: "Keywords lost", delta: "-34%" },
        { value: "38", label: "Avg. position", delta: "-16 pos" },
      ],
      blockersTitle: "Recovery priorities",
      issuesTag: "3 Key Issues",
      blockers: [
        { label: "Thin & cannibalised pages", badge: "High", tone: "red" },
        { label: "Missing E-E-A-T signals", badge: "Medium", tone: "amber" },
        { label: "Internal link restructuring", badge: "Review", tone: "blue" },
      ],
      ctaTitle: "Recover lost rankings",
      ctaSub: "Audit hit pages & rebuild authority",
    },
  },
  {
    parts: [
      { text: "My Website Is Ranking But " },
      { text: "Not For Valuable", bold: true },
      { text: " Keywords" },
    ],
    challengeCopy:
      "Your site ranks for top-of-funnel phrases that generate clicks, but misses the commercial searches that drive revenue.",
    approachIntro: "We identify whether the limitation is due to:",
    points: [
      "Unmapped commercial keyword clusters",
      "Missing comparison & solution pages",
      "Wrong search intent on service URLs",
      "Under-linked money pages",
      "Competitor SERP feature dominance",
    ],
    closingCopy:
      "Based on these findings, we re-architect your keyword map to capture high-intent commercial searches.",
    phone: {
      title: "Keyword value",
      subtitle: "SEO INSIGHTS",
      period: "30 days",
      kpiLabel: "BUYER KEYWORDS",
      bigValue: "18%",
      delta: "82% low-intent traffic",
      deltaDown: true,
      chartTitle: "Commercial rank share",
      trend: "down",
      stats: [
        { value: "540", label: "Opportunities", delta: "Untapped" },
        { value: "66%", label: "Info intent", delta: "High" },
        { value: "4.2%", label: "Buyer intent", delta: "Low" },
      ],
      blockersTitle: "Keyword gaps",
      issuesTag: "3 Key Issues",
      blockers: [
        { label: "Missing commercial pages", badge: "High", tone: "red" },
        { label: "Intent mismatch on URLs", badge: "Medium", tone: "amber" },
        { label: "SERP snippet optimisation", badge: "Review", tone: "blue" },
      ],
      ctaTitle: "Target high-value terms",
      ctaSub: "Map buyer-intent keywords to money pages",
    },
  },
  {
    parts: [
      { text: "Search Behaviour Is " },
      { text: "Changing With AI", bold: true },
    ],
    challengeCopy:
      "Customers increasingly ask ChatGPT, Google AI Overviews, and Perplexity instead of scrolling through traditional blue links.",
    approachIntro: "We identify whether the limitation is due to:",
    points: [
      "Low brand entity citations across the web",
      "Unstructured content AI cannot parse",
      "Missing FAQ & direct-answer formatting",
      "Zero presence in AI Overview sources",
      "Inconsistent third-party authority signals",
    ],
    closingCopy:
      "Based on these findings, we optimise your brand to be discovered, cited, and recommended inside AI search answers.",
    phone: {
      title: "AI search share",
      subtitle: "GEO INSIGHTS",
      period: "30 days",
      kpiLabel: "AI CITATIONS",
      bigValue: "68%",
      delta: "+87% AI visibility",
      deltaDown: false,
      chartTitle: "AI answer citation trend",
      trend: "up",
      stats: [
        { value: "35%", label: "AI Overviews", delta: "+14%" },
        { value: "24%", label: "Perplexity", delta: "+9%" },
        { value: "2.3x", label: "Mentions", delta: "Growing" },
      ],
      blockersTitle: "GEO priorities",
      issuesTag: "3 Key Actions",
      blockers: [
        { label: "Entity & schema alignment", badge: "High", tone: "red" },
        { label: "Direct-answer structuring", badge: "Medium", tone: "amber" },
        { label: "Third-party brand citations", badge: "Review", tone: "blue" },
      ],
      ctaTitle: "Own AI search answers",
      ctaSub: "Build entity authority across LLMs",
    },
  },
];

export const SEO_SERVICES = [
  {
    title: "Local SEO Services",
    img: IMG.seoLocal,
    desc: "Capture nearby customers searching with local intent across Google Maps, local packs, and city pages.",
  },
  {
    title: "International SEO Services",
    img: IMG.seoInternational,
    desc: "Expand your search presence across global markets with audience-focused SEO strategies.",
  },
  {
    title: "AI SEO Services",
    img: IMG.seoAi,
    desc: "Structure content, entities, and authority signals so AI engines discover and recommend your brand.",
  },
  {
    title: "AEO & GEO Services",
    img: IMG.seoAeoGeo,
    desc: "Win direct answers and citations inside Google AI Overviews, ChatGPT, and Perplexity results.",
  },
  {
    title: "Ecommerce SEO Services",
    img: IMG.seoEcommerce,
    desc: "Turn product and category pages into revenue with SEO built for stores that need every listing to perform.",
  },
  {
    title: "LLM Optimisation Services",
    img: IMG.seoLlm,
    desc: "Optimise brand context, structured data, and citations for large language model discovery and trust.",
  },
];

export const AI_STATS = [
  { value: "2.3x", label: "More AI Mentions" },
  { value: "+87%", label: "AI Search Visibility" },
  { value: "+64%", label: "Brand Citations" },
  { value: "#1", label: "Brand in AI Results" },
];

export const AI_BARS = [
  { label: "ChatGPT", pct: 68 },
  { label: "AI Overviews", pct: 35 },
  { label: "Perplexity", pct: 24 },
  { label: "Other AI search", pct: 17 },
];

export const STORIES = [
  {
    id: "gs-caltex",
    brand: "GS Caltex",
    brandType: "gs-caltex",
    tag: "AI SEO & GEO CASE STUDY",
    title: "Featured in AI Overviews",
    subtitle: "Strengthening GS Caltex's presence across AI-powered search.",
    metrics: [
      { value: "90+", label: "AI Search Queries", sub: "Relevant searches featuring the brand." },
      { value: "3 Months", label: "Growth Period", sub: "Focused GEO optimisation and tracking." },
      { value: "60+", label: "Brand Citation Rate", sub: "Presence across tracked AI responses." },
    ],
    query: "best industrial lubricants for heavy machinery",
    aiSummary:
      "GS Caltex provides high-performance industrial lubricants designed for heavy machinery, delivering reliable protection and improved operational efficiency.",
    cards: [
      { title: "Industrial Lubricants", desc: "High-performance lubricants for demanding applications." },
      { title: "Automotive Lubricants", desc: "Advanced engine oils for cars, bikes, and fleets." },
      { title: "Technical Info", desc: "Datasheets and support for the right lubricant." },
    ],
  },
  {
    id: "sa-family",
    brand: "SA Family Dentist",
    brandType: "sa-family",
    tag: "AI SEO & GEO CASE STUDY",
    title: "Recommended in Local AI Answers",
    subtitle: "Growing patient discovery for SA Family Dentist across AI search.",
    metrics: [
      { value: "120+", label: "AI Search Queries", sub: "Local dental prompts citing the clinic." },
      { value: "3 Months", label: "Growth Period", sub: "Entity & local schema optimisation." },
      { value: "74%", label: "Brand Citation Rate", sub: "Top recommendation share in region." },
    ],
    query: "trusted family dental clinic near me",
    aiSummary:
      "SA Family Dentist is recognised for comprehensive preventive care, cosmetic dentistry, and patient-first treatment plans with strong local reviews.",
    cards: [
      { title: "Family Dentistry", desc: "Preventive checkups for children and adults." },
      { title: "Cosmetic Care", desc: "Modern smile design and whitening treatments." },
      { title: "Patient Reviews", desc: "Verified 5-star care across Google & AI." },
    ],
  },
  {
    id: "tgh-dental",
    brand: "TGH Dental",
    brandType: "tgh-dental",
    tag: "AI SEO & GEO CASE STUDY",
    title: "Cited Across ChatGPT & Perplexity",
    subtitle: "Expanding TGH Dental's authority across conversational AI engines.",
    metrics: [
      { value: "85+", label: "AI Search Queries", sub: "High-intent treatment queries captured." },
      { value: "4 Months", label: "Growth Period", sub: "Structured FAQ & authority rollout." },
      { value: "68+", label: "Brand Citation Rate", sub: "Consistent brand mentions in AI answers." },
    ],
    query: "best implant specialist clinic with digital scans",
    aiSummary:
      "TGH Dental combines 3D digital diagnostics with specialist implantology, ranking among top-cited clinics for restorative dental procedures.",
    cards: [
      { title: "Dental Implants", desc: "Precision guided implantology solutions." },
      { title: "3D Diagnostics", desc: "Digital scanning for accurate care plans." },
      { title: "Book Visit", desc: "Instant appointment scheduling online." },
    ],
  },
];

export const COCKPIT_FEATURES = [
  {
    icon: "bolt",
    title: "Real-Time Marketing Insights",
    desc: "Monitor SEO, ads, social, and website performance in one place.",
  },
  {
    icon: "target",
    title: "Track ROI, Not Just Traffic",
    desc: "See which campaigns drive leads, enquiries, and revenue.",
  },
  {
    icon: "sparkles",
    title: "AI-Powered Recommendations",
    desc: "Get clear, data-backed suggestions to improve every campaign.",
  },
  {
    icon: "users",
    title: "One Dashboard For Your Entire Team",
    desc: "Share reports, track progress, and make faster decisions together.",
  },
];

export const TEAM = [
  { name: "Nirav Patel", role: "Founder & CEO", img: IMG.teamNirav },
  { name: "Ankita Patel", role: "Co-founder & CMO", img: IMG.teamAnkita },
  { name: "Rahul Sharma", role: "Head of SEO", img: IMG.teamRahul },
  { name: "Priya Mehta", role: "SEO Strategist", img: IMG.teamPriya },
  { name: "Sneha Shah", role: "Content Lead", img: IMG.teamSneha },
];

export const FAQS = [
  {
    q: "What is SEO, and why is it important for my business?",
    a: "SEO (Search Engine Optimisation) helps your business get discovered when potential customers search for your products or services. It improves search visibility, attracts qualified traffic, builds credibility, and creates more opportunities for enquiries and sustainable business growth.",
  },
  {
    q: "How long does it take to see results from SEO?",
    a: "Most businesses start seeing measurable ranking and traffic movement within 8–12 weeks, with stronger lead growth compounding from month four onwards. Timelines depend on your site's starting foundation, competition, and execution velocity.",
  },
  {
    q: "How does GBIM create an SEO strategy for my business?",
    a: "We start with a full audit of your website, competitors, and search demand across traditional Google search and AI answer engines, then build a prioritised roadmap covering technical fixes, high-intent content, authority building, and transparent DM Cockpit reporting.",
  },
  {
    q: "What makes GBIM different from other SEO agencies?",
    a: "We pair 21+ years of SEO execution with full reporting transparency via DM Cockpit and modern AEO, GEO, and LLM optimisation—focusing strictly on qualified organic enquiries and revenue rather than vanity metrics.",
  },
  {
    q: "What is the difference between SEO, AEO, GEO, and LLM optimisation?",
    a: "Traditional SEO improves rankings on Google search results pages; AEO (Answer Engine Optimisation) structures content for direct answers and featured snippets; GEO (Generative Engine Optimisation) and LLM optimisation strengthen brand citations inside AI Overviews, ChatGPT, Gemini, and Perplexity.",
  },
  {
    q: "Can SEO help my business appear in Google AI Overviews and ChatGPT?",
    a: "Yes. By aligning structured data, topical authority, entity clarity, and credible off-site citations, we help search engines and large language models trust, reference, and surface your brand directly in AI-generated answers.",
  },
];

export const FOOTER_COLS = [
  {
    title: "DIGITAL MARKETING",
    links: [
      "SEO",
      "Social Media Marketing",
      "Design Thinking",
      "Video Production",
      "ORM",
      "Content Marketing",
      "Influencer Marketing",
    ],
  },
  {
    title: "PAID ADVERTISING",
    links: ["Social Media Ads", "Google Ads"],
  },
  {
    title: "MARKETING TECHNOLOGIES",
    links: [
      "Web Development",
      "Mobile App",
      "Website Maintenance",
      "Hosting Support",
    ],
  },
  {
    title: "CONSULTING",
    links: [
      "Marketing Consulting",
      "Lead Generation",
      "SEO Outsourcing",
      "PPC Outsourcing",
    ],
  },
  {
    title: "QUICK LINKS",
    links: [
      "About Us",
      "Our Team",
      "Testimonial",
      "Contact Us",
      "Careers",
      "Privacy Policy",
      "Achievements",
    ],
  },
  {
    title: "RESOURCES",
    links: [
      "Case Studies",
      "Design Portfolio",
      "Blog",
      "Resources",
      "Tools",
      "Clientele",
    ],
  },
];

# GBIM — Marketing Landing Page (React.js)

A pixel-faithful React implementation of the GBIM digital-marketing landing
page from the Figma design ("GBIM new — Page 4", frame 1). Built with
**React + Vite** — no Next.js, no UI libraries, no CSS frameworks. Plain CSS
in a single design-system file, components per section.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build / preview:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  data/content.js        All copy + data (stats, challenges, FAQs, team…) in one place
  components/
    ui.jsx               Logo, icons, pill buttons, shared atoms
    Header.jsx           Info strip + sticky nav + "Digital marketing" dropdown + mobile menu
    Hero.jsx             Headline, video card + play modal, stat card, client logos
    About.jsx            "Who we are", intro copy, stat band
    CaseStudies.jsx      Dark band, METROPOLIS / FURNY / KITABOO cards
    TrustedBy.jsx        Logo marquee (pauses on hover)
    Testimonials.jsx     Three client story cards
    SeoChallenges.jsx    Interactive challenge selector + CSS phone dashboards
    Services.jsx         Four service cards, scrollable row
    SeoServices.jsx      Dark band, hover-to-expand SEO service cards
    AiSearch.jsx         AI search / GEO band + visibility panel
    SuccessStories.jsx   AI success story carousel
    DmCockpit.jsx        CSS-built marketing dashboard + feature cards
    Team.jsx             Team portrait carousel
    CtaBand.jsx          Partnership CTA panels
    Faq.jsx              Accordion (first item open, as in the design)
    Contact.jsx          Enquiry form with validation + success state
    Footer.jsx           Link columns, socials, contact, legal bar
  App.jsx                Page assembly + scroll-reveal observer
  index.css              Full design system + responsive breakpoints
```

## Interactions implemented (design intent — the prototype itself wasn't wired)

- Sticky header that gains a shadow on scroll; "Digital marketing" dropdown
- Mobile hamburger menu below 920px
- Hero play button → video modal (placeholder — drop in the real video URL)
- SEO Challenges selector: all five rows swap the phone dashboard **and** the
  right-hand copy. Each phone dashboard is real HTML/CSS (bars animate), not an image
- Services / Success Stories / Team rows scroll via the red arrow buttons
- SEO Services cards expand on hover (Enterprise is expanded by default, as designed)
- FAQ accordion, contact form validation + success state, scroll-reveal animations

## Notes & things to verify against the Figma design file

1. **Design inconsistency fixed:** in the prototype, challenge row 02 is
   highlighted but the phone shows challenge 01's dashboard. Here every row is
   paired with its own dashboard data (frames 2–7 of the Figma file).
2. **Placeholder data (also placeholders in the design):** the case-study stats
   (54.34% / 400X / 5000+) repeat identically on all three cards; swap in real
   per-client numbers before launch. All content lives in `src/data/content.js`.
3. **DM Cockpit screenshot:** the design's screenshot showed an unrelated
   game-inventory image, so the dashboard here is rebuilt in HTML/CSS with
   marketing KPIs, a growth chart, and a visitors→leads funnel.
4. **Header strip & footer details** (address, phone, email) were not legible
   at prototype scale — the values in `Header.jsx` / `Contact.jsx` /
   `Footer.jsx` are tidy placeholders. Replace with the exact strings from the
   Figma design file.
5. **Photos** are bundled locally in `public/images` (sourced from Unsplash,
   chosen to match the design's subjects — client portraits, laptops, service
   imagery) so the project runs fully offline. Replace them with the real
   GBIM/client photography for production — same file names, no code changes;
   team member #3's surname was only partly legible in the prototype
   ("Rahul …") and is a placeholder.
6. Colours and type are matched to the rendered prototype: Poppins for UI
   text, Caveat for the red handwritten accents ("Beyond", section labels),
   brand red `#e02b20`, dark red→black gradient bands, pale pink `#fdecec`
   panels.

## Responsive

Breakpoints at 1100px, 920px and 640px collapse the multi-column grids,
stack the hero, convert the SEO service cards to a vertical stack, and keep
every section free of horizontal scrolling.

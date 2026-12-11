# Ravique: product landing page (frontend)

React + TypeScript + Vite + Tailwind CSS, with Framer Motion, GSAP and Lucide icons.
This is the public landing page for https://ravique.net only. It contains no admin dashboard, login or backend.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview
```

## Structure

```
src/
  App.tsx                 page assembly
  index.css               Tailwind layers, panels, buttons, keyframes
  data/content.ts         ALL copy, nav, plans, FAQs, offices, footer links, SITE settings
  sections/               one file per page section
  components/
    layout/               Header, Footer, CookieBanner, BackToTop, ScrollProgress
    ui/                   Button, Reveal, Counter, SectionHeading, Panel, Logo
    visuals/              GatewayHero (hero diagram), DashboardMock, Charts, TechArt
  hooks/useActiveSection.ts
  lib/gsap.ts             GSAP + ScrollTrigger registration
```

## Things to fill in

| What | Where |
| --- | --- |
| Real prices | `PRICE_PLACEHOLDER` and `PLANS` in `src/data/content.ts` (currently `$XX`) |
| Founder photograph | put the file in `public/` and set `SITE.founderPhoto` in `src/data/content.ts`. Without it a neutral monogram is shown |
| Social profile URLs | `SOCIALS` in `src/data/content.ts` (currently `#`) |
| Legal pages | `Privacy Policy`, `Terms & Conditions`, `Cookie Policy` links in `FOOTER_COLUMNS` |
| Contact form delivery | copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to a form service URL (Formspree, Getform or your own API). Until then the form validates and tells the visitor it is not connected |
| Google Maps | the two office cards use a map placeholder that links to Google Maps. Replace with an embed when ready |
| Official NVIDIA logos | the technology cards use original abstract graphics. Add official logos only from NVIDIA brand assets, following their usage guidelines |
| Open Graph image | `public/og-image.svg` is a simple placeholder. Many networks need a PNG, so export a 1200x630 PNG and update the `og:image` URL in `index.html` |
| Legal footer links, email | no email address is shown anywhere because none was supplied |

## Notes

- The NVIDIA section carries the required disclaimer in a visible callout. The architecture section states that the product is an administration layer, not an inference proxy.
- All dashboard and chart numbers are demonstration data and are labelled as such.
- The cookie banner stores a choice in `localStorage` (`ravique-cookie-consent`). Call `hasAnalyticsConsent()` from `CookieBanner.tsx` before loading any optional analytics. Close hides the banner for the visit without recording a choice.
- Animations respect `prefers-reduced-motion`.

# GISM — Music is Your Life

Single-page marketing site for **GISM**, built with React (functional components + hooks) and styled entirely with Tailwind CSS utility classes (no custom CSS files). Designed to collect event and course registrations for people who want to learn singing.

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Structure

```
index.html               # SEO meta, Google Fonts (Inter + Manrope), Tailwind CDN + theme config
src/
  main.jsx               # React entry
  App.jsx                # Page composition
  data.js                # Shared brand data (YouTube URL, nav links)
  hooks/
    useInView.js         # IntersectionObserver hook (scroll reveals / counters)
    useCountUp.js        # Eased count-up animation (reduced-motion aware)
  components/
    Icons.jsx            # Inline SVG icon set
    Button.jsx           # Polymorphic button/link with variants
    Reveal.jsx           # Scroll-reveal wrapper
    SectionHeading.jsx   # Consistent section header
    Navbar.jsx           # Frosted-glass sticky nav + mobile menu
    Hero.jsx             # Above-the-fold hero + trial-class glass card
    Stats.jsx            # Animated counters
    Services.jsx         # Singing course cards
    Gallery.jsx          # Student moments portfolio grid
    CtaBanner.jsx        # Mid-page conversion banner
    Team.jsx             # Mentor introductions
    Pricing.jsx          # Pricing table
    Contact.jsx          # Registration form + contact info
    Footer.jsx           # Footer with repeated CTA
```

## Theming

Colors, fonts, radii and shadows are defined once in the inline `tailwind.config` inside `index.html`:

- `ink` `#0A2540` (primary), `lagoon` `#7FD1C9` (accent), `mist` `#F2F8F8` (base), plus warm `sand` earth-tone support
- `font-heading` → Inter, `font-body` → Manrope

Note: Tailwind loads via the Play CDN for zero-config simplicity. For a larger production deployment you can switch to a Tailwind build step — the class names stay identical.

## Deployment

The site auto-deploys to **GitHub Pages** on every push to `main` (workflow: `.github/workflows/deploy.yml`).

- Live URL: https://rosalam0728.github.io/mywebpage/
- First-time setup: if the workflow fails because Pages isn't enabled, go to the repo on GitHub → *Settings → Pages → Build and deployment → Source* and pick **GitHub Actions**, then re-run the workflow.

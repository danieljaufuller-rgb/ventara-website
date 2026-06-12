# Ventara — Website Concept

Homepage concept for Ventara, a technology procurement company servicing the Australian region.
Built from `ventara_website_design_brief-fable.md` (v5.0, June 2026).

## Stack

Vanilla HTML / CSS / JS — no build step, no dependencies.

- `index.html` — single-page homepage (all 10 sections from the brief)
- `css/style.css` — design system: white foundation, ink/charcoal, indigo→cyan accents, Sora + Inter
- `js/main.js` — hero particle dot-wave canvas, scroll reveals, marquee, nav
- `favicon.svg` — gradient V mark

## Hosting

Deployed to Cloudflare Pages (staging preview in Zero Dawn Consulting's account).
No build command; output directory is the repo root.

## Notes

- Hero is generative code art (canvas particle wave). Section imagery is AI-generated (Cloudflare Workers AI, FLUX-1-schnell) — no stock photography, no licensing constraints.
- Vendor logos are rendered as styled wordmarks; swap for licensed vector logos before production.
- Contact actions are `mailto:`/`tel:` links pending a forms decision.

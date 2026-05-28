# Closer — Landing Page

> Your AI sales rep that never sleeps.

A demo SaaS landing page for **Closer.ai**, a fictional AI-powered sales agent product. Built from scratch — hand-coded HTML, CSS, and vanilla JavaScript. No frameworks. No build step. No templates.

**Live:** [closer-ai.vercel.app](https://closer-ai.vercel.app) *(deployed via Vercel)*

---

## The brief

Most SaaS landings in 2026 look identical: dark mode, Inter, purple-pink gradients, a "Trusted by" row of generic logos. They blur into one another.

The goal here was the opposite — a landing page that looks like nothing else in the category, while still selling the product clearly.

**Aesthetic direction:** financial newspaper meets modern AI. Cream paper, deep ink, oxblood accents. Instrument Serif italics where most sites would use a sans-serif. A live ticker. An "Operations Desk" widget that updates in real time. Pull quotes, classifieds-style pricing, Q&A in the voice of a magazine interview.

The result is recognisably a SaaS landing — masthead, hero, features, how it works, social proof, pricing, FAQ, CTA, footer — but it doesn't look like one. That's the point.

---

## Stack

- **HTML5** — semantic, accessible
- **CSS** — custom properties, modern layout (grid, clamp, container queries-ready)
- **Vanilla JS** — animated counter, live event feed, ticker animation
- **Google Fonts** — Instrument Serif, Geist, JetBrains Mono
- **Zero dependencies** — no Tailwind, no React, no build tools
- **Hosting** — Vercel (auto-deploy on push)

The whole site is three files: `index.html`, `styles.css`, `main.js`. Under 30KB gzipped, no JavaScript framework, no runtime CSS.

---

## Highlights

- **Live "Operations Desk" widget** in the hero — a fictional dashboard feed that ticks every few seconds with new AI activity (LEAD qualified, BOOKED meeting, follow-ups sent). Built in vanilla JS, randomised templates, organic-feeling pacing.
- **Editorial ticker** at the top of the page — animated horizontally, soft fades on both edges, JetBrains Mono.
- **Custom dashboard mockup** in the "centerfold" section — built entirely in HTML/CSS, no images. Includes pipeline table with BANT scores, today's calendar with a "Now" indicator, sidebar nav with usage meter.
- **Editorial annotations** — pointer lines drawn from the dashboard to italic-serif callouts ("Calendar — handled. *You just show up.*"), in the style of a magazine product feature.
- **Newspaper rules** — 3px double-borders, dashed lead-dividers between rows, classic editorial typography.
- **Responsive** — single-column layout below 980px, simplified masthead, stacked dashboard on mobile.

---

## Design system

| Token | Value |
|-------|-------|
| Background | `#F4EFE3` (cream paper) |
| Ink | `#161310` (deep) |
| Accent — oxblood red | `#8E2718` |
| Accent — vintage gold | `#B0884A` |
| Display type | Instrument Serif (italic) |
| Body type | Geist |
| Mono / data | JetBrains Mono |

Full tokens in [`styles.css`](styles.css) under `:root`.

---

## Local development

Clone, open, edit:

```bash
git clone https://github.com/KlaosY/closer-ai-landing.git
cd closer-ai-landing
open index.html
```

That's it. No `npm install`, no dev server required.

For live reload, any static server works:

```bash
python3 -m http.server 8000
# or
npx serve .
```

---

## About

Designed and built by **[Klaos](https://github.com/KlaosY)** as a portfolio demo project. Available for freelance work on landing pages, SaaS marketing sites, and brand systems.

- 📨 [klaossy@gmail.com](mailto:klaossy@gmail.com)
- 🐙 [github.com/KlaosY](https://github.com/KlaosY)

---

## License

Code: [MIT](LICENSE) — feel free to learn from it, fork it, remix it. The aesthetic, copy, and brand "Closer" are demo content for this portfolio piece; please don't pass them off as your own work.

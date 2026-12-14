# Diep Le — Personal Portfolio

> **AI Business Analyst, System Designer & AI-Powered Developer**  
> Modern Swiss Editorial & Bento Studio personal portfolio built with pure static HTML5, CSS3, and Vanilla JavaScript (ES6+) — engineered for zero-dependency deployment on **GitHub Pages**.

- **Live Portfolio:** `https://diepr33r.github.io/` *(update after enabling GitHub Pages)*
- **Fiverr Profile:** https://www.fiverr.com/dieple24022
- **GitHub:** https://github.com/diepr33r
- **Contact:** `dle69669@gmail.com`

---

## Highlights

- **Modern Swiss Editorial & Bento Studio UI:** Crisp Light-first palette (`#FAFAFA` / `#FFFFFF` / Cobalt `#2563EB`) with persisted **Light / Dark Mode** (`[data-theme="dark"]`) and FOUC prevention.
- **Full Bilingual Support (`EN / VI`):** English by default for international clients and recruiters, with instant Vietnamese toggle synchronized across all 145 translation keys, Bento preview states, and project drawers.
- **Interactive Modules:**
  - **Hero Capability Bento (2×2)** with live synchronized preview bar.
  - **Selected Projects Grid** with category filtering (`All`, `Software & Systems`, `AI & Visuals`), responsive 2×2 / full-width filter layouts, and adaptive **Architectural Blueprint SVGs**.
  - **Interactive Before / After Comparison Slider** (mouse, touch, and keyboard accessible) for commercial AI product visuals.
  - **Slide-over Project Detail Drawer** (right panel on Desktop, native Bottom Sheet on Mobile).
  - **One-click Copy Email** with toast feedback and centralized Fiverr Gig / optional asset configuration in `script.js`.
- **Accessibility & Performance:** WCAG AA+ text contrast in both themes, `>= 44×44px` mobile touch targets, `prefers-reduced-motion` support, `0` external JS frameworks, and `0` console/network errors.

---

## Tech Stack

- **Markup:** Semantic HTML5 (`index.html`) + Open Graph / Twitter Card metadata + SVG Favicon
- **Styling:** Modern CSS3 (`style.css`) — CSS Custom Properties, Grid/Flexbox Bento layouts, responsive breakpoints
- **Interactivity:** Vanilla JavaScript ES6+ (`script.js`) — I18N dictionary, theme persistence, IntersectionObserver scroll reveal, slider & drawer controls
- **Typography:** `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono` (Google Fonts)

---

## Project Structure

```text
.
├── index.html            # Semantic structure, Blueprint SVGs, SEO & OG metadata
├── style.css             # Design tokens (Light/Dark), Bento Studio layout & responsive rules
├── script.js             # I18N (EN/VI), theme switcher, filters, slider, drawer & asset config
├── assets/
│   ├── favicon.svg       # Minimal Swiss Studio DL monogram favicon
│   └── og-preview.png    # 1200x630 Open Graph / social sharing preview card
├── .gitignore            # Excludes OS, editor, and local workspace artifacts
└── README.md             # Project documentation
```

---

## Local Preview

Open `index.html` directly or run any static HTTP server from the project root:

```powershell
python -m http.server 5500
# Visit http://localhost:5500
```

## Deploying to GitHub Pages

1. Push the `main` branch to a GitHub repository (`diepr33r.github.io` for a root user site, or `portfolio` for a project subpath site).
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to `Deploy from a branch`, choose **`main`** and **`/ (root)`**, then click **Save**.

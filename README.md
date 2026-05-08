# 🌐 Responsive Website

A production-grade, fully responsive website built with **vanilla HTML5, CSS3, and JavaScript** — no frameworks, no build tools required. Featuring a dark editorial aesthetic, scroll-driven animations, and a mobile-first layout that works beautifully across all screen sizes.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

---

## ✨ Features

- **Fully Responsive** — mobile-first design with breakpoints at 640px and 900px
- **Scroll Animations** — `IntersectionObserver`-powered staggered reveal effects
- **Sticky Navigation** — transparent-to-frosted-glass on scroll, mobile hamburger menu
- **Contact Form** — client-side validation with async submit feedback
- **Zero Dependencies** — pure HTML/CSS/JS, no npm, no bundler
- **Accessible** — semantic HTML5, ARIA labels, focus-visible styles, keyboard nav
- **Performance** — no render-blocking scripts, optimised fonts via `preconnect`
- **SEO-Ready** — meta description, structured headings, canonical-friendly markup

---

## 📸 Preview

```
┌─────────────────────────────────┐
│  NAV       Folio.    About Work │
├─────────────────────────────────┤
│                                 │
│  Creative Studio                │
│  We build digital experiences   │
│  [View Work]  [Get in touch]    │
│                                 │
├──── About ──────────────────────┤
│  80+ Projects  40+ Clients  5★  │
├──── Work Grid ──────────────────┤
│  [Card 01]    [Card 02]         │
│  [Card 03]    [Card 04]         │
├──── Services ───────────────────┤
│  01 UX & Product Design         │
│  02 Web Development             │
├──── Contact ────────────────────┤
│  [Name]  [Email]                │
│  [Message textarea]             │
│  [Send Message]                 │
└─────────────────────────────────┘
```

---

## 🗂 Project Structure

```
responsive-website/
├── index.html              # Main HTML document
├── css/
│   └── style.css           # All styles (reset, components, responsive)
├── js/
│   └── main.js             # Navigation, scroll reveal, form logic
├── assets/
│   └── images/             # Image assets (add yours here)
├── docs/
│   ├── ARCHITECTURE.md     # Design decisions & component breakdown
│   └── DEPLOYMENT.md       # Hosting & deployment guide
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── workflows/
│   │   └── ci.yml          # GitHub Actions: HTML/CSS validation
│   └── PULL_REQUEST_TEMPLATE.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── LICENSE
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

No build tools required. You only need:
- A modern web browser
- Optionally, a local dev server (for live reload)

### Run Locally

**Option 1 — Open directly**
```bash
git clone https://github.com/your-username/responsive-website.git
cd responsive-website
open index.html          # macOS
# or: start index.html   # Windows
```

**Option 2 — Live server (recommended)**
```bash
# Using VS Code extension: Live Server (ritwickdey.LiveServer)
# Right-click index.html → "Open with Live Server"

# Or using Python
python -m http.server 3000
# → open http://localhost:3000

# Or using Node.js
npx serve .
# → open http://localhost:3000
```

---

## 🎨 Customisation

### Colours
All design tokens live in `css/style.css` under `:root`:

```css
:root {
  --bg:      #0a0a0f;   /* Page background      */
  --accent:  #d4f040;   /* Primary accent colour */
  --accent2: #7c6af7;   /* Secondary accent      */
  --text:    #f0f0f4;   /* Body text             */
  --muted:   #8888a0;   /* Subdued text          */
}
```

### Fonts
Loaded from Google Fonts in `index.html`. Replace `Syne` (display) and `DM Sans` (body) with any fonts you prefer.

### Sections
Each section is self-contained with a clearly commented block in both `index.html` and `style.css`. Add, remove, or reorder sections freely.

---

## 🌍 Deployment

| Platform | Steps |
|----------|-------|
| **GitHub Pages** | Settings → Pages → Branch: `main` / root → Save |
| **Netlify** | Drag & drop the project folder on [netlify.com/drop](https://app.netlify.com/drop) |
| **Vercel** | `npx vercel` in the project root |
| **Cloudflare Pages** | Connect repo → build command: _(none)_ → output dir: `/` |

See [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) for full instructions.

---

## 🧪 Validation

HTML and CSS are validated in CI via GitHub Actions on every push. Run locally with:

```bash
# HTML validation
npx html-validate index.html

# CSS linting
npx stylelint "css/**/*.css"
```

---

## ♿ Accessibility

- Semantic HTML5 landmarks (`<nav>`, `<main>`, `<section>`, `<footer>`)
- `aria-label` on interactive icon buttons
- `:focus-visible` styles for keyboard navigation
- Colour contrast ratios meet WCAG 2.1 AA minimum

---

## 🤝 Contributing

Contributions are welcome! Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) before opening a pull request.

1. Fork the repo
2. Create your branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push: `git push origin feat/your-feature`
5. Open a Pull Request

---

## 📋 Changelog

See [`CHANGELOG.md`](./CHANGELOG.md) for a full history of changes.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for details.

---

## 🙏 Acknowledgements

- Fonts: [Google Fonts](https://fonts.google.com) — Syne & DM Sans
- Inspiration: [Awwwards](https://www.awwwards.com), [Dribbble](https://dribbble.com)
- Icons: [Heroicons](https://heroicons.com) (if used)

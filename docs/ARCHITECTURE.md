# Architecture & Design Decisions

This document explains the structural decisions, component breakdown, and design philosophy behind the responsive website.

---

## Philosophy

**No dependencies.** The site is intentionally dependency-free — no frameworks, no build tools, no bundler. This keeps the repository approachable for contributors of all levels and ensures maximum longevity and portability.

---

## File Layout

| File | Role |
|------|------|
| `index.html` | Single-page document; all sections live here |
| `css/style.css` | All styles in one file, organised by component |
| `js/main.js` | All interactive behaviour; no modules needed at this scale |

---

## CSS Architecture

### Design Tokens (`:root`)
All colours, font stacks, border-radii, and transition easings are defined as CSS custom properties. Never hardcode values in component rules — always reference a token.

### Naming Convention
BEM-inspired, using `__` for elements and `--` for modifiers:
```
.work-card              (block)
.work-card__thumb       (element)
.work-card__thumb--a    (modifier)
```

### Responsive Strategy
Mobile-first. Default styles target small screens; `min-width` media queries progressively enhance for wider viewports.

**Breakpoints:**
| Name | Width | Target |
|------|-------|--------|
| `sm` | 640px | Tablets (portrait) |
| `md` | 900px | Tablets (landscape), small desktops |

### Scroll Reveal
`.reveal` elements start hidden (`opacity: 0; transform: translateY(32px)`). The `IntersectionObserver` in `main.js` adds `.visible` when the element enters the viewport, triggering the CSS transition. Sibling elements receive staggered `transition-delay` values for a cascade effect.

---

## JavaScript Architecture

`main.js` is split into four clearly commented sections:

1. **NAV** — scroll class toggle, mobile menu open/close
2. **SCROLL REVEAL** — `IntersectionObserver` setup and stagger logic
3. **CONTACT FORM** — client-side validation + async submission simulation
4. **UTILITIES** — footer year, smooth scroll polyfill

All DOM queries are cached at module load time. Event listeners use `{ passive: true }` where applicable for scroll performance.

---

## Sections

| Section | Component class | Notes |
|---------|----------------|-------|
| Navigation | `.nav` | Fixed position, transparent → `scrolled` |
| Hero | `.hero` | Full-viewport, large editorial type |
| About | `.about` | 2-col grid → stacks on mobile |
| Work | `.work` | 2×2 card grid → 1-col on mobile |
| Services | `.services` | Numbered list with hover indent |
| Contact | `.contact` | Centred form, async validation |
| Footer | `.footer` | 3-col grid → 1-col on mobile |

---

## Performance Considerations

- Fonts loaded with `preconnect` hints to reduce connection latency
- Animations use `transform` and `opacity` only (GPU-composited, no layout reflow)
- `IntersectionObserver` used instead of scroll-event listeners
- No JavaScript blocks rendering (script tag at end of `<body>`)
- Images should be served in WebP format and lazy-loaded with `loading="lazy"`

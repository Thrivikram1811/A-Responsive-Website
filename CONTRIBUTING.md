# Contributing to Responsive Website

Thank you for considering a contribution! This document explains the workflow and conventions to follow.

---

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Branch Naming](#branch-naming)
- [Commit Messages](#commit-messages)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)
- [Reporting Bugs](#reporting-bugs)
- [Requesting Features](#requesting-features)

---

## Code of Conduct

This project follows the [Contributor Covenant](https://www.contributor-covenant.org/version/2/1/code_of_conduct/) Code of Conduct. By participating, you agree to uphold a welcoming and inclusive environment.

---

## Getting Started

1. **Fork** this repository and clone your fork locally.
2. Create a new branch from `main` (see [Branch Naming](#branch-naming)).
3. Make your changes, following the [Style Guidelines](#style-guidelines).
4. Run validation locally before pushing:
   ```bash
   npx html-validate index.html
   npx stylelint "css/**/*.css"
   ```
5. Push your branch and open a Pull Request against `main`.

---

## Branch Naming

Use the prefix that matches your change type:

| Prefix | Purpose |
|--------|---------|
| `feat/` | New feature or section |
| `fix/` | Bug fix |
| `docs/` | Documentation only |
| `style/` | CSS/visual changes with no logic change |
| `refactor/` | Code restructuring, no feature/fix |
| `chore/` | Build, config, CI changes |

**Examples:**
```
feat/dark-mode-toggle
fix/mobile-nav-overflow
docs/update-deployment-guide
```

---

## Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<optional scope>): <short description>

[optional body]

[optional footer]
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

**Examples:**
```
feat(nav): add sticky scroll behaviour with backdrop blur
fix(form): validate email format before submit
docs(readme): update deployment table with Cloudflare Pages
style(hero): increase title font size on large viewports
```

---

## Pull Request Process

1. Fill in the Pull Request template completely.
2. Link any related issues using `Closes #<issue-number>`.
3. Ensure the CI validation checks pass (HTML + CSS).
4. Request a review from a maintainer.
5. PRs are merged with **Squash and Merge** to keep history clean.

---

## Style Guidelines

### HTML
- Use semantic elements (`<section>`, `<article>`, `<nav>`, `<footer>`)
- Indent with **2 spaces**
- Include `alt` attributes on all `<img>` tags
- Add `aria-label` to icon-only interactive elements

### CSS
- Follow the existing **BEM-inspired** naming: `.block`, `.block__element`, `.block--modifier`
- Add new variables to `:root` — never hardcode colour values in component rules
- Mobile styles are the default; use `min-width` media queries to scale up
- Group properties: positioning → box model → typography → visual → animation

### JavaScript
- Use `'use strict'` at the top of every file
- Prefer `const`; use `let` only when reassignment is needed
- Use `async/await` over raw Promises
- Add a JSDoc comment for exported functions

---

## Reporting Bugs

Open a **Bug Report** issue using the provided template. Include:
- Browser name and version
- Operating system
- Steps to reproduce
- Expected vs. actual behaviour
- Screenshot or screen recording if possible

---

## Requesting Features

Open a **Feature Request** issue using the provided template. Describe:
- The problem you're trying to solve
- Your proposed solution
- Any alternatives you considered

# Euclid — Landing Page

🔗 **[Live Demo](https://euclid-task.netlify.app/)**  

A static landing page focused on **mobile responsiveness**, **semantic HTML**, and **cross-browser compatibility**.

## ✨ Features

- **Responsive layout** (desktop → tablet → mobile)  
- **Semantic HTML5** with basic accessibility: `aria-label`, `aria-expanded`, sensible headings  
- **Cross-browser CSS** using Normalize.css  
- **No external JS deps** — simple vanilla JS modules:
  - `slider.js` – hero slider (3 slides)
  - `burger.js` – accessible mobile nav (burger)
  - `search.js` – toggleable search form in header
  - `tabs.js` – “How we work” steps (tabs)
  - `accordion.js` – FAQ section (ARIA + keyboard focus)
- **Assets & perf basics**:
  - Separate `style.css` and `media.css`
  - Optimized images per breakpoint (e.g. `about-bg-320/768/1024`)
  - Local webfonts (Montserrat `woff/woff2`)
  - Favicon set & `site.webmanifest`

## 🗂 Project Structure

```
.
├─ index.html
├─ .editorconfig
├─ .vscode/settings.json
├─ css/
│  ├─ normalize.css
│  ├─ style.css
│  └─ media.css
├─ js/
│  ├─ slider.js
│  ├─ burger.js
│  ├─ search.js
│  ├─ tabs.js
│  └─ accordion.js
├─ fonts/ (Montserrat woff/woff2)
├─ img/   (responsive assets, SVG icons)
└─ favicon/ (ico, png, svg, manifest)
```

## 🧩 Key Sections

- **Header**: logo, desktop nav, **burger menu** for mobile, **search form** overlay  
- **Hero**: 3-slide **slider** with title, text, CTA  
- **About**: description + feature cards  
- **How we work**: 4-step **tabs** (content switches per step)  
- **FAQ**: **accordion** with ARIA and keyboard support  
- **Footer**: nav links, social icons, and a **contact form**  
  - Form posts to `https://jsonplaceholder.typicode.com/posts` (demo endpoint)

## 🚀 Run Locally

No build step required.

**Option 1 — open as file:**  
- Double-click `index.html` (works, but `file://` paths may restrict some features in some browsers)

**Option 2 — local server (recommended):**
```bash
# Python
python -m http.server 5500

# or Node (if installed)
npx http-server -p 5500

# open
http://localhost:5500
```

## 📦 Deploy

Any static hosting will work:

- **GitHub Pages**: push to `main` → enable Pages  
- **Netlify** / **Vercel**: drop the folder or connect repo; set root to project folder

## ✅ Accessibility & Semantics

- Meaningful headings (`h1`..`h3`) and landmarks  
- Buttons/controls use `aria-*` where relevant (`aria-expanded` for FAQ)  
- Focusable FAQ items (`tabindex="0"`)  
- Form inputs with `placeholder` and `aria-label` (can be extended with `<label>`/`for`)

## 🔧 Cross-Browser Notes

- Normalize.css baseline  
- Flexbox/Grid used in a conservative way  
- Local fonts (`woff/woff2`) for wider support  
- SVG icons for crisp rendering

## 📌 Roadmap / To-Do

- [ ] Add keyboard trap & focus management for burger/search overlays  
- [ ] Improve form validation (client-side)  
- [ ] Add `prefers-reduced-motion` handling for slider transitions  
- [ ] Lighthouse pass (Performance/A11y/Best Practices/SEO) and badges


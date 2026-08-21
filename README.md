# React Learning

Interactive, lesson-driven React demo built with Vite and Tailwind CSS — a lightweight SPA for browsing and reading lessons. Ideal as a learning playground, teaching aid, or starter template for content-driven React apps.

- Built with React 19 + Vite
- Styling with Tailwind CSS
- Data-driven lessons in src/data/lessons.js
- Small, focused component structure for easy extension

---

## Features

- Clean, responsive lesson UI with sidebar navigation
- Data-driven: lessons are stored in a single JS file for easy editing
- Reusable components: lesson cards, reader view, hero section, sidebar
- Fast dev experience via Vite (HMR)
- ESLint configured for consistent code quality
- Tailwind integration for rapid styling

---

## Stack

- Language: JavaScript (ESM)
- Framework / runtime: React 19, Vite 8
- Styling: Tailwind CSS
- Notable libraries/tools:
  - @vitejs/plugin-react (React fast refresh & JSX support)
  - Tailwind CSS
  - ESLint + plugins

---

## Quick start

Clone, install, and run:

```bash
git clone https://github.com/ChanSeyhakk/React-Learning.git
cd React-Learning
npm install
npm run dev     # start local dev server (Vite)
```

Other scripts:

- npm run build   — build production bundle
- npm run preview — preview production build locally
- npm run lint    — run ESLint across the project

No special environment variables are required for the default demo.

---

## Project structure (top-level)

```
.
├─ public/                 # static assets (favicon, icons)
├─ src/
│  ├─ components/          # reusable UI components
│  │  ├─ LessonCard.jsx
│  │  ├─ LessonReader.jsx
│  │  ├─ ProjectHero.jsx
│  │  └─ Sidebar.jsx
│  ├─ data/
│  │  └─ lessons.js        # primary lesson content source (JSON-like JS)
│  ├─ main.jsx             # app bootstrap (ReactDOM.render)
│  ├─ App.jsx              # top-level app & routing / layout
│  └─ index.css            # global styles (Tailwind + custom)
├─ index.html
├─ package.json
├─ vite.config.js
├─ eslint.config.js
└─ README.md
```

How it fits together:
- App.jsx wires the main layout and uses Sidebar and LessonReader to present lessons.
- src/data/lessons.js is the canonical data source. Components import this file to render lists and lesson content.
- Vite serves and bundles the app; Tailwind classes in index.css provide the styling foundation.

---

## Important files

- src/data/lessons.js — add, remove, or edit lessons here. The app reads this file to build the sidebar and lesson pages.
- src/components/LessonReader.jsx — component responsible for rendering full lesson content.
- src/components/Sidebar.jsx — navigation UI for selecting lessons.
- src/App.jsx — root application layout and state management for active lesson.
- vite.config.js — Vite configuration; includes React and Tailwind integration.
- eslint.config.js — linting rules for consistent style.

---

## How to add or edit lessons

1. Open src/data/lessons.js.
2. Each lesson entry is an object (title/content/metadata). Add a new object or modify existing ones.
3. Save — Vite HMR will update the UI automatically.

Tip: Keep content concise; use basic HTML/Markdown strings if the reader supports it. If you plan to add code examples, ensure proper escaping or consider a code block renderer.

---

## Styling & Tailwind

- Tailwind is included in package.json and wired into the project pipeline via the plugin configured in vite.config.js.
- Global styles live in src/index.css — add project-level utilities or custom classes there.
- To update Tailwind configuration (custom theme, plugins), add a tailwind.config.js at the project root.

---

## Linting & Type hints

- ESLint is configured (see eslint.config.js) to keep code quality consistent.
- Dev dependencies include @types/react and @types/react-dom to make TypeScript migration or editor autocompletion easier, even though the codebase is JavaScript.

---

## Deployment

This is a static single-page app — build and deploy the contents of the `dist/` folder produced by `npm run build` to any static hosting provider (GitHub Pages, Netlify, Vercel, Cloudflare Pages, S3 + CloudFront).

Example (Netlify CLI):
```bash
npm run build
# then upload the `dist/` folder to your host of choice
```

---

## Roadmap / Ideas

- Add search/filter for lessons
- Support Markdown files for lessons and a parser pipeline
- Add code sandboxing for runnable code examples
- Add unit tests and end-to-end tests (Vitest / Playwright)
- Optional: migrate to TypeScript for type-safe lesson schemas

---

## Contributing

- Open an issue to discuss major changes.
- For small changes, open a pull request with a clear description.
- Run `npm run lint` before creating a PR.

---

## Notes & Recommendations

- If you plan a production app: consider migrating lesson data to a CMS or Markdown files for easier editing and versioning.
- Add a tailwind.config.js and optional PostCSS config if you want to customize Tailwind beyond the default.
- Add a LICENSE file (MIT recommended for open-source demos) and a demo screenshot/GIF in the repo root for better first impressions.

---

## License

No license is included in the repository. If you want this project to be open-source, add a LICENSE file (for example, MIT) to make reuse terms clear.

---

Thanks — if you want, I can:
- convert this into the repository README.md and commit it,
- generate a short project badge set (build/dev/preview) and a demo screenshot,
- or scaffold tailwind.config.js and a minimal production deploy config for Netlify/Vercel.

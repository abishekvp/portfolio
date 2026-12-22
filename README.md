# Abishek — Portfolio

Personal portfolio for Abishek, Software Engineer (Backend & Security). Built with Vue 3 and Vite as a fully static site: editorial typography, warm paper/ink palette, hairline rules, light and dark modes, and no runtime content API.

## Quick start

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build locally
```

## Content

All copy, links, jobs, projects, talks and contact details live in one file:

```
src/data/content.js
```

Edit that file and rebuild. Nothing is fetched at runtime and there are no environment variables to configure.

- `profile` — name, role, email, location, social links
- `hero` — landing copy, portrait, facts, calls to action
- `about` — bio, facts and toolkit groups
- `experience` — roles, achievements and the public DevOps plugins table
- `projects` — selected work with tags and links
- `events` — talks, juries and community work
- `education` — degree details
- `contact` — contact methods and form copy
- `terminal` — developer terminal labels
- `site` — footer note

## Features

- **Editorial classic design** — Fraunces display serif, Inter body, JetBrains Mono labels; warm paper palette with a deep pine accent
- **Light / dark mode** — toggled in the header, stored under `mode` in `localStorage`, applied before first paint to avoid a flash; follows the OS preference by default
- **Numbered sections** — About, Experience, Work, Community, Education, Contact, plus an interactive terminal
- **Interactive developer terminal** — inline section and global modal (`Ctrl + \``), with `whoami`, `experience`, `plugins`, `projects`, `contact`, `help` and `clear`
- **Working contact form** — composes a pre-filled `mailto:` draft; no third-party form service
- **Accessible** — skip link, semantic landmarks, keyboard navigation, focus trapping in the mobile menu and terminal modal, visible focus states, reduced-motion support
- **SEO ready** — canonical URL, Open Graph and Twitter meta, JSON-LD Person schema, sitemap and robots.txt in `public/`

## Project structure

```
src/
├── assets/
│   ├── img/                  # portrait and event photo
│   └── styles/main.css       # design tokens, base styles, utilities
├── components/
│   ├── SiteHeader.vue        # sticky header, primary nav, theme toggle, mobile menu
│   ├── SectionHeading.vue    # numbered section heading
│   ├── HeroSection.vue
│   ├── AboutSection.vue
│   ├── ExperienceSection.vue
│   ├── ProjectsSection.vue
│   ├── EventsSection.vue
│   ├── EducationSection.vue
│   ├── ContactSection.vue
│   ├── TerminalSection.vue
│   └── InteractiveTerminal.vue
├── data/content.js           # all static site content
├── utils/mode.js             # light/dark mode helpers
├── App.vue                   # page shell, footer, terminal modal
└── main.js                   # app entry and scroll-reveal setup
index.html                    # meta, fonts, JSON-LD, mode bootstrap
```

## Customization

- **Content**: edit `src/data/content.js`.
- **Design tokens**: edit the custom properties in `:root` and `[data-mode="dark"]` in `src/assets/styles/main.css` (surfaces, ink, accent, type, spacing, radii).
- **Fonts**: loaded in `index.html` and referenced by `--font-display`, `--font-body` and `--font-mono` in `main.css`.
- **Meta / SEO**: edit `index.html` and `public/robots.txt`, `public/sitemap.xml`.

## Tech stack

- Vue 3 (Options API)
- Vite
- Plain CSS with custom properties
- Google Fonts: Fraunces, Inter, JetBrains Mono

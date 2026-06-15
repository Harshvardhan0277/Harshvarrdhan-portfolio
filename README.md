# Harshvardhan Sasane — Portfolio

A modern, dark-themed portfolio built with React, Vite, Tailwind CSS, and Framer Motion. Designed to read as a "system status" / engineering-precision experience — fitting for a Software Engineer / Full-Stack / Java Developer profile.

## Tech Stack

- **React 18** — UI library
- **Vite** — build tool & dev server
- **Tailwind CSS** — styling, with a custom dark theme (see `tailwind.config.js`)
- **Framer Motion** — scroll-triggered and page-load animations
- **React Icons** (`react-icons/fi`) — Feather icon set

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

The dev server runs at `http://localhost:5173` by default.

## Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── Harshvardhan_Sasane_Resume.pdf   # served by the "Resume" download button
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # sticky nav, scroll-spy, mobile menu
│   │   ├── Hero.jsx             # hero + "status readout" signature element
│   │   ├── About.jsx            # narrative + quick-facts panel
│   │   ├── Experience.jsx       # timeline of roles
│   │   ├── Skills.jsx           # grouped skills with proficiency bars
│   │   ├── Projects.jsx         # case-study project cards
│   │   ├── Achievements.jsx     # academic & competitive highlights
│   │   ├── Contact.jsx          # contact methods + email CTA
│   │   ├── Footer.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SectionHeading.jsx   # shared section header
│   │   └── Loader.jsx           # boot-sequence loading screen
│   ├── data/
│   │   └── content.js           # ALL copy lives here — edit this file first
│   ├── hooks/
│   │   └── useActiveSection.js  # IntersectionObserver-based nav highlighting
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html                   # SEO meta tags live here
├── tailwind.config.js            # color tokens, fonts, animations
└── package.json
```

## Customizing Content

Almost everything you'd want to change lives in **`src/data/content.js`**:

- `profile` — name, role titles, contact details, social links, resume file path
- `heroStats` — the four stats shown in the hero "status.log" panel
- `about` — narrative paragraphs and the quick-facts side panel
- `experience` — one entry per role, in reverse-chronological order
- `skillGroups` — skills grouped by category, with a 1–5 proficiency level
- `projects` — case studies (shipped + planned projects)
- `achievements` — academic / competitive highlights
- `navLinks` — top navigation items (must match section `id`s)

## Replacing Placeholder Projects

Two of the four projects in the Projects section are marked **"Planned"** — `TaskFlow` (real-time collaborative board) and the **Microservice E-Commerce Platform**. These were suggested specifically to round out real-time-systems and Java/Spring backend experience for Java Developer roles. Once built:

1. Update the entry's `status` to `'shipped'`
2. Fill in `results` with real metrics
3. Add `links.github` / `links.demo` URLs — the card will automatically show "Source" / "Live Demo" links

## Updating the Résumé Download

Replace `public/Harshvardhan_Sasane_Resume.pdf` with an updated PDF (keep the same filename, or update `profile.resumeFile` in `content.js`).

## Deployment

This is a standard Vite app — it deploys cleanly to **Vercel**, **Netlify**, **GitHub Pages**, or any static host:

```bash
npm run build
# upload the generated dist/ folder
```

For Vercel/Netlify, the build command is `npm run build` and the output directory is `dist`.

## Accessibility & Performance Notes

- All interactive elements have visible focus states (`:focus-visible`)
- `prefers-reduced-motion` is respected — animations are disabled for users who request it
- Layout is mobile-first and tested down to small phone widths
- Fonts are loaded via `<link>` with `display=swap` to avoid blocking render

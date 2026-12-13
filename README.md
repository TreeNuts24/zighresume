# Zigh Ghaykub | Cybersecurity & Web Development Resume

**Live site:** https://zighresume.grok.me  
**PDF resume:** https://zighresume.grok.me/resume.pdf

A fast, recruiter-ready multi-page resume website for Zigh Ghaykub—a U.S. Marine Corps veteran (6+ years of service) transitioning into **Penetration Testing** and **SOC Analysis**, starting his **Cybersecurity degree at Golden Gate University in January 2027**, with **web and app development** as an active learning focus.

## Highlights & Features

- **10-Second Recruiter Overview (`/`):** Clean, high-contrast dark-navy layout highlighting target roles, core technical skills, hands-on lab work, downloadable one-page PDF resume (`/resume.pdf`), and direct contact links.
- **Interactive Professional Shell:** Built-in keyboard-accessible terminal (`src/lib/terminal.ts` & `src/components/shell.tsx`) with a virtual filesystem, quick-action buttons, session-persisted command history, and discoverable recruiter dotfiles (`.why-hire-me`, `.methodology`, `.dev-angle`, `.career-roadmap`, `.flag.txt`).
  - Supported commands: `help`, `whoami` (`--verbose`), `skills` (`--deep`), `resume`, `contact`, `ls` (`-a`, `-l`, `-la`, `-A`), `cd`, `pwd`, `cat`, `tree` (`-a`), `find`, `grep`, `history`, `clear`, and `open <page>`.
- **Full Multi-Page Architecture:**
  - **Home (`/`)** — Executive summary, skills preview, quick navigation, and direct PDF download.
  - **About (`/about`)** — Background, Marine Corps service, and verified military awards.
  - **Experience (`/experience`)** — Filterable timeline covering security leadership, military service, and coaching.
  - **Certifications (`/certifications`)** — Completed cybersecurity, networking, and safety credentials.
  - **Labs (`/labs`)** — Expandable hands-on lab write-ups and isolated-environment technical notes.
  - **Skills (`/skills`)** — Interactive filterable skill matrix (`All`, `Cybersecurity`, `Networking & OS`, `Web & Dev`).
  - **Education (`/education`)** — Golden Gate University (Cybersecurity, starting January 2027) and completed technical training.
  - **Contact (`/contact`)** — Direct email and verified profile links (with `/links` and `/projects` redirects).
- **Accessibility & Responsive Polish:** Semantic landmarks, single active route indicator (`aria-current="page"`), focus-trapped modal controls with `Esc` to close, responsive mobile navigation drawer, and `prefers-reduced-motion` support.

## Tech Stack

- **Framework:** React 19, TypeScript 5.7, TanStack Start & TanStack Router
- **Build & Styling:** Vite 8, Tailwind CSS 4, Radix UI, Lucide React
- **Quality & Testing:** Node test runner (`src/lib/terminal.test.ts` and unit suites), Playwright, ESLint, Prettier

## Local Development

```bash
npm install
npm run dev
```

Useful scripts:

```bash
npm run build      # Production build
npm run preview    # Preview production build
npm run typecheck  # TypeScript check
npm test           # Run unit & terminal test suites
npm run lint       # ESLint check
```

## Project Structure

```text
src/
├── routes/           # Page routes (/, /about, /experience, /certifications, /labs, /skills, /education, /contact)
├── components/       # Shared UI primitives and interactive Professional Shell
├── data/resume.ts    # Structured resume, skills, labs, and awards data
└── lib/terminal.ts   # Virtual filesystem & shell command engine (+ terminal.test.ts)
public/
└── resume.pdf        # One-page downloadable PDF resume
```

## Links

- **Live Site:** https://zighresume.grok.me
- **Email:** zghaykub@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/zighrountreecuster
- **GitHub:** https://github.com/TreeNuts24
- **TryHackMe:** https://tryhackme.com/p/zghaykub

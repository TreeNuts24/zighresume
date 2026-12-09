# Zigh Rountree-Custer | Resume Website

Live site: https://zighresume.grok.me

A multi-page online resume for Zigh Rountree-Custer, a U.S. Marine Corps veteran moving into cybersecurity who is also interested in app and website development. It is a "master resume" in website form: an in-depth look at his service, work history, training, labs, skills, and education.

## Pages

- **Home**: terminal-style intro, headline "Aspiring Penetration Tester | SOC Analyst", quick facts, and links to the main sections.
- **About**: his story, Marine Corps service, training timeline, and awards.
- **Experience**: a timeline of work and service with filters for Security, Leadership, and Coaching.
- **Certifications**: cybersecurity certificates, licenses and safety training, and coaching and fitness credentials.
- **Labs**: completed NexGenT NCSA hands-on labs with a written evidence report, his ongoing home lab, and this website.
- **Skills**: grouped, filterable skill lists.
- **Education**: Golden Gate University (upcoming), high school diploma, and NexGenT programs.
- **Contact**: links to LinkedIn, GitHub, and TryHackMe.

## Features

- Cybersecurity themed design: navy background, crimson accents, neon green interactive elements.
- One full-width background image per page, with a dark overlay for readable text.
- Subtle parallax on desktop, and a lighter static version on phones.
- Expandable cards, filter chips, smooth navigation, and a mini command terminal (press "/").
- Mobile friendly layout with a menu drawer on small screens.
- Respects the reduced-motion setting.

## Built with

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- Designed and built in Grok build mode

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal.

```bash
npm run build
```

## Project layout

```text
src/routes/        One file per page
src/data/resume.ts Site content
src/components/    Shared layout and UI pieces
public/assets/bg/  Background images (desktop and phone versions)
```

## Links

- Live site: https://zighresume.grok.me
- LinkedIn: https://www.linkedin.com/in/zighrountreecuster
- GitHub: https://github.com/TreeNuts24
- TryHackMe: https://tryhackme.com/p/zghaykub

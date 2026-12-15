import { useState, type ComponentType } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Car, ClipboardList, Kanban, ShieldCheck, Siren } from "lucide-react";
import { AWARDS, CONTACT, CORE_STACK, LAB_CHIPS, LINKS, SKILL_FILTERS, SKILL_GROUPS, skillTone } from "@/data/resume";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    links: [{ rel: "canonical", href: "https://zighresume.com/" }],
    meta: [
      { name: "robots", content: "index, follow" },
      { property: "og:url", content: "https://zighresume.com/" },
      { title: "Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "6+ years as a U.S. Marine Corps veteran. A.A. in General Studies (hybrid), Golden Gate University, starting January 2027. Entry-level pentesting, SOC analyst, and apprentice web and app roles. Nashville or remote.",
      },
    ],
  }),
});

const PROOF = [
  "Ongoing lab work on TryHackMe, after Pre Security, and on a home lab",
  "Built and shipped this live resume site",
  "6+ years of Marine Corps execution under pressure",
  "Available in Nashville / Middle TN or remote",
];

const LIVE_PROJECTS: {
  name: string;
  href: string;
  purpose: string;
  tags: string[];
  tone: string;
  icon: ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }>;
}[] = [
  {
    name: "Sirenlog",
    href: "https://sirenlog.zighresume.com",
    purpose: "SOC alert triage sandbox: review logs, work alerts, and write the report.",
    tags: ["SOC triage", "Log analysis", "Incident response"],
    tone: "tag tag-cyber",
    icon: Siren,
  },
  {
    name: "Pentledger",
    href: "https://pentledger.zighresume.com",
    purpose: "Interactive pentest report with findings, a CVSS v3.1 calculator, and a fix tracker.",
    tags: ["Pentest reporting", "CVSS v3.1", "Remediation"],
    tone: "tag tag-cyber",
    icon: ClipboardList,
  },
  {
    name: "Headlatch",
    href: "https://headlatch.zighresume.com",
    purpose: "HTTP security header checker that grades a site and drafts server fixes.",
    tags: ["HTTP headers", "Web security", "Hardening"],
    tone: "tag tag-cyber",
    icon: ShieldCheck,
  },
  {
    name: "Kanquill",
    href: "https://kanquill.zighresume.com",
    purpose: "Operations task board with Kanban, list, and calendar views, saved in the browser.",
    tags: ["React", "State management", "CRUD"],
    tone: "tag tag-web",
    icon: Kanban,
  },
  {
    name: "Gloss Row",
    href: "https://glossrow.zighresume.com",
    purpose: "Auto-detailing booking concept with packages, a service area, and booking forms.",
    tags: ["UI design", "Forms", "Responsive"],
    tone: "tag tag-web",
    icon: Car,
  },
];

function HomePage() {
  return (
    <Shell page="home">
      <section id="top">
        <p className="font-mono text-sm text-crimson-text">U.S. Marine Corps veteran, moving into tech</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Zigh Rountree-Custer</h1>
        <p className="mt-3 max-w-3xl text-lg">
          A.A. in General Studies (hybrid), Golden Gate University, starting January 2027. Looking for entry-level offensive security and SOC work, plus apprentice web and app roles.
        </p>
        <LiveProjectStrip />
        <ul className="mt-4 flex flex-wrap gap-2">
          {["Pentesting / Offensive Security", "SOC Analyst", "Web and app development, entry-level"].map((role) => (
            <li key={role} className="tag">
              {role}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-crimson-text">Core tech stack</span>
          {CORE_STACK.map((skill) => (
            <span key={skill} className="tag tag-cyber">
              {skill}
            </span>
          ))}
          <a className="inline-flex min-h-11 items-center font-mono text-sm text-signal underline" href="/#skills">
            Full breakdown
          </a>
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {PROOF.map((item) => (
            <li key={item} className="card px-3 py-3 text-sm sm:text-base">
              <span className="text-signal" aria-hidden="true">
                +{" "}
              </span>
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <a className="btn col-span-2 sm:col-span-1" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <a className="btn" href={CONTACT.resume} download>
            <span className="sm:hidden">Resume PDF</span>
            <span className="hidden sm:inline">Download resume PDF</span>
          </a>
          <a className="btn btn-ghost" href={LINKS[1].href} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="btn btn-ghost" href="/labs">
            <span className="sm:hidden">Labs</span>
            <span className="hidden sm:inline">Technical work and labs</span>
          </a>
        </div>
      </section>

      <LiveProjects />

      <SkillBoard />

      <section id="fit" className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Where I fit</h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          <article className="card card-lift p-4 sm:p-5">
            <p className="font-mono text-xs text-signal">Primary</p>
            <h3 className="mt-2 text-xl font-semibold">Cybersecurity: pentesting and SOC</h3>
            <ul className="mt-3 space-y-2 text-sm sm:text-base">
              <li>Day 1: documentation, SOP discipline, and calm incident reporting.</li>
              <li>Lab work: recon, scanning, packet capture, memory analysis, and file carving.</li>
              <li>Active lab work on TryHackMe, after Pre Security, and on a home lab.</li>
            </ul>
          </article>
          <article className="card card-lift p-4 sm:p-5">
            <p className="font-mono text-xs text-crimson-text">Secondary, apprentice</p>
            <h3 className="mt-2 text-xl font-semibold">Web and app development</h3>
            <ul className="mt-3 space-y-2 text-sm sm:text-base">
              <li>This is active learning, not prior agency experience.</li>
              <li>Building sites is how I learn how they break.</li>
              <li>I care about clean, secure builds from the first page.</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="work" className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Hands-on technical proof and lab work</h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          <article className="card card-lift p-4 sm:p-5">
            <p className="font-mono text-xs text-signal">Shipped</p>
            <h3 className="mt-2 text-xl font-semibold">This resume site</h3>
            <p className="mt-2">Live, responsive, and built to be read in ten seconds.</p>
            <a className="mt-3 inline-flex min-h-11 items-center text-signal underline" href={LINKS[1].href} target="_blank" rel="noopener noreferrer">
              github.com/TreeNuts24
            </a>
          </article>
          <article className="card card-lift p-4 sm:p-5">
            <p className="font-mono text-xs text-signal">Complete, Sep 2026</p>
            <h3 className="mt-2 text-xl font-semibold">NexGenT NCSA hands-on labs</h3>
            <p className="mt-2">Written evidence report. Isolated lab targets only.</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {["Packet capture", "Memory analysis", "File carving", ...LAB_CHIPS].map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
            <a className="mt-3 inline-flex min-h-11 items-center text-signal underline" href="/labs">
              Lab notes
            </a>
          </article>
          <article className="card card-lift p-4 sm:p-5">
            <p className="font-mono text-xs text-signal">Ongoing</p>
            <h3 className="mt-2 text-xl font-semibold">TryHackMe and home lab</h3>
            <p className="mt-2">Pre Security completed September 2026. Lab work on TryHackMe and the home lab is ongoing.</p>
            <a className="mt-3 inline-flex min-h-11 items-center text-signal underline" href={LINKS[2].href} target="_blank" rel="noopener noreferrer">
              TryHackMe profile
            </a>
          </article>
        </div>
      </section>

      <section id="education" className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Education and trajectory</h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          <article className="card p-4 sm:p-5">
            <p className="font-mono text-xs text-signal">Starting January 2027</p>
            <h3 className="mt-2 text-lg font-semibold">Golden Gate University</h3>
            <p className="mt-2">A.A. in General Studies (hybrid), Golden Gate University, starting January 2027. Not finished.</p>
          </article>
          <article className="card p-4 sm:p-5">
            <p className="font-mono text-xs text-signal">Completed 2026</p>
            <h3 className="mt-2 text-lg font-semibold">NexGenT</h3>
            <p className="mt-2">Full Stack Network Associate, Sep 2026. Cyber Security Associate, Oct 2026.</p>
          </article>
          <article className="card p-4 sm:p-5">
            <p className="font-mono text-xs text-muted">Prior</p>
            <h3 className="mt-2 text-lg font-semibold">Penn Foster</h3>
            <p className="mt-2">High school diploma, February 2018.</p>
          </article>
        </div>
      </section>

      <section id="service" className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Marine Corps, 2018 to 2024</h2>
        <p className="mt-2 max-w-3xl">Infantry mortarman. Honorable discharge. Two overseas deployments. The habits that transfer:</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {[
            "Wrote to the standard: reports, checklists, and accountability.",
            "Followed SOPs when the timeline was tight.",
            "Troubleshot gear and comms under pressure.",
            "Led and trained teams. Reliable on the next task.",
          ].map((item) => (
            <li key={item} className="card px-3 py-3">
              {item}
            </li>
          ))}
        </ul>
        <h3 className="mt-6 text-lg font-semibold">Awards</h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {AWARDS.map((award) => (
            <li key={award} className="card px-3 py-3 text-sm sm:text-base">
              {award}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-3xl text-muted">
          After the Corps: Patrol Operations Lieutenant, Archangel Protective Services, Nashville, May 2025 to Jun 2026. Site coverage, incident response, and the written report after.
        </p>
      </section>
    </Shell>
  );
}

function LiveProjectStrip() {
  return (
    <div className="mt-3 rounded-xl border border-line border-l-[3px] border-l-signal bg-panel/90 px-2.5 py-2">
      <div className="flex items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 font-mono text-[10px] font-bold tracking-wide text-signal uppercase sm:text-xs">
          <span className="relative inline-flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-signal opacity-70 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal shadow-[0_0_8px_#39ff14]" />
          </span>
          <span className="whitespace-nowrap">LIVE PROJECTS: 5 WORKING DEMOS</span>
        </p>
        <a className="shrink-0 font-mono text-xs text-signal underline underline-offset-2" href="#projects">
          Details
        </a>
      </div>
      <ul className="mt-1.5 grid grid-cols-2 gap-1.5 min-[360px]:grid-cols-3 xl:grid-cols-5">
        {LIVE_PROJECTS.map((project) => (
          <li key={project.href} className="min-w-0">
            <a
              className="inline-flex h-11 w-full items-center justify-center truncate rounded-full border border-signal bg-navy px-2 font-mono text-[11px] text-signal"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LiveProjects() {
  return (
    <section id="projects" className="mt-10 scroll-mt-24">
      <h2 className="text-2xl font-semibold tracking-tight">Live projects I built</h2>
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        {LIVE_PROJECTS.map((project) => {
          const Icon = project.icon;
          return (
            <article key={project.href} className="card card-lift p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <Icon size={18} className="shrink-0 text-signal" aria-hidden />
                <h3 className="text-xl font-semibold">{project.name}</h3>
              </div>
              <p className="mt-2">{project.purpose}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className={project.tone}>
                    {tag}
                  </li>
                ))}
              </ul>
              <a className="btn mt-4" href={project.href} target="_blank" rel="noopener noreferrer">
                Live demo
                <span className="sr-only"> of {project.name} (opens in a new tab)</span>
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function SkillBoard() {
  const [group, setGroup] = useState("all");
  const selected = SKILL_FILTERS.find((item) => item.id === group) ?? SKILL_FILTERS[0];
  const groups = SKILL_GROUPS.filter((item) => selected.id === "all" || (selected.groups as readonly string[]).includes(item.id));

  return (
    <section id="skills" className="mt-10">
      <h2 className="text-2xl font-semibold tracking-tight">Technical skills and hands-on capabilities</h2>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
        {SKILL_FILTERS.map((item) => (
          <button key={item.id} type="button" className="chip" aria-pressed={group === item.id} onClick={() => setGroup(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        {groups.map((item) => (
          <article key={item.id} className="skill-card card-lift">
            <h3>{item.label}</h3>
            <p className="mt-3 text-ink">{item.proof}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.items.map((skill) => (
                <li key={skill} className={skillTone(item.id)}>
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

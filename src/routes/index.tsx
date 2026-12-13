import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AWARDS, CONTACT, CORE_STACK, LAB_CHIPS, LINKS, SKILL_FILTERS, SKILL_GROUPS, skillTone } from "@/data/resume";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "6-year U.S. Marine Corps veteran starting a Cybersecurity degree at Golden Gate University in January 2027. Entry-level pentesting, SOC analyst, and apprentice web and app roles. Nashville or remote.",
      },
    ],
  }),
});

const PROOF = [
  "Daily hands-on practice on TryHackMe and a home lab",
  "Built and shipped this live resume site",
  "6+ years of Marine Corps execution under pressure",
  "Available in Nashville / Middle TN or remote",
];

function HomePage() {
  return (
    <Shell page="home">
      <section id="top">
        <p className="font-mono text-sm text-crimson-text">U.S. Marine Corps veteran, moving into tech</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Zigh Rountree-Custer</h1>
        <p className="mt-3 max-w-3xl text-lg">
          Starting a Cybersecurity degree at Golden Gate University in January 2027. Looking for entry-level offensive security and SOC work, plus apprentice web and app roles.
        </p>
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
          <Link className="inline-flex min-h-11 items-center font-mono text-sm text-signal underline" to="/" hash="skills">
            Full breakdown
          </Link>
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
          <Link className="btn btn-ghost" to="/" hash="work">
            <span className="sm:hidden">Labs</span>
            <span className="hidden sm:inline">Technical work and labs</span>
          </Link>
        </div>
      </section>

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
              <li>Active focus: TryHackMe and a home lab, every day.</li>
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
            <Link className="mt-3 inline-flex min-h-11 items-center text-signal underline" to="/labs">
              Lab notes
            </Link>
          </article>
          <article className="card card-lift p-4 sm:p-5">
            <p className="font-mono text-xs text-signal">Daily</p>
            <h3 className="mt-2 text-xl font-semibold">TryHackMe and home lab</h3>
            <p className="mt-2">Pre Security completed September 2026. Home lab practice is ongoing. No public write-up yet.</p>
            <a className="mt-3 inline-flex min-h-11 items-center text-signal underline" href={LINKS[2].href} target="_blank" rel="noopener noreferrer">
              TryHackMe profile
            </a>
          </article>
          <article className="card p-4 sm:p-5">
            <p className="font-mono text-xs text-muted">Open slots</p>
            <h3 className="mt-2 text-xl font-semibold">Next write-up and repo</h3>
            <p className="mt-2">Reserved for future lab write-ups and GitHub repos. Nothing invented here.</p>
          </article>
        </div>
      </section>

      <section id="education" className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Education and trajectory</h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          <article className="card p-4 sm:p-5">
            <p className="font-mono text-xs text-signal">Starting January 2027</p>
            <h3 className="mt-2 text-lg font-semibold">Golden Gate University</h3>
            <p className="mt-2">Cybersecurity degree. Starting, not finished.</p>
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
          After the Corps: armed security officer, Archangel Protective Services, Nashville, May 2025 to Jun 2026. Site coverage, incident response, and the written report after.
        </p>
      </section>
    </Shell>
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

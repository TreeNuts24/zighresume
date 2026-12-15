import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SKILL_FILTERS, SKILL_GROUPS, skillTone } from "@/data/resume";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/skills")({
  component: SkillsPage,
  head: () => ({
    links: [{ rel: "canonical", href: "https://zighresume.com/skills" }],
    meta: [
      { name: "robots", content: "index, follow" },
      { property: "og:url", content: "https://zighresume.com/skills" },
      { title: "Skills | Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "Lab tools, SOC concepts, forensics, networking, systems, and app and site work I use or study.",
      },
    ],
  }),
});

function SkillsPage() {
  const [group, setGroup] = useState("all");
  const selected = SKILL_FILTERS.find((item) => item.id === group) ?? SKILL_FILTERS[0];
  const groups = SKILL_GROUPS.filter((item) => selected.id === "all" || (selected.groups as readonly string[]).includes(item.id));

  return (
    <Shell page="skills">
      <p className="font-mono text-sm text-crimson-text">05 / skills</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Skills</h1>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
        {SKILL_FILTERS.map((item) => (
          <button key={item.id} type="button" className="chip" aria-pressed={group === item.id} onClick={() => setGroup(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid max-w-3xl gap-6">
        {groups.map((item) => (
          <section key={item.id} className="skill-card card-lift">
            <h2>{item.label}</h2>
            <p className="mt-3 text-ink">{item.proof}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.items.map((skill) => (
                <li key={skill} className={skillTone(item.id)}>
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Shell>
  );
}

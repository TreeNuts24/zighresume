import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SKILL_GROUPS } from "@/data/resume";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/skills")({
  component: SkillsPage,
  head: () => ({
    meta: [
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
  const [group, setGroup] = useState<string>("all");
  const groups = SKILL_GROUPS.filter((item) => group === "all" || item.id === group);

  return (
    <Shell page="skills">
      <p className="font-mono text-sm text-crimson-text">05 / skills</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Skills</h1>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
        <button type="button" className="chip" aria-pressed={group === "all"} onClick={() => setGroup("all")}>
          All
        </button>
        {SKILL_GROUPS.map((item) => (
          <button key={item.id} type="button" className="chip" aria-pressed={group === item.id} onClick={() => setGroup(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid max-w-3xl gap-6">
        {groups.map((item) => (
          <section key={item.id}>
            <h2 className="text-xl font-semibold">{item.label}</h2>
            {"note" in item && item.note ? <p className="mt-1 font-mono text-sm text-crimson-text">{item.note}</p> : null}
            <ul className="mt-3 flex flex-wrap gap-2">
              {item.items.map((skill) => (
                <li key={skill}>
                  <span className="chip inline-flex items-center">{skill}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Shell>
  );
}

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { JOBS } from "@/data/resume";
import { Shell } from "@/components/shell";
import { Fold } from "@/components/ui";

const FILTERS = ["All", "Security", "Leadership", "Coaching"] as const;

export const Route = createFileRoute("/experience")({
  component: ExperiencePage,
  head: () => ({
    links: [{ rel: "canonical", href: "https://zighresume.com/experience" }],
    meta: [
      { name: "robots", content: "index, follow" },
      { property: "og:url", content: "https://zighresume.com/experience" },
      { title: "Experience | Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "Patrol Operations Lieutenant at Archangel Protective Services, Marine Corps service as an infantry mortarman, and gymnastics coaching.",
      },
    ],
  }),
});

function ExperiencePage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const jobs = JOBS.filter((job) => filter === "All" || (job.tags as readonly string[]).includes(filter));

  return (
    <Shell page="experience">
      <p className="font-mono text-sm text-crimson-text">02 / experience</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Experience</h1>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter experience">
        {FILTERS.map((item) => (
          <button key={item} type="button" className="chip" aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="timeline mt-8 grid max-w-3xl gap-4">
        {jobs.map((job) => (
          <Fold key={job.role} title={job.role} meta={`${job.org} · ${job.when}`}>
            <p>{job.body}</p>
            {"awards" in job ? <p className="mt-3">{job.awards}</p> : null}
            <p className="mt-3 font-mono text-sm text-signal">{job.tags.join(" · ")}</p>
          </Fold>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-muted">
        Skills from the Corps and from security work that carry into SOC work: alert triage, incident reporting, documentation, working to a procedure, calm under pressure.
      </p>
    </Shell>
  );
}

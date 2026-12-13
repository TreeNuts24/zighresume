import { createFileRoute } from "@tanstack/react-router";
import { LAB_CHIPS, LABS } from "@/data/resume";
import { Shell } from "@/components/shell";
import { Fold } from "@/components/ui";

export const Route = createFileRoute("/labs")({
  component: LabsPage,
  head: () => ({
    meta: [
      { title: "Labs | Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "NexGenT NCSA hands-on labs, September 2026, with a written evidence report. TryHackMe and home lab practice are ongoing.",
      },
    ],
  }),
});

function LabsPage() {
  return (
    <Shell page="labs">
      <p className="font-mono text-sm text-crimson-text">04 / labs</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Labs and projects</h1>
      <article className="card card-lift mt-6 max-w-3xl p-4 sm:p-6">
        <p className="font-mono text-xs text-signal">status: complete</p>
        <h2 className="mt-2 text-2xl font-semibold">NexGenT NCSA Hands-On Labs, September 2026</h2>
        <p className="mt-3">Deliverable: a written evidence report (screenshots and findings).</p>
      </article>
      <div className="mt-4 grid max-w-3xl gap-3">
        {LABS.map((lab, index) => (
          <Fold key={lab.title} title={`${index + 1}. ${lab.title}`}>
            <p>{lab.body}</p>
          </Fold>
        ))}
      </div>
      <ul className="mt-4 flex max-w-3xl flex-wrap gap-2">
        {LAB_CHIPS.map((chip) => (
          <li key={chip} className="chip inline-flex items-center">
            {chip}
          </li>
        ))}
      </ul>
      <article className="card mt-6 max-w-3xl p-4 sm:p-6">
        <h2 className="text-xl font-semibold">Home lab</h2>
        <p className="mt-3">Daily practice on an isolated lab. No public write-up yet. This slot stays empty until there is one.</p>
      </article>
      <article className="card mt-4 max-w-3xl p-4 sm:p-6">
        <h2 className="text-xl font-semibold">This website</h2>
        <p className="mt-3">
          Live resume site. Code is on{" "}
          <a className="text-signal underline" href="https://github.com/TreeNuts24" target="_blank" rel="noopener noreferrer">
            github.com/TreeNuts24
          </a>
          .
        </p>
      </article>
      <article className="card mt-4 max-w-3xl p-4 sm:p-6">
        <p className="font-mono text-xs text-muted">Open slot</p>
        <h2 className="mt-2 text-xl font-semibold">Next write-up</h2>
        <p className="mt-3">Reserved for a future lab write-up. Not a finished project.</p>
      </article>
    </Shell>
  );
}

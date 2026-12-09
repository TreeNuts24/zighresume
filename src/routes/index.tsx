import { createFileRoute, Link } from "@tanstack/react-router";
import { STATS } from "@/data/resume";
import { Shell, useIntro } from "@/components/shell";
import { Stat } from "@/components/ui";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "U.S. Marine Corps veteran moving into cybersecurity. Aspiring penetration tester and SOC analyst. Nashville, TN, open to remote.",
      },
    ],
  }),
});

function HomePage() {
  const intro = useIntro();
  return (
    <Shell page="home">
      <section className="card card-lift p-4 sm:p-6">
        <p className="min-h-6 font-mono text-sm text-signal">
          {intro.text(0)}
          {intro.caret === 0 ? <span className="caret" aria-hidden="true" /> : null}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
          <span className="sr-only">Zigh Rountree-Custer</span>
          <span aria-hidden="true">
            {intro.done ? "Zigh Rountree-Custer" : intro.text(1)}
            {intro.caret === 1 ? <span className="caret" /> : null}
          </span>
        </h1>
        <p className="mt-3 text-lg text-ink">Aspiring Penetration Tester | SOC Analyst</p>
        <p className="mt-2 min-h-6 font-mono text-sm text-muted">
          {intro.done
            ? "USMC veteran | moving into cybersecurity | builds apps and sites"
            : intro.text(2)}
          {intro.caret === 2 ? <span className="caret" aria-hidden="true" /> : null}
        </p>
        {!intro.done ? (
          <button type="button" className="btn mt-4" onClick={intro.skip}>
            Skip
          </button>
        ) : null}
      </section>

      <p className="mt-6 max-w-3xl text-lg">
        U.S. Marine Corps veteran moving into cybersecurity. I also build apps and sites.
      </p>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        {[
          ["Track", "Aspiring Penetration Tester | SOC Analyst"],
          ["Study", "Golden Gate University, A.A. starts Jan 2027"],
          ["Build", "App and site development"],
          ["Base", "Nashville, TN, open to remote"],
        ].map(([key, value]) => (
          <div key={key} className="card px-4 py-4">
            <dt className="font-mono text-xs text-crimson-text">{key}</dt>
            <dd className="mt-1">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {STATS.map((stat) => (
          <Stat key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <Link className="btn" to="/experience">
          See my experience
        </Link>
        <Link className="btn btn-ghost" to="/labs">
          See my labs
        </Link>
      </div>

      <p className="mt-6 max-w-3xl text-ink">
        What I'm looking for: entry-level penetration testing, SOC analyst, website development, and app development roles, Nashville TN or remote.
      </p>
    </Shell>
  );
}

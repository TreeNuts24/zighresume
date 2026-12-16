import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/education")({
  component: EducationPage,
  head: () => ({
    links: [{ rel: "canonical", href: "https://zighresume.com/education" }],
    meta: [
      { name: "robots", content: "index, follow" },
      { property: "og:url", content: "https://zighresume.com/education" },
      { title: "Education | Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "A.A. in General Studies (hybrid), Golden Gate University, starting January 2027. Penn Foster diploma. NexGenT programs completed in 2026.",
      },
    ],
  }),
});

function EducationPage() {
  return (
    <Shell page="education">
      <p className="font-mono text-sm text-crimson-text">06 / education</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Education</h1>
      <div className="mt-6 grid max-w-3xl gap-3">
        <article className="card p-4 sm:p-5">
          <p className="font-mono text-xs text-signal">Upcoming</p>
          <h2 className="mt-2 text-xl font-semibold">Golden Gate University</h2>
          <p className="mt-2">A.A. in General Studies (hybrid), Golden Gate University, starting January 2027. Not finished.</p>
        </article>
        <article className="card p-4 sm:p-5">
          <h2 className="text-xl font-semibold">Penn Foster High School</h2>
          <p className="mt-2">High School Diploma, February 2018.</p>
        </article>
        <article className="card p-4 sm:p-5">
          <h2 className="text-xl font-semibold">NexGenT programs</h2>
          <p className="mt-2">Full Stack Network Associate (Sep 2026) and Cyber Security Associate (Oct 2026), both completed.</p>
        </article>
        <article className="card p-4 sm:p-5">
          <h2 className="text-xl font-semibold">Military schooling</h2>
          <p className="mt-2">
            The training timeline is on the About page.{" "}
            <Link className="text-signal underline" to="/about" hash="training">
              Open the training timeline
            </Link>
            .
          </p>
        </article>
      </div>
    </Shell>
  );
}

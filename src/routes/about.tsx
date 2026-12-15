import { createFileRoute } from "@tanstack/react-router";
import { AWARDS, SERVICE } from "@/data/resume";
import { Shell } from "@/components/shell";
import { Fold } from "@/components/ui";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    links: [{ rel: "canonical", href: "https://zighresume.com/about" }],
    meta: [
      { name: "robots", content: "index, follow" },
      { property: "og:url", content: "https://zighresume.com/about" },
      { title: "About | Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "Infantry mortarman, U.S. Marine Corps, March 2018 to July 2024. A.A. in General Studies (hybrid), Golden Gate University, starting January 2027.",
      },
    ],
  }),
});

function AboutPage() {
  return (
    <Shell page="about">
      <p className="font-mono text-sm text-crimson-text">01 / about</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">About</h1>
      <div className="mt-6 max-w-3xl space-y-4">
        <p>
          I served 6+ years as a U.S. Marine Corps infantry mortarman from March 2018 to July 2024 and was honorably discharged. I completed two overseas deployments, in the Indo-Pacific and the Middle East. The work was a crew, a radio, a clock, and full accountability of the gear.
        </p>
        <p>
          After the Corps I was Patrol Operations Lieutenant at Archangel Protective Services in Nashville from May 2025 to June 2026. That work was site coverage, incident response, and the written report after.
        </p>
        <p>
          I am training for entry-level pentesting and SOC analyst work, and I am learning web and app development as an apprentice, not as prior agency work. A.A. in General Studies (hybrid), Golden Gate University, starting January 2027.
        </p>
      </div>
      <h2 className="mt-10 text-2xl font-semibold">Service</h2>
      <div className="mt-4 grid max-w-3xl gap-3">
        {SERVICE.map((item) => (
          <Fold key={item.title} id={"id" in item ? item.id : undefined} title={item.title}>
            {"body" in item ? (
              <p>{item.body}</p>
            ) : (
              <ul className="list-disc space-y-2 pl-5">
                {AWARDS.map((award) => (
                  <li key={award}>{award}</li>
                ))}
              </ul>
            )}
          </Fold>
        ))}
      </div>
      <p className="mt-8 font-mono text-sm text-signal">Interests: cybersecurity, app and site development, coaching.</p>
    </Shell>
  );
}

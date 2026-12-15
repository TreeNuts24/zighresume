import { createFileRoute } from "@tanstack/react-router";
import { CERT_GROUPS } from "@/data/resume";
import { Shell } from "@/components/shell";
import { Fold } from "@/components/ui";

export const Route = createFileRoute("/certifications")({
  component: CertificationsPage,
  head: () => ({
    links: [{ rel: "canonical", href: "https://zighresume.com/certifications" }],
    meta: [
      { name: "robots", content: "index, follow" },
      { property: "og:url", content: "https://zighresume.com/certifications" },
      { title: "Certifications | Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "Completed NexGenT NCSA and FSNA, TryHackMe Pre Security, armed security and safety credentials, and coaching certifications.",
      },
    ],
  }),
});

function CertificationsPage() {
  return (
    <Shell page="certifications">
      <p className="font-mono text-sm text-crimson-text">03 / certifications</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Certifications</h1>
      <div className="mt-8 grid max-w-3xl gap-8">
        {CERT_GROUPS.map((group) => (
          <section key={group.heading}>
            <h2 className="text-xl font-semibold">{group.heading}</h2>
            <p className="mt-1 font-mono text-sm text-signal">{group.note}</p>
            <div className="mt-3 grid gap-3">
              {group.items.map((item) => (
                <Fold key={item} title={item}>
                  <p>Listed on my record. I do not post license numbers or scans here.</p>
                </Fold>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-8 font-mono text-sm text-muted">Verification available on request through LinkedIn.</p>
    </Shell>
  );
}

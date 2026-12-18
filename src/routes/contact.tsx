import { createFileRoute } from "@tanstack/react-router";
import { CONTACT, LINKS } from "@/data/resume";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    links: [{ rel: "canonical", href: "https://zighresume.com/contact" }],
    meta: [
      { name: "robots", content: "index, follow" },
      { property: "og:url", content: "https://zighresume.com/contact" },
      { title: "Contact | Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "Email zighsecdev@gmail.com. Entry-level pentesting, SOC analyst, and apprentice web and app roles in Nashville, TN or remote.",
      },
    ],
  }),
});

function ContactPage() {
  return (
    <Shell page="contact">
      <p className="font-mono text-sm text-crimson-text">07 / contact</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Let's connect</h1>
      <div className="mt-6 flex max-w-xl flex-col gap-3">
        <a className="btn" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
        <a className="btn btn-ghost" href={CONTACT.resume} download>
          Download resume PDF
        </a>
        {LINKS.map((link) => (
          <a key={link.href} className="btn btn-ghost" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
      <p className="mt-6 max-w-2xl">Ten minutes is enough to see the fit. Nashville and Middle Tennessee, or remote.</p>
    </Shell>
  );
}

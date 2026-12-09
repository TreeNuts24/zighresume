import { createFileRoute } from "@tanstack/react-router";
import { LINKS } from "@/data/resume";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact | Zigh Rountree-Custer" },
      {
        name: "description",
        content:
          "The best way to reach me is LinkedIn. I'm looking for entry-level penetration testing, SOC analyst, website development, and app development roles in Nashville, TN or remote.",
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
        {LINKS.map((link) => (
          <a key={link.href} className="btn" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
      <p className="mt-6 max-w-2xl">
        The best way to reach me is LinkedIn. I'm looking for entry-level penetration testing, SOC analyst, website development, and app development roles in Nashville, TN or remote.
      </p>
    </Shell>
  );
}

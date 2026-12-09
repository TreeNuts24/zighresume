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
          "NexGenT NCSA hands-on labs, September 2026, with a written evidence report. Home lab is ongoing. A Wazuh and Active Directory lab is in progress.",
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
        <h2 className="text-xl font-semibold">Home lab environment (ongoing, 2026 to present)</h2>
        <p className="mt-3">
          VirtualBox on Windows 11 with isolated lab networks. Kali Linux, Metasploitable2, OpenVAS, Ubuntu Server, and Windows 11 guests. Nmap and OpenVAS scans against vulnerable targets. Wireshark with Npcap traffic analysis. OWASP Juice Shop tested with Burp Suite and OWASP ZAP. hashcat and VeraCrypt practice.
        </p>
      </article>
      <article className="card mt-4 max-w-3xl p-4 sm:p-6">
        <h2 className="text-xl font-semibold">This website</h2>
        <p className="mt-3">
          A multi-page site I designed and built with Grok. The code is in a public GitHub repo. For now that link is{" "}
          <a className="text-signal underline" href="https://github.com/TreeNuts24" target="_blank" rel="noopener noreferrer">
            github.com/TreeNuts24
          </a>
          .
        </p>
      </article>
      <article className="card mt-4 max-w-3xl border-crimson p-4 sm:p-6">
        <p className="badge-progress">IN PROGRESS</p>
        <h2 className="mt-3 text-xl font-semibold">Currently building</h2>
        <p className="mt-3">
          Wazuh SIEM and Active Directory detection lab, simulating attacks, mapping them to MITRE ATT&CK, and tuning detections. This is not finished, and I am not listing results.
        </p>
      </article>
    </Shell>
  );
}

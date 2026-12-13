export type TermState = { cwd: string[] };

type FileNode = { kind: "file"; name: string; body: string };
type DirNode = { kind: "dir"; name: string; kids: Node[] };
type Node = FileNode | DirNode;

const WHY = `What you do not have to teach me
Scope discipline. I stay inside the task I was given.
Documentation. I write the steps, the result, and what I did not prove.
Feedback. I take a correction, apply it, and do not argue with the standard.
Reliability under pressure. The report still goes out when the timeline is tight.

What I am not
I am not a senior tester, and I have no agency web or app experience.
I am starting a Cybersecurity degree at Golden Gate University in January 2027.
I am looking for entry-level pentesting or SOC work, and apprentice web and app work.`;

const METHOD = `How I approach a problem, a lab, or a target
1. Scope. Write down what is in bounds before I touch a tool.
2. Recon. Map the target. Nmap, and only then the next tool.
3. Document while I work. Commands, timestamps, and what I expected.
4. Verify. A finding is not a finding until I can show it again.
5. Report. Short, factual, and separated from guesses.

Lab example, NexGenT NCSA, September 2026
Recon, an OpenVAS assessment, an isolated exploit lab, hash cracking, a wireless scan.
Packet-capture, memory-dump, and file-carving work, then a written evidence report.
Targets were intentionally vulnerable machines in an isolated lab.`;

const DEV = `Why web and app work is on my list
I am learning how systems are built because that is part of learning how they break.
I shipped this resume site. That is apprentice work, not prior agency experience.
I care about a clean, readable, secure page from the first layout.
Primary target is still entry-level pentesting and SOC. Web and app work is the second track.`;

const ROADMAP = `Near-term plan
Primary: entry-level penetration testing and offensive security.
Backup: entry-level SOC analyst.
Also: entry-level or apprentice web and app development. Active learning, not a past job.
School: starting a Cybersecurity degree at Golden Gate University in January 2027.
Practice: TryHackMe and a home lab, ongoing. NexGenT NCSA and FSNA are already complete.`;

const FLAG = `FLAG{document-verify-report}
You found the hidden file.
I write the scope down, I verify the result, and I keep the report clean.
If that is the junior you want on a team, email zghaykub@gmail.com and take 10 minutes.`;

const ABOUT = `Zigh Rountree-Custer
6-year U.S. Marine Corps veteran. Infantry mortarman, March 2018 to July 2024. Honorable discharge.
Starting a Cybersecurity degree at Golden Gate University in January 2027. Starting, not finished.
Primary target: entry-level penetration testing and SOC analyst roles.
Secondary: entry-level web and app development. Active learning, not prior agency work.
Nashville, TN. Open to Nashville, Middle Tennessee, or remote.`;

const CYBER = `Offensive labs
Nmap, OpenVAS, Burp Suite, OWASP ZAP, Metasploit, hashcat, airodump-ng, OWASP Juice Shop, TryHackMe.
NCSA labs: recon scans, an OpenVAS assessment, an isolated exploit lab, hash cracking, and a wireless scan.
Juice Shop tested with Burp and ZAP. Lab targets only.

SOC, defensive, and monitoring
Wireshark, Volatility 3, foremost, alert triage, log analysis, incident response, IOCs, threat detection.
SIEM concepts, MITRE ATT&CK, CIA triad, and security controls are study-level. Not a finished detection lab.
Packet-capture, memory-dump, and file-carving labs, plus a written evidence report.

Scripting used on those labs
Basic Python, a Python port scanner, cryptography labs, and VeraCrypt in the home lab.`;

const NETWORK = `Networking and operating systems
TCP/IP, OSI model, subnetting, VLANs, routing, DNS, DHCP, HTTP(S), secure protocols, Cisco Packet Tracer.
Kali Linux, Ubuntu Server, Windows 11, the Linux command line, and VirtualBox.
NexGenT Full Stack Network Associate, September 2026.
Home lab: Kali, Ubuntu Server, and Windows guests in VirtualBox.`;

const WEB = `Web and app development
This live resume site. Responsive layout. Readable page structure.
Apprentice level. Not prior agency work.
I build pages so I can see how a site is put together, and how a sloppy one fails.`;

const OPS = `Operational execution and documentation
Documentation, SOP adherence, incident reports, troubleshooting under pressure, team leadership, reliability.
NCSA evidence report.
Armed security officer, Archangel Protective Services, Nashville, May 2025 to June 2026: site coverage, incident response, and the written report after.
Six years of Marine Corps accountability. Two overseas deployments.`;

const LAB_FOCUS = `Hands-on focus
TryHackMe Pre Security, completed September 2026. Daily practice is ongoing. No public write-up yet.
Home lab on VirtualBox: Kali Linux, Ubuntu Server, and Windows guests.
Tools in rotation: Nmap, OpenVAS, Wireshark, Burp Suite, OWASP ZAP, hashcat, VeraCrypt, OWASP Juice Shop.`;

const LAB_METHOD = `Lab method
Scope the box. Recon before exploitation. Save the command and the output.
Verify the finding on the same isolated target. Write what is proven and what is only a guess.
NexGenT NCSA, September 2026, ended in a written evidence report.`;

const LAB_TRACK = `Learning track
Done: NexGenT Full Stack Network Associate, September 2026.
Done: NexGenT Cyber Security Associate, October 2026, including the hands-on labs.
Done: TryHackMe Pre Security, September 2026.
Next: keep the home lab and TryHackMe reps going while the Golden Gate University Cybersecurity degree starts in January 2027.
Open slot: a public lab write-up. Nothing is invented in that slot yet.`;

const EDUCATION = `Education
Golden Gate University. Cybersecurity degree. Starting January 2027. Not finished.
NexGenT Full Stack Network Associate, September 2026.
NexGenT Cyber Security Associate, October 2026.
TryHackMe Pre Security, completed September 2026.
Penn Foster High School diploma, February 2018.`;

const EXECUTION = `U.S. Marine Corps, March 2018 to July 2024
Infantry mortarman. Honorable discharge. Two overseas deployments, Indo-Pacific and Middle East.

What transfers to a security or engineering team
I wrote to the standard: reports, checklists, and accountability.
I followed the SOP when the timeline was tight.
I troubleshot gear and communications under pressure.
I trained people and stayed on the next task.
I kept accountability of weapons, optics, radios, and up to $2 million in deployed equipment.
I coordinated time-sensitive work with a set procedure and a written result.`;

const AWARDS = `Awards
Marine Corps Good Conduct Medal
National Defense Service Medal
Global War on Terrorism Expeditionary Medal
Global War on Terrorism Service Medal
Sea Service Deployment Ribbon (2)
Expert Rifle Qualification Badge (2)
Marksman Pistol Qualification Badge`;

const CONTACT = `Contact
Email: zghaykub@gmail.com
GitHub: https://github.com/TreeNuts24
LinkedIn: https://www.linkedin.com/in/zighrountreecuster
TryHackMe: https://tryhackme.com/p/zghaykub
Nashville, TN. Open to Nashville, Middle Tennessee, or remote.
Ten minutes is enough to see the fit.`;

function file(name: string, body: string): FileNode {
  return { kind: "file", name, body };
}

function dir(name: string, kids: Node[]): DirNode {
  return { kind: "dir", name, kids };
}

const HIDDEN_NOTES: FileNode[] = [
  file("why-hire-me", WHY),
  file("methodology", METHOD),
  file("dev-angle", DEV),
  file("career-roadmap", ROADMAP),
  file("flag.txt", FLAG),
];

const ROOT: DirNode = dir("", [
  file("about.txt", ABOUT),
  file("education.txt", EDUCATION),
  file("contact.txt", CONTACT),
  dir("skills", [
    file("cybersecurity.txt", CYBER),
    file("networking_os.txt", NETWORK),
    file("web_dev.txt", WEB),
    file("operations.txt", OPS),
  ]),
  dir("labs", [file("focus.txt", LAB_FOCUS), file("methodology.txt", LAB_METHOD), file("track.txt", LAB_TRACK)]),
  dir("military", [file("execution.txt", EXECUTION), file("awards.txt", AWARDS)]),
  dir(".hidden", HIDDEN_NOTES),
  file(".why-hire-me", WHY),
  file(".methodology", METHOD),
  file(".dev-angle", DEV),
  file(".career-roadmap", ROADMAP),
  file(".flag.txt", FLAG),
]);

export const COMMANDS = [
  "help",
  "whoami",
  "skills",
  "resume",
  "contact",
  "ls",
  "cd",
  "pwd",
  "cat",
  "tree",
  "find",
  "grep",
  "history",
  "clear",
  "open",
] as const;

const PAGES = ["home", "about", "experience", "certifications", "labs", "skills", "education", "contact"] as const;

export function formatCwd(cwd: string[]) {
  return cwd.length ? `~/${cwd.join("/")}` : "~";
}

export function promptFor(cwd: string[]) {
  return `guest@zigh:${formatCwd(cwd)}$`;
}

function hidden(name: string) {
  return name.startsWith(".");
}

function resolve(cwd: string[], raw: string): { ok: true; path: string[]; node: Node } | { ok: false; error: string } {
  const text = raw.trim();
  if (!text || text === "~") return { ok: true, path: [], node: ROOT };
  const absolute = text.startsWith("/") || text.startsWith("~");
  const cleaned = text.replace(/^~\/?/, "").replace(/^\//, "");
  const parts = (absolute ? [] : [...cwd]).concat(cleaned.split("/").filter((part) => part && part !== "."));
  const stack: string[] = [];
  for (const part of parts) {
    if (part === "..") {
      stack.pop();
      continue;
    }
    stack.push(part);
  }
  let node: Node = ROOT;
  for (const part of stack) {
    if (node.kind !== "dir") return { ok: false, error: `Not a directory: ${formatCwd(stack)}` };
    const next: Node | undefined = node.kids.find((kid) => kid.name === part);
    if (!next) return { ok: false, error: `No such path: ${raw}` };
    node = next;
  }
  return { ok: true, path: stack, node };
}

function visibleKids(node: DirNode, all: boolean) {
  return node.kids.filter((kid) => all || !hidden(kid.name)).sort((a, b) => a.name.localeCompare(b.name));
}

function entry(node: Node, long: boolean) {
  const slash = node.kind === "dir" ? "/" : "";
  if (!long) return `${node.name}${slash}`;
  const mode = node.kind === "dir" ? "drwxr-xr-x" : "-rw-r--r--";
  return `${mode}  ${node.name}${slash}`;
}

function listDir(node: DirNode, all: boolean, long: boolean) {
  const kids = visibleKids(node, all);
  const lines = all ? [long ? "drwxr-xr-x  ." : ".", long ? "drwxr-xr-x  .." : ".."] : [];
  return lines.concat(kids.map((kid) => entry(kid, long)));
}

function walk(node: DirNode, path: string[], all: boolean, visit: (path: string[], node: Node) => void) {
  for (const kid of visibleKids(node, all)) {
    const next = [...path, kid.name];
    visit(next, kid);
    if (kid.kind === "dir") walk(kid, next, all, visit);
  }
}

function rel(path: string[]) {
  return path.join("/") || ".";
}

function search(keyword: string) {
  const needle = keyword.toLowerCase();
  const hits: string[] = [];
  walk(ROOT, [], true, (path, node) => {
    const name = path[path.length - 1] ?? "";
    if (name.toLowerCase().includes(needle)) hits.push(rel(path));
    if (node.kind === "file") {
      for (const line of node.body.split("\n")) {
        if (line.toLowerCase().includes(needle)) hits.push(`${rel(path)}: ${line}`);
      }
    }
  });
  return hits;
}

function treeLines(node: DirNode, prefix: string, all: boolean): string[] {
  const kids = visibleKids(node, all);
  const lines: string[] = [];
  kids.forEach((kid, index) => {
    const last = index === kids.length - 1;
    const branch = last ? "└── " : "├── ";
    const slash = kid.kind === "dir" ? "/" : "";
    lines.push(`${prefix}${branch}${kid.name}${slash}`);
    if (kid.kind === "dir") lines.push(...treeLines(kid, prefix + (last ? "    " : "│   "), all));
  });
  return lines;
}

function tokenize(input: string) {
  const tokens: string[] = [];
  let current = "";
  let quote = "";
  for (const char of input.trim()) {
    if (quote) {
      if (char === quote) quote = "";
      else current += char;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (/\s/.test(char)) {
      if (current) tokens.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  if (current) tokens.push(current);
  return tokens;
}

function flags(args: string[]) {
  const set = new Set<string>();
  const rest: string[] = [];
  for (const arg of args) {
    if (arg.startsWith("-") && arg.length > 1) {
      if (arg.startsWith("--")) set.add(arg);
      else for (const char of arg.slice(1)) set.add(char);
    } else rest.push(arg);
  }
  return { set, rest };
}

export type ExecResult = { state: TermState; output: string[]; clear?: boolean; open?: string };

export function exec(state: TermState, raw: string, history: string[] = []): ExecResult {
  const tokens = tokenize(raw);
  const cmd = tokens[0]?.toLowerCase() ?? "";
  const args = tokens.slice(1);
  if (!cmd) return { state, output: [] };
  if (cmd === "clear") return { state, output: [], clear: true };
  if (cmd === "help") {
    return {
      state,
      output: [
        "help                 command list",
        "whoami [--verbose]   short professional snapshot",
        "skills [--deep]      skill files, or the full text",
        "resume               one-screen summary",
        "contact              email, GitHub, availability",
        "ls [-a|-la] [path]   list a directory",
        "cd [path]            change directory",
        "pwd                  print working directory",
        "cat <file>           read a file",
        "tree [-a]            show folders and files",
        "find <keyword>       search names and text, including hidden files",
        "grep <keyword>       search file text, including hidden files",
        "history              commands you have run",
        "clear                clear the screen",
        "open <page>          open a page on this site",
        "Tip: curious reviewers try `ls -la`, `find`, or `grep`.",
      ],
    };
  }
  if (cmd === "pwd") return { state, output: [formatCwd(state.cwd)] };
  if (cmd === "whoami") {
    const verbose = args.includes("--verbose") || args.includes("-v");
    if (!verbose) {
      return {
        state,
        output: [
          "Zigh Rountree-Custer. 6-year U.S. Marine Corps veteran.",
          "Starting a Cybersecurity degree at Golden Gate University in January 2027.",
          "Entry-level pentesting and SOC. Apprentice web and app work.",
        ],
      };
    }
    return { state, output: ABOUT.split("\n") };
  }
  if (cmd === "contact") return { state, output: CONTACT.split("\n") };
  if (cmd === "resume") {
    return {
      state,
      output: [
        "Zigh Rountree-Custer",
        "6-year U.S. Marine Corps veteran. Infantry mortarman, 2018 to 2024. Honorable discharge.",
        "Starting a Cybersecurity degree at Golden Gate University in January 2027.",
        "Primary: entry-level penetration testing and SOC analyst.",
        "Secondary: entry-level web and app development. Active learning, not prior agency work.",
        "Nashville / Middle TN or remote. zghaykub@gmail.com",
        "Read about.txt, skills/, labs/, military/, education.txt, and contact.txt.",
      ],
    };
  }
  if (cmd === "skills") {
    if (args.includes("--deep")) return { state, output: ["# skills/cybersecurity.txt", ...CYBER.split("\n"), "", "# skills/networking_os.txt", ...NETWORK.split("\n"), "", "# skills/web_dev.txt", ...WEB.split("\n"), "", "# skills/operations.txt", ...OPS.split("\n")] };
    return { state, output: ["skills/cybersecurity.txt", "skills/networking_os.txt", "skills/web_dev.txt", "skills/operations.txt", "Run skills --deep or cat a file."] };
  }
  if (cmd === "cd") {
    const target = args[0] ?? "~";
    const found = resolve(state.cwd, target);
    if (!found.ok) return { state, output: [`cd: ${found.error}`] };
    if (found.node.kind !== "dir") return { state, output: [`cd: ${target}: not a directory`] };
    return { state: { cwd: found.path }, output: [] };
  }
  if (cmd === "ls") {
    const { set, rest } = flags(args);
    const all = set.has("a");
    const long = set.has("l");
    const target = rest[0] ?? ".";
    const found = resolve(state.cwd, target);
    if (!found.ok) return { state, output: [`ls: ${found.error}`] };
    if (found.node.kind === "file") return { state, output: [entry(found.node, long)] };
    const lines = listDir(found.node, all, long);
    return { state, output: lines.length ? lines : ["(empty)"] };
  }
  if (cmd === "cat") {
    if (!args[0]) return { state, output: ["cat: missing file"] };
    const found = resolve(state.cwd, args[0]);
    if (!found.ok) return { state, output: [`cat: ${found.error}`] };
    if (found.node.kind !== "file") return { state, output: [`cat: ${args[0]}: is a directory`] };
    return { state, output: found.node.body.split("\n") };
  }
  if (cmd === "tree") {
    const { set, rest } = flags(args);
    const found = resolve(state.cwd, rest[0] ?? ".");
    if (!found.ok) return { state, output: [`tree: ${found.error}`] };
    if (found.node.kind !== "dir") return { state, output: [found.node.name] };
    const label = found.path.length ? found.path[found.path.length - 1] : ".";
    return { state, output: [`${label}`, ...treeLines(found.node, "", set.has("a"))] };
  }
  if (cmd === "find" || cmd === "grep") {
    const keyword = args.filter((arg) => !arg.startsWith("-")).join(" ");
    if (!keyword) return { state, output: [`${cmd}: give a keyword. Example: ${cmd} pentest`] };
    const hits = search(keyword).filter((hit) => cmd === "find" || hit.includes(": "));
    if (!hits.length) return { state, output: [`${cmd}: no matches for ${keyword}`] };
    return { state, output: hits };
  }
  if (cmd === "open") {
    const name = (args[0] ?? "").toLowerCase();
    const match = PAGES.find((page) => page === name);
    if (!match) return { state, output: [`open: unknown page. Try: ${PAGES.join(", ")}`] };
    return { state, output: [`Opening ${match}.`], open: match === "home" ? "/" : `/${match}` };
  }
  if (cmd === "history") {
    return { state, output: history.length ? history.map((line, index) => `${index + 1}  ${line}`) : ["No commands yet."] };
  }
  return { state, output: [`${cmd}: command not found. Type help.`] };
}

function childNames(dir: DirNode, prefix: string) {
  const showHidden = prefix.startsWith(".");
  return dir.kids.filter((kid) => showHidden || !hidden(kid.name)).map((kid) => kid.name + (kid.kind === "dir" ? "/" : ""));
}

export function suggest(cwd: string[], buffer: string): { next: string; options: string[] } {
  const endsWithSpace = /\s$/.test(buffer);
  const tokens = tokenize(buffer);
  if (!tokens.length) return { next: buffer, options: [...COMMANDS] };
  const commandDone = tokens.length > 1 || endsWithSpace;
  if (!commandDone) {
    const options = COMMANDS.filter((command) => command.startsWith(tokens[0].toLowerCase()));
    if (options.length === 1) return { next: options[0], options };
    return { next: fillToken(buffer, tokens[0], sharedStart(options)), options };
  }
  const command = tokens[0].toLowerCase();
  const partial = endsWithSpace ? "" : tokens[tokens.length - 1];
  if (partial.startsWith("-")) {
    const flagOptions = flagsFor(command).filter((flag) => flag.startsWith(partial));
    if (flagOptions.length === 1) return { next: swapLast(buffer, flagOptions[0]), options: flagOptions };
    return { next: buffer, options: flagOptions };
  }
  if (command === "open") {
    const options = PAGES.filter((page) => page.startsWith(partial.toLowerCase()));
    if (options.length === 1) return { next: swapLast(buffer, options[0]), options };
    return { next: buffer, options: [...options] };
  }
  if (!["ls", "cd", "cat", "tree", "grep", "find"].includes(command)) return { next: buffer, options: [] };
  const slash = partial.lastIndexOf("/");
  const dirPart = slash >= 0 ? partial.slice(0, slash + 1) : "";
  const base = slash >= 0 ? partial.slice(slash + 1) : partial;
  const found = resolve(cwd, dirPart || ".");
  if (!found.ok || found.node.kind !== "dir") return { next: buffer, options: [] };
  const options = childNames(found.node, base).filter((name) => name.startsWith(base));
  if (!options.length) return { next: buffer, options: [] };
  if (options.length === 1) return { next: swapLast(buffer, `${dirPart}${options[0]}`), options };
  return { next: swapLast(buffer, `${dirPart}${sharedStart(options)}`), options };
}

function flagsFor(command: string) {
  if (command === "ls") return ["-a", "-l", "-la", "-al"];
  if (command === "tree") return ["-a"];
  if (command === "whoami") return ["--verbose"];
  if (command === "skills") return ["--deep"];
  return [];
}

function sharedStart(values: string[]) {
  if (!values.length) return "";
  let prefix = values[0];
  for (const value of values.slice(1)) {
    while (!value.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix;
}

function fillToken(buffer: string, token: string, next: string) {
  return buffer.slice(0, buffer.length - token.length) + next;
}

function swapLast(buffer: string, next: string) {
  const trimmed = buffer.trimEnd();
  const tokens = tokenize(trimmed);
  const last = tokens[tokens.length - 1] ?? "";
  if (/\s$/.test(buffer)) return `${buffer}${next}`;
  return trimmed.slice(0, trimmed.length - last.length) + next;
}

export const QUICK_COMMANDS = ["help", "whoami", "ls", "skills --deep", "resume", "contact"] as const;

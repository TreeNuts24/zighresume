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
A.A. in General Studies (hybrid), Golden Gate University, starting January 2027.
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
Targets were intentionally vulnerable machines in an isolated lab. The wireless scan used an isolated, authorized test access point.`;

const DEV = `Why web and app work is on my list
I am learning how systems are built because that is part of learning how they break.
I shipped this resume site. That is apprentice work, not prior agency experience.
I care about a clean, readable, secure page from the first layout.
Primary target is still entry-level pentesting and SOC. Web and app work is the second track.`;

const ROADMAP = `Near-term plan
Primary: entry-level penetration testing and offensive security.
Backup: entry-level SOC analyst.
Also: entry-level or apprentice web and app development. Active learning, not a past job.
School: A.A. in General Studies (hybrid), Golden Gate University, starting January 2027.
Practice: TryHackMe and a home lab, ongoing. NexGenT NCSA and FSNA are already complete.`;

const FLAG = `FLAG{document-verify-report}
You found the hidden file.
I write the scope down, I verify the result, and I keep the report clean.
If that is the junior you want on a team, email zghaykub@gmail.com and take 10 minutes.`;

const ABOUT = `Zigh Rountree-Custer
6+ years as a U.S. Marine Corps veteran. Infantry mortarman, March 2018 to July 2024. Honorable discharge.
A.A. in General Studies (hybrid), Golden Gate University, starting January 2027. Starting, not finished.
Primary target: entry-level penetration testing and SOC analyst roles.
Secondary: entry-level web and app development. Active learning, not prior agency work.
Nashville, TN. Open to Nashville, Middle Tennessee, or remote.`;

const CYBER = `Offensive labs
Nmap, OpenVAS, Burp Suite, OWASP ZAP, Metasploit, hashcat, airodump-ng, OWASP Juice Shop, TryHackMe.
NCSA labs: recon scans, an OpenVAS assessment, an isolated exploit lab, hash cracking, and a wireless scan.
Juice Shop tested with Burp and ZAP. Lab targets only.

SOC, defensive, and monitoring
Wireshark, Volatility 3, foremost, alert triage, log analysis, incident response, IOCs.
SIEM concepts, MITRE ATT&CK, CIA triad, and security controls are study-level. Not a finished detection lab.
Packet-capture, memory-dump, and file-carving labs, plus a written evidence report.

Scripting used on those labs
Basic Python, a Python port scanner, cryptography labs, and VeraCrypt in the home lab.`;

const NETWORK = `Networking and operating systems
TCP/IP, OSI model, subnetting, VLANs, routing, DNS, DHCP, HTTP(S), SSH, TLS/HTTPS, DNSSEC, Cisco Packet Tracer.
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
Patrol Operations Lieutenant, Archangel Protective Services, Nashville, May 2025 to June 2026: site coverage, incident response, and the written report after.
6+ years of Marine Corps accountability. Two overseas deployments.`;

const LAB_FOCUS = `Hands-on focus
TryHackMe Pre Security, completed September 2026. Lab work on TryHackMe and the home lab is ongoing. No public write-up yet.
Home lab on VirtualBox: Kali Linux, Ubuntu Server, and Windows guests.
Tools in rotation: Nmap, OpenVAS, Wireshark, Burp Suite, OWASP ZAP, hashcat, VeraCrypt, OWASP Juice Shop.`;

const LAB_METHOD = `Lab method
Scope the box. Recon before exploitation. Save the command and the output.
Verify the finding on the same isolated target. Write what is proven and what is only a guess.
NexGenT NCSA hands-on labs, September 2026, ended in a written evidence report. The NCSA credential was issued in October 2026.`;

const LAB_TRACK = `Learning track
Done: NexGenT Full Stack Network Associate, September 2026.
Done: NexGenT Cyber Security Associate, October 2026, including the hands-on labs.
Done: TryHackMe Pre Security, September 2026.
Next: keep the home lab and TryHackMe reps going. A.A. in General Studies (hybrid), Golden Gate University, starting January 2027.
Open slot: a public lab write-up. Nothing is invented in that slot yet.`;

const EDUCATION = `Education
A.A. in General Studies (hybrid), Golden Gate University, starting January 2027. Not finished.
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

const OPEN_PAGES: Record<string, string> = {
  home: "/",
  about: "/about",
  experience: "/experience",
  certifications: "/certifications",
  labs: "/labs",
  skills: "/skills",
  education: "/education",
  contact: "/contact",
  links: "/links",
  projects: "/#projects",
  resume: "/resume.pdf",
};

const PAGE_NAMES = Object.keys(OPEN_PAGES);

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

function parseFlags(cmd: string, args: string[], short: string, long: string[]) {
  const flags = new Set<string>();
  const rest: string[] = [];
  const allowedShort = new Set(short.split(""));
  const allowedLong = new Set(long);
  for (const arg of args) {
    if (arg === "--") continue;
    if (arg.startsWith("--")) {
      if (!allowedLong.has(arg)) return { ok: false as const, error: `${cmd}: unknown option -- ${arg}` };
      flags.add(arg);
      continue;
    }
    if (arg.startsWith("-") && arg.length > 1) {
      for (const char of arg.slice(1)) {
        if (!allowedShort.has(char)) return { ok: false as const, error: `${cmd}: unknown option -- -${char}` };
        flags.add(char);
      }
      continue;
    }
    rest.push(arg);
  }
  return { ok: true as const, flags, rest };
}

function bytesOf(node: Node) {
  return node.kind === "dir" ? 4096 : node.body.length;
}

function humanSize(bytes: number) {
  if (bytes < 1024) return String(bytes);
  return `${(bytes / 1024).toFixed(1)}K`;
}

function longEntry(name: string, node: Node | null, human: boolean) {
  const directory = name === "." || name === ".." || node?.kind === "dir";
  const mode = directory ? "drwxr-xr-x" : "-rw-r--r--";
  const size = node ? bytesOf(node) : 4096;
  const shown = human ? humanSize(size).padStart(6) : String(size).padStart(6);
  const slash = directory && name !== "." && name !== ".." ? "/" : "";
  return `${mode}  zigh  ${shown}  Dec 12 2026  ${name}${slash}`;
}

function listDir(node: DirNode, mode: "plain" | "almost" | "all", long: boolean, human: boolean) {
  const kids = visibleKids(node, mode !== "plain");
  const lines: string[] = [];
  if (mode === "all" || long) {
    lines.push(long ? longEntry(".", node, human) : ".");
    lines.push(long ? longEntry("..", null, human) : "..");
  }
  for (const kid of kids) {
    if (mode === "almost" && (kid.name === "." || kid.name === "..")) continue;
    lines.push(long ? longEntry(kid.name, kid, human) : entry(kid, false));
  }
  return lines;
}

export type ExecResult = { state: TermState; output: string[]; clear?: boolean; open?: string };

function globMatch(name: string, pattern: string) {
  const source = pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&").replaceAll("*", ".*").replaceAll("?", ".");
  return new RegExp(`^${source}$`).test(name);
}

function collect(node: DirNode, base: string[]) {
  const rows: { path: string[]; node: Node }[] = [];
  const visit = (dir: DirNode, path: string[]) => {
    for (const kid of [...dir.kids].sort((a, b) => a.name.localeCompare(b.name))) {
      const next = [...path, kid.name];
      rows.push({ path: next, node: kid });
      if (kid.kind === "dir") visit(kid, next);
    }
  };
  visit(node, base);
  return rows;
}

function showPath(base: string[], full: string[], fromRoot: boolean) {
  if (fromRoot) return `/${full.join("/")}`;
  if (base.length === 0) return `./${full.join("/")}`;
  return full.join("/");
}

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
        "help                     command list",
        "whoami [--verbose]       short professional snapshot",
        "skills [--deep]          skill files, or the full text",
        "resume                   one-screen summary",
        "contact                  email, GitHub, availability",
        "ls [-l|-al|-lah|-A|--all] [path]",
        "cd [path]                change directory",
        "pwd                      print working directory",
        "cat <file> [file...]     read one or more files",
        "tree [-a]                show folders and files",
        "find <keyword>           search names and text, including hidden files",
        "find . | find / | find <path> -name <pattern>",
        "grep [-i|-r] <keyword>   search file text, including hidden files",
        "history                  commands you have run",
        "clear                    clear the screen",
        "open <page>              home, about, experience, certifications, labs,",
        "                         skills, education, contact, links, projects, resume",
        "Tip: curious reviewers try `ls -la`, `find`, or `grep`.",
      ],
    };
  }
  if (cmd === "pwd") return { state, output: [formatCwd(state.cwd)] };
  if (cmd === "whoami") {
    const parsed = parseFlags(cmd, args, "v", ["--verbose"]);
    if (!parsed.ok) return { state, output: [parsed.error] };
    if (parsed.rest.length) return { state, output: ["whoami: extra operand"] };
    if (parsed.flags.has("v") || parsed.flags.has("--verbose")) return { state, output: ABOUT.split("\n") };
    return {
      state,
      output: [
        "Zigh Rountree-Custer. 6+ years as a U.S. Marine Corps veteran.",
        "A.A. in General Studies (hybrid), Golden Gate University, starting January 2027.",
        "Entry-level pentesting and SOC. Apprentice web and app work.",
      ],
    };
  }
  if (cmd === "contact") return { state, output: CONTACT.split("\n") };
  if (cmd === "resume") {
    return {
      state,
      output: [
        "Zigh Rountree-Custer",
        "6+ years as a U.S. Marine Corps veteran. Infantry mortarman, 2018 to 2024. Honorable discharge.",
        "A.A. in General Studies (hybrid), Golden Gate University, starting January 2027.",
        "Primary: entry-level penetration testing and SOC analyst.",
        "Secondary: entry-level web and app development. Active learning, not prior agency work.",
        "Nashville / Middle TN or remote. zghaykub@gmail.com",
        "Read about.txt, skills/, labs/, military/, education.txt, and contact.txt.",
      ],
    };
  }
  if (cmd === "skills") {
    const parsed = parseFlags(cmd, args, "", ["--deep"]);
    if (!parsed.ok) return { state, output: [parsed.error] };
    if (parsed.flags.has("--deep")) {
      return {
        state,
        output: ["# skills/cybersecurity.txt", ...CYBER.split("\n"), "", "# skills/networking_os.txt", ...NETWORK.split("\n"), "", "# skills/web_dev.txt", ...WEB.split("\n"), "", "# skills/operations.txt", ...OPS.split("\n")],
      };
    }
    return { state, output: ["skills/cybersecurity.txt", "skills/networking_os.txt", "skills/web_dev.txt", "skills/operations.txt", "Run skills --deep or cat a file."] };
  }
  if (cmd === "cd") {
    const parsed = parseFlags(cmd, args, "", []);
    if (!parsed.ok) return { state, output: [parsed.error] };
    const target = parsed.rest[0] ?? "~";
    const found = resolve(state.cwd, target);
    if (!found.ok) return { state, output: [`cd: ${found.error}`] };
    if (found.node.kind !== "dir") return { state, output: [`cd: ${target}: not a directory`] };
    return { state: { cwd: found.path }, output: [] };
  }
  if (cmd === "ls") {
    const parsed = parseFlags(cmd, args, "alAh", ["--all"]);
    if (!parsed.ok) return { state, output: [parsed.error] };
    const all = parsed.flags.has("a") || parsed.flags.has("--all");
    const almost = parsed.flags.has("A") && !all;
    const long = parsed.flags.has("l");
    const human = parsed.flags.has("h");
    const mode = all ? "all" : almost ? "almost" : "plain";
    const target = parsed.rest[0] ?? ".";
    const found = resolve(state.cwd, target);
    if (!found.ok) return { state, output: [`ls: ${found.error}`] };
    if (found.node.kind === "file") return { state, output: [long ? longEntry(found.node.name, found.node, human) : found.node.name] };
    return { state, output: listDir(found.node, mode, long, human) };
  }
  if (cmd === "cat") {
    const parsed = parseFlags(cmd, args, "", []);
    if (!parsed.ok) return { state, output: [parsed.error] };
    if (!parsed.rest.length) return { state, output: ["cat: missing file"] };
    const output: string[] = [];
    for (const name of parsed.rest) {
      const found = resolve(state.cwd, name);
      if (!found.ok) {
        output.push(`cat: ${found.error}`);
        continue;
      }
      if (found.node.kind !== "file") {
        output.push(`cat: ${name}: is a directory`);
        continue;
      }
      if (output.length) output.push("");
      output.push(...found.node.body.split("\n"));
    }
    return { state, output };
  }
  if (cmd === "tree") {
    const parsed = parseFlags(cmd, args, "a", ["--all"]);
    if (!parsed.ok) return { state, output: [parsed.error] };
    const found = resolve(state.cwd, parsed.rest[0] ?? ".");
    if (!found.ok) return { state, output: [`tree: ${found.error}`] };
    if (found.node.kind !== "dir") return { state, output: [found.node.name] };
    const label = found.path.length ? found.path[found.path.length - 1] : ".";
    return { state, output: [label, ...treeLines(found.node, "", parsed.flags.has("a") || parsed.flags.has("--all"))] };
  }
  if (cmd === "grep") {
    const parsed = parseFlags(cmd, args, "ir", []);
    if (!parsed.ok) return { state, output: [parsed.error] };
    const keyword = parsed.rest.join(" ");
    if (!keyword) return { state, output: ["grep: give a keyword. Example: grep pentest"] };
    const hits = search(keyword).filter((hit) => hit.includes(": "));
    if (!hits.length) return { state, output: [`grep: no matches for ${keyword}`] };
    return { state, output: hits };
  }
  if (cmd === "find") {
    let pathArg = "";
    let namePattern = "";
    const words: string[] = [];
    for (let index = 0; index < args.length; index += 1) {
      const arg = args[index];
      if (arg === "-name") {
        const pattern = args[index + 1];
        if (!pattern) return { state, output: ["find: missing argument to -name"] };
        namePattern = pattern;
        index += 1;
        continue;
      }
      if (arg.startsWith("-")) return { state, output: [`find: unknown option -- ${arg}`] };
      words.push(arg);
    }
    if (namePattern || (words.length === 1 && (words[0] === "." || words[0] === "/" || words[0] === "~" || resolve(state.cwd, words[0]).ok))) {
      pathArg = words[0] ?? ".";
      if (words.length > 1) return { state, output: ["find: extra operand"] };
      const found = resolve(state.cwd, pathArg === "/" ? "/" : pathArg);
      if (!found.ok) return { state, output: [`find: ${found.error}`] };
      if (found.node.kind === "file") {
        const shown = pathArg.startsWith("/") || pathArg === "/" ? `/${found.path.join("/")}` : pathArg;
        if (namePattern && !globMatch(found.node.name, namePattern)) return { state, output: ["find: no matches"] };
        return { state, output: [shown] };
      }
      const fromRoot = pathArg === "/";
      const rows = collect(found.node, found.path).filter((row) => !namePattern || globMatch(row.path[row.path.length - 1] ?? "", namePattern));
      if (!rows.length) return { state, output: ["find: no matches"] };
      return { state, output: rows.map((row) => showPath(found.path, row.path, fromRoot)) };
    }
    const keyword = words.join(" ");
    if (!keyword) return { state, output: ["find: give a path or keyword. Example: find . or find pentest"] };
    const hits = search(keyword);
    if (!hits.length) return { state, output: [`find: no matches for ${keyword}`] };
    return { state, output: hits };
  }
  if (cmd === "open") {
    const name = (args[0] ?? "").toLowerCase();
    const target = OPEN_PAGES[name];
    if (!target) return { state, output: [`open: unknown page. Try: ${PAGE_NAMES.join(", ")}`] };
    return { state, output: [`Opening ${name}.`], open: target };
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
    const options = PAGE_NAMES.filter((page) => page.startsWith(partial.toLowerCase()));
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
  if (command === "ls") return ["-a", "-l", "-al", "-lah", "-A", "--all"];
  if (command === "tree") return ["-a"];
  if (command === "whoami") return ["--verbose"];
  if (command === "skills") return ["--deep"];
  if (command === "grep") return ["-i", "-r"];
  if (command === "find") return ["-name"];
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

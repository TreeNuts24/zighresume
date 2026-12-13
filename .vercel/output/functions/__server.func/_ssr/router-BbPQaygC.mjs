import { i as __toESM } from "../_runtime.mjs";
import { K as redirect, S as require_jsx_runtime, Y as require_react, _ as createFileRoute, b as useNavigate, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BbPQaygC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var PAGES = [
	{
		to: "/",
		label: "Home",
		slug: "home"
	},
	{
		to: "/about",
		label: "About",
		slug: "about"
	},
	{
		to: "/experience",
		label: "Experience",
		slug: "experience"
	},
	{
		to: "/certifications",
		label: "Certifications",
		slug: "certifications"
	},
	{
		to: "/labs",
		label: "Labs",
		slug: "labs"
	},
	{
		to: "/skills",
		label: "Skills",
		slug: "skills"
	},
	{
		to: "/education",
		label: "Education",
		slug: "education"
	},
	{
		to: "/contact",
		label: "Contact",
		slug: "contact"
	}
];
var CONTACT$1 = {
	email: "zghaykub@gmail.com",
	resume: "/resume.pdf"
};
var AWARDS$1 = [
	"Marine Corps Good Conduct Medal",
	"National Defense Service Medal",
	"Global War on Terrorism Expeditionary Medal",
	"Global War on Terrorism Service Medal",
	"Sea Service Deployment Ribbon (2)",
	"Expert Rifle Qualification Badge (2)",
	"Marksman Pistol Qualification Badge"
];
var LINKS = [
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/zighrountreecuster"
	},
	{
		label: "GitHub",
		href: "https://github.com/TreeNuts24"
	},
	{
		label: "TryHackMe",
		href: "https://tryhackme.com/p/zghaykub"
	}
];
var SERVICE = [
	{
		title: "Infantry Mortarman (MOS 0341)",
		body: "U.S. Marine Corps, Mar 2018 to Jul 2024. Honorable discharge. Two overseas deployments."
	},
	{
		title: "Training timeline",
		id: "training",
		body: "From my Joint Services Transcript: Recruit Training (Mar to Jun 2018); Basic Infantry Marine (Jun to Aug 2018); Infantry Mortarman course (Aug to Sep 2018); Leading Marines (Dec 2018 to May 2019); leadership and ethics seminar (May 2019); Risk Management (Oct 2018); defensive driving (Jun 2020); Advanced Mortarman course (Jan to Mar 2023)."
	},
	{ title: "Awards" },
	{
		title: "Leadership",
		body: "I led and mentored teams of up to 36 personnel, and I trained and developed over 100 personnel in tactical operations, safety procedures, and equipment handling. I managed safety, accountability, and maintenance of up to $2 million in weapons systems, vehicles, and operational equipment during overseas deployments."
	},
	{
		title: "What it taught me",
		body: "I trained and led junior Marines in equipment, radio communications, and standard operating procedures. I coordinated time-sensitive missions using standardized radio procedures and precise calculations under pressure. I kept 100 percent accountability of weapons, optics, and radios under strict operational security."
	}
];
var JOBS = [
	{
		role: "Patrol Operations Lieutenant",
		org: "Archangel Protective Services, Nashville, TN",
		when: "May 2025 to Jun 2026",
		tags: ["Security", "Leadership"],
		body: "I led daily patrol operations across multiple commercial sites, supervising teams for consistent coverage and response times. I monitored for suspicious activity, responded to alarms and incidents, escalated to law enforcement and property management, and wrote detailed incident reports with timelines and actions taken. I trained staff on communication protocols and procedures, and I managed accountability for $113,000 in security equipment."
	},
	{
		role: "Gymnastics Coach",
		org: "Gyminny Kids",
		when: "Jul 2024 to Feb 2025",
		tags: ["Coaching", "Leadership"],
		body: "I taught advanced gymnastics and tumbling classes. I oversaw safety, inspection, and maintenance of gym equipment, and I mentored coaching staff on teaching methods and drill design."
	},
	{
		role: "Infantry Mortarman (MOS 0341)",
		org: "U.S. Marine Corps",
		when: "Mar 2018 to Jul 2024",
		tags: ["Security", "Leadership"],
		body: "Honorable discharge. Two overseas deployments (Indo-Pacific and Middle East). I trained and led junior Marines in equipment, radio communications, and SOPs. I enforced safety and discipline. I coordinated time-sensitive missions with standardized radio procedures and precise calculations. I kept 100 percent accountability of weapons, optics, and radios. I led and mentored teams of up to 36 personnel, trained and developed over 100 personnel, and managed safety, accountability, and maintenance of up to $2 million in weapons systems, vehicles, and equipment while deployed overseas.",
		awards: "Awards: Marine Corps Good Conduct Medal; National Defense Service Medal; Global War on Terrorism Expeditionary Medal; Global War on Terrorism Service Medal; Sea Service Deployment Ribbon (2); Expert Rifle Qualification Badge (2); Marksman Pistol Qualification Badge."
	},
	{
		role: "Gymnastics Instructor",
		org: "Boost Gymnastics",
		when: "Feb 2014 to Feb 2018",
		tags: ["Coaching"],
		body: "I coached advanced tumbling classes for competitive and recreational athletes. I built structured skill progressions with a strong focus on safety and spotting."
	}
];
var CERT_GROUPS = [
	{
		heading: "Cybersecurity",
		note: "Completed",
		items: [
			"NexGenT Cyber Security Associate (NCSA), October 2026",
			"NexGenT Full Stack Network Associate (FSNA), September 2026",
			"TryHackMe Pre Security, completed September 2026"
		]
	},
	{
		heading: "Licenses and safety",
		note: "Held",
		items: [
			"Tennessee Armed Security Guard License",
			"Active Shooter Response Certification",
			"CPR/AED"
		]
	},
	{
		heading: "Coaching and fitness",
		note: "Held",
		items: [
			"ISSA Certified Personal Trainer (CPT)",
			"ISSA Certified Nutritionist",
			"ISSA Certified Powerlifting Instructor",
			"USA Gymnastics University Instructor Certification (April 2016)",
			"USA Gymnastics University courses U112 and U113 (November 2021)",
			"USA Gymnastics School of Judging rated judge credentials"
		]
	}
];
var LABS = [
	{
		title: "Network reconnaissance",
		body: "Nmap scan of a Metasploitable2 target and a Google dork search exercise, both on intentionally vulnerable machines in an isolated lab. Wireless scan with airodump-ng against an isolated, authorized test access point."
	},
	{
		title: "Vulnerability assessment",
		body: "OpenVAS scan reporting 24 High, 40 Medium, and 6 Low findings. Done in an isolated lab on intentionally vulnerable machines."
	},
	{
		title: "Exploitation",
		body: "Isolated lab only. Metasploit vsftpd 2.3.4 backdoor exploit leading to a root shell on the lab target."
	},
	{
		title: "Password cracking",
		body: "hashcat MD5 hash crack. Done in an isolated lab on intentionally vulnerable machines."
	},
	{
		title: "Network forensics",
		body: "Packet capture analysis showing an FTP exfiltration of a file named employee_database.csv on port 50082."
	},
	{
		title: "Memory forensics",
		body: "Volatility 3 analysis of a memory dump."
	},
	{
		title: "File carving",
		body: "Recovering files with foremost."
	}
];
var LAB_CHIPS = [
	"Python port scanner",
	"Cryptography labs",
	"Incident response labs"
];
var SKILL_FILTERS = [
	{
		id: "all",
		label: "All",
		groups: []
	},
	{
		id: "cyber",
		label: "Cybersecurity",
		groups: [
			"offensive",
			"soc",
			"scripting"
		]
	},
	{
		id: "net",
		label: "Networking & OS",
		groups: ["network"]
	},
	{
		id: "web",
		label: "Web & Dev",
		groups: ["web"]
	}
];
var CORE_STACK = [
	"Nmap",
	"Wireshark",
	"Burp Suite",
	"OpenVAS",
	"Kali Linux",
	"Basic Python"
];
function skillTone(id) {
	if (id === "web") return "tag tag-web";
	if (id === "offensive" || id === "soc" || id === "scripting") return "tag tag-cyber";
	return "tag tag-slate";
}
var SKILL_GROUPS = [
	{
		id: "offensive",
		label: "Offensive security and pentesting labs",
		proof: "NCSA labs: recon scans, an OpenVAS assessment, an isolated exploit lab, hash cracking, and a wireless scan. Juice Shop tested with Burp and ZAP.",
		items: [
			"Nmap",
			"OpenVAS",
			"Burp Suite",
			"OWASP ZAP",
			"Metasploit",
			"hashcat",
			"airodump-ng",
			"OWASP Juice Shop",
			"TryHackMe"
		]
	},
	{
		id: "soc",
		label: "SOC, defensive, and monitoring",
		proof: "Packet-capture, memory-dump, and file-carving labs, plus a written evidence report. SIEM and ATT&CK are study-level, not a finished detection lab.",
		items: [
			"Wireshark",
			"Volatility 3",
			"foremost",
			"Alert triage",
			"Log analysis",
			"Incident response",
			"IOCs",
			"SIEM concepts",
			"MITRE ATT&CK",
			"CIA triad",
			"Security controls"
		]
	},
	{
		id: "network",
		label: "Networking and operating systems",
		proof: "NexGenT Full Stack Network Associate, Sep 2026. Home lab runs Kali, Ubuntu Server, and Windows guests in VirtualBox.",
		items: [
			"TCP/IP",
			"OSI model",
			"Subnetting",
			"VLANs",
			"Routing",
			"DNS, DHCP, HTTP(S)",
			"SSH",
			"TLS/HTTPS",
			"DNSSEC",
			"Cisco Packet Tracer",
			"Kali Linux",
			"Ubuntu Server",
			"Windows 11",
			"Linux command line",
			"VirtualBox"
		]
	},
	{
		id: "web",
		label: "Web and app development",
		proof: "Shipped this live resume site. Apprentice level. Not prior agency work.",
		items: [
			"This live resume site",
			"Responsive layout",
			"Page structure"
		]
	},
	{
		id: "scripting",
		label: "Scripting, automation, and tooling",
		proof: "NCSA Python port scanner and cryptography labs. VeraCrypt practice in the home lab.",
		items: [
			"Basic Python",
			"Python port scanner",
			"Cryptography concepts",
			"VeraCrypt"
		]
	},
	{
		id: "ops",
		label: "Operational execution and documentation",
		proof: "NCSA evidence report. Incident reports in armed security work. 6+ years of Marine Corps accountability.",
		items: [
			"Documentation",
			"SOP adherence",
			"Incident reports",
			"Troubleshooting under pressure",
			"Team leadership",
			"Reliability"
		]
	}
];
var WHY = `What you do not have to teach me
Scope discipline. I stay inside the task I was given.
Documentation. I write the steps, the result, and what I did not prove.
Feedback. I take a correction, apply it, and do not argue with the standard.
Reliability under pressure. The report still goes out when the timeline is tight.

What I am not
I am not a senior tester, and I have no agency web or app experience.
I am starting a Cybersecurity degree at Golden Gate University in January 2027.
I am looking for entry-level pentesting or SOC work, and apprentice web and app work.`;
var METHOD = `How I approach a problem, a lab, or a target
1. Scope. Write down what is in bounds before I touch a tool.
2. Recon. Map the target. Nmap, and only then the next tool.
3. Document while I work. Commands, timestamps, and what I expected.
4. Verify. A finding is not a finding until I can show it again.
5. Report. Short, factual, and separated from guesses.

Lab example, NexGenT NCSA, September 2026
Recon, an OpenVAS assessment, an isolated exploit lab, hash cracking, a wireless scan.
Packet-capture, memory-dump, and file-carving work, then a written evidence report.
Targets were intentionally vulnerable machines in an isolated lab. The wireless scan used an isolated, authorized test access point.`;
var DEV = `Why web and app work is on my list
I am learning how systems are built because that is part of learning how they break.
I shipped this resume site. That is apprentice work, not prior agency experience.
I care about a clean, readable, secure page from the first layout.
Primary target is still entry-level pentesting and SOC. Web and app work is the second track.`;
var ROADMAP = `Near-term plan
Primary: entry-level penetration testing and offensive security.
Backup: entry-level SOC analyst.
Also: entry-level or apprentice web and app development. Active learning, not a past job.
School: starting a Cybersecurity degree at Golden Gate University in January 2027.
Practice: TryHackMe and a home lab, ongoing. NexGenT NCSA and FSNA are already complete.`;
var FLAG = `FLAG{document-verify-report}
You found the hidden file.
I write the scope down, I verify the result, and I keep the report clean.
If that is the junior you want on a team, email zghaykub@gmail.com and take 10 minutes.`;
var ABOUT = `Zigh Rountree-Custer
6+ years as a U.S. Marine Corps veteran. Infantry mortarman, March 2018 to July 2024. Honorable discharge.
Starting a Cybersecurity degree at Golden Gate University in January 2027. Starting, not finished.
Primary target: entry-level penetration testing and SOC analyst roles.
Secondary: entry-level web and app development. Active learning, not prior agency work.
Nashville, TN. Open to Nashville, Middle Tennessee, or remote.`;
var CYBER = `Offensive labs
Nmap, OpenVAS, Burp Suite, OWASP ZAP, Metasploit, hashcat, airodump-ng, OWASP Juice Shop, TryHackMe.
NCSA labs: recon scans, an OpenVAS assessment, an isolated exploit lab, hash cracking, and a wireless scan.
Juice Shop tested with Burp and ZAP. Lab targets only.

SOC, defensive, and monitoring
Wireshark, Volatility 3, foremost, alert triage, log analysis, incident response, IOCs.
SIEM concepts, MITRE ATT&CK, CIA triad, and security controls are study-level. Not a finished detection lab.
Packet-capture, memory-dump, and file-carving labs, plus a written evidence report.

Scripting used on those labs
Basic Python, a Python port scanner, cryptography labs, and VeraCrypt in the home lab.`;
var NETWORK = `Networking and operating systems
TCP/IP, OSI model, subnetting, VLANs, routing, DNS, DHCP, HTTP(S), SSH, TLS/HTTPS, DNSSEC, Cisco Packet Tracer.
Kali Linux, Ubuntu Server, Windows 11, the Linux command line, and VirtualBox.
NexGenT Full Stack Network Associate, September 2026.
Home lab: Kali, Ubuntu Server, and Windows guests in VirtualBox.`;
var WEB = `Web and app development
This live resume site. Responsive layout. Readable page structure.
Apprentice level. Not prior agency work.
I build pages so I can see how a site is put together, and how a sloppy one fails.`;
var OPS = `Operational execution and documentation
Documentation, SOP adherence, incident reports, troubleshooting under pressure, team leadership, reliability.
NCSA evidence report.
Patrol Operations Lieutenant, Archangel Protective Services, Nashville, May 2025 to June 2026: site coverage, incident response, and the written report after.
6+ years of Marine Corps accountability. Two overseas deployments.`;
var LAB_FOCUS = `Hands-on focus
TryHackMe Pre Security, completed September 2026. Lab work on TryHackMe and the home lab is ongoing. No public write-up yet.
Home lab on VirtualBox: Kali Linux, Ubuntu Server, and Windows guests.
Tools in rotation: Nmap, OpenVAS, Wireshark, Burp Suite, OWASP ZAP, hashcat, VeraCrypt, OWASP Juice Shop.`;
var LAB_METHOD = `Lab method
Scope the box. Recon before exploitation. Save the command and the output.
Verify the finding on the same isolated target. Write what is proven and what is only a guess.
NexGenT NCSA, September 2026, ended in a written evidence report.`;
var LAB_TRACK = `Learning track
Done: NexGenT Full Stack Network Associate, September 2026.
Done: NexGenT Cyber Security Associate, October 2026, including the hands-on labs.
Done: TryHackMe Pre Security, September 2026.
Next: keep the home lab and TryHackMe reps going while the Golden Gate University Cybersecurity degree starts in January 2027.
Open slot: a public lab write-up. Nothing is invented in that slot yet.`;
var EDUCATION = `Education
Golden Gate University. Cybersecurity degree. Starting January 2027. Not finished.
NexGenT Full Stack Network Associate, September 2026.
NexGenT Cyber Security Associate, October 2026.
TryHackMe Pre Security, completed September 2026.
Penn Foster High School diploma, February 2018.`;
var EXECUTION = `U.S. Marine Corps, March 2018 to July 2024
Infantry mortarman. Honorable discharge. Two overseas deployments, Indo-Pacific and Middle East.

What transfers to a security or engineering team
I wrote to the standard: reports, checklists, and accountability.
I followed the SOP when the timeline was tight.
I troubleshot gear and communications under pressure.
I trained people and stayed on the next task.
I kept accountability of weapons, optics, radios, and up to $2 million in deployed equipment.
I coordinated time-sensitive work with a set procedure and a written result.`;
var AWARDS = `Awards
Marine Corps Good Conduct Medal
National Defense Service Medal
Global War on Terrorism Expeditionary Medal
Global War on Terrorism Service Medal
Sea Service Deployment Ribbon (2)
Expert Rifle Qualification Badge (2)
Marksman Pistol Qualification Badge`;
var CONTACT = `Contact
Email: zghaykub@gmail.com
GitHub: https://github.com/TreeNuts24
LinkedIn: https://www.linkedin.com/in/zighrountreecuster
TryHackMe: https://tryhackme.com/p/zghaykub
Nashville, TN. Open to Nashville, Middle Tennessee, or remote.
Ten minutes is enough to see the fit.`;
function file(name, body) {
	return {
		kind: "file",
		name,
		body
	};
}
function dir(name, kids) {
	return {
		kind: "dir",
		name,
		kids
	};
}
var ROOT = dir("", [
	file("about.txt", ABOUT),
	file("education.txt", EDUCATION),
	file("contact.txt", CONTACT),
	dir("skills", [
		file("cybersecurity.txt", CYBER),
		file("networking_os.txt", NETWORK),
		file("web_dev.txt", WEB),
		file("operations.txt", OPS)
	]),
	dir("labs", [
		file("focus.txt", LAB_FOCUS),
		file("methodology.txt", LAB_METHOD),
		file("track.txt", LAB_TRACK)
	]),
	dir("military", [file("execution.txt", EXECUTION), file("awards.txt", AWARDS)]),
	file(".why-hire-me", WHY),
	file(".methodology", METHOD),
	file(".dev-angle", DEV),
	file(".career-roadmap", ROADMAP),
	file(".flag.txt", FLAG)
]);
var COMMANDS = [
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
	"open"
];
var OPEN_PAGES = {
	home: "/",
	about: "/about",
	experience: "/experience",
	certifications: "/certifications",
	labs: "/labs",
	skills: "/skills",
	education: "/education",
	contact: "/contact",
	links: "/links",
	projects: "/projects",
	resume: "/resume.pdf"
};
var PAGE_NAMES = Object.keys(OPEN_PAGES);
function formatCwd(cwd) {
	return cwd.length ? `~/${cwd.join("/")}` : "~";
}
function promptFor(cwd) {
	return `guest@zigh:${formatCwd(cwd)}$`;
}
function hidden(name) {
	return name.startsWith(".");
}
function resolve(cwd, raw) {
	const text = raw.trim();
	if (!text || text === "~") return {
		ok: true,
		path: [],
		node: ROOT
	};
	const absolute = text.startsWith("/") || text.startsWith("~");
	const cleaned = text.replace(/^~\/?/, "").replace(/^\//, "");
	const parts = (absolute ? [] : [...cwd]).concat(cleaned.split("/").filter((part) => part && part !== "."));
	const stack = [];
	for (const part of parts) {
		if (part === "..") {
			stack.pop();
			continue;
		}
		stack.push(part);
	}
	let node = ROOT;
	for (const part of stack) {
		if (node.kind !== "dir") return {
			ok: false,
			error: `Not a directory: ${formatCwd(stack)}`
		};
		const next = node.kids.find((kid) => kid.name === part);
		if (!next) return {
			ok: false,
			error: `No such path: ${raw}`
		};
		node = next;
	}
	return {
		ok: true,
		path: stack,
		node
	};
}
function visibleKids(node, all) {
	return node.kids.filter((kid) => all || !hidden(kid.name)).sort((a, b) => a.name.localeCompare(b.name));
}
function entry(node, long) {
	const slash = node.kind === "dir" ? "/" : "";
	if (!long) return `${node.name}${slash}`;
	return `${node.kind === "dir" ? "drwxr-xr-x" : "-rw-r--r--"}  ${node.name}${slash}`;
}
function walk(node, path, all, visit) {
	for (const kid of visibleKids(node, all)) {
		const next = [...path, kid.name];
		visit(next, kid);
		if (kid.kind === "dir") walk(kid, next, all, visit);
	}
}
function rel(path) {
	return path.join("/") || ".";
}
function search(keyword) {
	const needle = keyword.toLowerCase();
	const hits = [];
	walk(ROOT, [], true, (path, node) => {
		if ((path[path.length - 1] ?? "").toLowerCase().includes(needle)) hits.push(rel(path));
		if (node.kind === "file") {
			for (const line of node.body.split("\n")) if (line.toLowerCase().includes(needle)) hits.push(`${rel(path)}: ${line}`);
		}
	});
	return hits;
}
function treeLines(node, prefix, all) {
	const kids = visibleKids(node, all);
	const lines = [];
	kids.forEach((kid, index) => {
		const last = index === kids.length - 1;
		const branch = last ? "└── " : "├── ";
		const slash = kid.kind === "dir" ? "/" : "";
		lines.push(`${prefix}${branch}${kid.name}${slash}`);
		if (kid.kind === "dir") lines.push(...treeLines(kid, prefix + (last ? "    " : "│   "), all));
	});
	return lines;
}
function tokenize(input) {
	const tokens = [];
	let current = "";
	let quote = "";
	for (const char of input.trim()) {
		if (quote) {
			if (char === quote) quote = "";
			else current += char;
			continue;
		}
		if (char === "\"" || char === "'") {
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
function parseFlags(cmd, args, short, long) {
	const flags = /* @__PURE__ */ new Set();
	const rest = [];
	const allowedShort = new Set(short.split(""));
	const allowedLong = new Set(long);
	for (const arg of args) {
		if (arg === "--") continue;
		if (arg.startsWith("--")) {
			if (!allowedLong.has(arg)) return {
				ok: false,
				error: `${cmd}: unknown option -- ${arg}`
			};
			flags.add(arg);
			continue;
		}
		if (arg.startsWith("-") && arg.length > 1) {
			for (const char of arg.slice(1)) {
				if (!allowedShort.has(char)) return {
					ok: false,
					error: `${cmd}: unknown option -- -${char}`
				};
				flags.add(char);
			}
			continue;
		}
		rest.push(arg);
	}
	return {
		ok: true,
		flags,
		rest
	};
}
function bytesOf(node) {
	return node.kind === "dir" ? 4096 : node.body.length;
}
function humanSize(bytes) {
	if (bytes < 1024) return String(bytes);
	return `${(bytes / 1024).toFixed(1)}K`;
}
function longEntry(name, node, human) {
	const directory = name === "." || name === ".." || node?.kind === "dir";
	const mode = directory ? "drwxr-xr-x" : "-rw-r--r--";
	const size = node ? bytesOf(node) : 4096;
	return `${mode}  zigh  ${human ? humanSize(size).padStart(6) : String(size).padStart(6)}  Dec 12 2026  ${name}${directory && name !== "." && name !== ".." ? "/" : ""}`;
}
function listDir(node, mode, long, human) {
	const kids = visibleKids(node, mode !== "plain");
	const lines = [];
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
function globMatch(name, pattern) {
	const source = pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&").replaceAll("*", ".*").replaceAll("?", ".");
	return new RegExp(`^${source}$`).test(name);
}
function collect(node, base) {
	const rows = [];
	const visit = (dir, path) => {
		for (const kid of [...dir.kids].sort((a, b) => a.name.localeCompare(b.name))) {
			const next = [...path, kid.name];
			rows.push({
				path: next,
				node: kid
			});
			if (kid.kind === "dir") visit(kid, next);
		}
	};
	visit(node, base);
	return rows;
}
function showPath(base, full, fromRoot) {
	if (fromRoot) return `/${full.join("/")}`;
	if (base.length === 0) return `./${full.join("/")}`;
	return full.join("/");
}
function exec(state, raw, history = []) {
	const tokens = tokenize(raw);
	const cmd = tokens[0]?.toLowerCase() ?? "";
	const args = tokens.slice(1);
	if (!cmd) return {
		state,
		output: []
	};
	if (cmd === "clear") return {
		state,
		output: [],
		clear: true
	};
	if (cmd === "help") return {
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
			"Tip: curious reviewers try `ls -la`, `find`, or `grep`."
		]
	};
	if (cmd === "pwd") return {
		state,
		output: [formatCwd(state.cwd)]
	};
	if (cmd === "whoami") {
		const parsed = parseFlags(cmd, args, "v", ["--verbose"]);
		if (!parsed.ok) return {
			state,
			output: [parsed.error]
		};
		if (parsed.rest.length) return {
			state,
			output: ["whoami: extra operand"]
		};
		if (parsed.flags.has("v") || parsed.flags.has("--verbose")) return {
			state,
			output: ABOUT.split("\n")
		};
		return {
			state,
			output: [
				"Zigh Rountree-Custer. 6+ years as a U.S. Marine Corps veteran.",
				"Starting a Cybersecurity degree at Golden Gate University in January 2027.",
				"Entry-level pentesting and SOC. Apprentice web and app work."
			]
		};
	}
	if (cmd === "contact") return {
		state,
		output: CONTACT.split("\n")
	};
	if (cmd === "resume") return {
		state,
		output: [
			"Zigh Rountree-Custer",
			"6+ years as a U.S. Marine Corps veteran. Infantry mortarman, 2018 to 2024. Honorable discharge.",
			"Starting a Cybersecurity degree at Golden Gate University in January 2027.",
			"Primary: entry-level penetration testing and SOC analyst.",
			"Secondary: entry-level web and app development. Active learning, not prior agency work.",
			"Nashville / Middle TN or remote. zghaykub@gmail.com",
			"Read about.txt, skills/, labs/, military/, education.txt, and contact.txt."
		]
	};
	if (cmd === "skills") {
		const parsed = parseFlags(cmd, args, "", ["--deep"]);
		if (!parsed.ok) return {
			state,
			output: [parsed.error]
		};
		if (parsed.flags.has("--deep")) return {
			state,
			output: [
				"# skills/cybersecurity.txt",
				...CYBER.split("\n"),
				"",
				"# skills/networking_os.txt",
				...NETWORK.split("\n"),
				"",
				"# skills/web_dev.txt",
				...WEB.split("\n"),
				"",
				"# skills/operations.txt",
				...OPS.split("\n")
			]
		};
		return {
			state,
			output: [
				"skills/cybersecurity.txt",
				"skills/networking_os.txt",
				"skills/web_dev.txt",
				"skills/operations.txt",
				"Run skills --deep or cat a file."
			]
		};
	}
	if (cmd === "cd") {
		const parsed = parseFlags(cmd, args, "", []);
		if (!parsed.ok) return {
			state,
			output: [parsed.error]
		};
		const target = parsed.rest[0] ?? "~";
		const found = resolve(state.cwd, target);
		if (!found.ok) return {
			state,
			output: [`cd: ${found.error}`]
		};
		if (found.node.kind !== "dir") return {
			state,
			output: [`cd: ${target}: not a directory`]
		};
		return {
			state: { cwd: found.path },
			output: []
		};
	}
	if (cmd === "ls") {
		const parsed = parseFlags(cmd, args, "alAh", ["--all"]);
		if (!parsed.ok) return {
			state,
			output: [parsed.error]
		};
		const all = parsed.flags.has("a") || parsed.flags.has("--all");
		const almost = parsed.flags.has("A") && !all;
		const long = parsed.flags.has("l");
		const human = parsed.flags.has("h");
		const mode = all ? "all" : almost ? "almost" : "plain";
		const target = parsed.rest[0] ?? ".";
		const found = resolve(state.cwd, target);
		if (!found.ok) return {
			state,
			output: [`ls: ${found.error}`]
		};
		if (found.node.kind === "file") return {
			state,
			output: [long ? longEntry(found.node.name, found.node, human) : found.node.name]
		};
		return {
			state,
			output: listDir(found.node, mode, long, human)
		};
	}
	if (cmd === "cat") {
		const parsed = parseFlags(cmd, args, "", []);
		if (!parsed.ok) return {
			state,
			output: [parsed.error]
		};
		if (!parsed.rest.length) return {
			state,
			output: ["cat: missing file"]
		};
		const output = [];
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
		return {
			state,
			output
		};
	}
	if (cmd === "tree") {
		const parsed = parseFlags(cmd, args, "a", ["--all"]);
		if (!parsed.ok) return {
			state,
			output: [parsed.error]
		};
		const found = resolve(state.cwd, parsed.rest[0] ?? ".");
		if (!found.ok) return {
			state,
			output: [`tree: ${found.error}`]
		};
		if (found.node.kind !== "dir") return {
			state,
			output: [found.node.name]
		};
		return {
			state,
			output: [found.path.length ? found.path[found.path.length - 1] : ".", ...treeLines(found.node, "", parsed.flags.has("a") || parsed.flags.has("--all"))]
		};
	}
	if (cmd === "grep") {
		const parsed = parseFlags(cmd, args, "ir", []);
		if (!parsed.ok) return {
			state,
			output: [parsed.error]
		};
		const keyword = parsed.rest.join(" ");
		if (!keyword) return {
			state,
			output: ["grep: give a keyword. Example: grep pentest"]
		};
		const hits = search(keyword).filter((hit) => hit.includes(": "));
		if (!hits.length) return {
			state,
			output: [`grep: no matches for ${keyword}`]
		};
		return {
			state,
			output: hits
		};
	}
	if (cmd === "find") {
		let pathArg = "";
		let namePattern = "";
		const words = [];
		for (let index = 0; index < args.length; index += 1) {
			const arg = args[index];
			if (arg === "-name") {
				const pattern = args[index + 1];
				if (!pattern) return {
					state,
					output: ["find: missing argument to -name"]
				};
				namePattern = pattern;
				index += 1;
				continue;
			}
			if (arg.startsWith("-")) return {
				state,
				output: [`find: unknown option -- ${arg}`]
			};
			words.push(arg);
		}
		if (namePattern || words.length === 1 && (words[0] === "." || words[0] === "/" || words[0] === "~" || resolve(state.cwd, words[0]).ok)) {
			pathArg = words[0] ?? ".";
			if (words.length > 1) return {
				state,
				output: ["find: extra operand"]
			};
			const found = resolve(state.cwd, pathArg === "/" ? "/" : pathArg);
			if (!found.ok) return {
				state,
				output: [`find: ${found.error}`]
			};
			if (found.node.kind === "file") {
				const shown = pathArg.startsWith("/") || pathArg === "/" ? `/${found.path.join("/")}` : pathArg;
				if (namePattern && !globMatch(found.node.name, namePattern)) return {
					state,
					output: ["find: no matches"]
				};
				return {
					state,
					output: [shown]
				};
			}
			const fromRoot = pathArg === "/";
			const rows = collect(found.node, found.path).filter((row) => !namePattern || globMatch(row.path[row.path.length - 1] ?? "", namePattern));
			if (!rows.length) return {
				state,
				output: ["find: no matches"]
			};
			return {
				state,
				output: rows.map((row) => showPath(found.path, row.path, fromRoot))
			};
		}
		const keyword = words.join(" ");
		if (!keyword) return {
			state,
			output: ["find: give a path or keyword. Example: find . or find pentest"]
		};
		const hits = search(keyword);
		if (!hits.length) return {
			state,
			output: [`find: no matches for ${keyword}`]
		};
		return {
			state,
			output: hits
		};
	}
	if (cmd === "open") {
		const name = (args[0] ?? "").toLowerCase();
		const target = OPEN_PAGES[name];
		if (!target) return {
			state,
			output: [`open: unknown page. Try: ${PAGE_NAMES.join(", ")}`]
		};
		return {
			state,
			output: [`Opening ${name}.`],
			open: target
		};
	}
	if (cmd === "history") return {
		state,
		output: history.length ? history.map((line, index) => `${index + 1}  ${line}`) : ["No commands yet."]
	};
	return {
		state,
		output: [`${cmd}: command not found. Type help.`]
	};
}
function childNames(dir, prefix) {
	const showHidden = prefix.startsWith(".");
	return dir.kids.filter((kid) => showHidden || !hidden(kid.name)).map((kid) => kid.name + (kid.kind === "dir" ? "/" : ""));
}
function suggest(cwd, buffer) {
	const endsWithSpace = /\s$/.test(buffer);
	const tokens = tokenize(buffer);
	if (!tokens.length) return {
		next: buffer,
		options: [...COMMANDS]
	};
	if (!(tokens.length > 1 || endsWithSpace)) {
		const options = COMMANDS.filter((command) => command.startsWith(tokens[0].toLowerCase()));
		if (options.length === 1) return {
			next: options[0],
			options
		};
		return {
			next: fillToken(buffer, tokens[0], sharedStart(options)),
			options
		};
	}
	const command = tokens[0].toLowerCase();
	const partial = endsWithSpace ? "" : tokens[tokens.length - 1];
	if (partial.startsWith("-")) {
		const flagOptions = flagsFor(command).filter((flag) => flag.startsWith(partial));
		if (flagOptions.length === 1) return {
			next: swapLast(buffer, flagOptions[0]),
			options: flagOptions
		};
		return {
			next: buffer,
			options: flagOptions
		};
	}
	if (command === "open") {
		const options = PAGE_NAMES.filter((page) => page.startsWith(partial.toLowerCase()));
		if (options.length === 1) return {
			next: swapLast(buffer, options[0]),
			options
		};
		return {
			next: buffer,
			options: [...options]
		};
	}
	if (![
		"ls",
		"cd",
		"cat",
		"tree",
		"grep",
		"find"
	].includes(command)) return {
		next: buffer,
		options: []
	};
	const slash = partial.lastIndexOf("/");
	const dirPart = slash >= 0 ? partial.slice(0, slash + 1) : "";
	const base = slash >= 0 ? partial.slice(slash + 1) : partial;
	const found = resolve(cwd, dirPart || ".");
	if (!found.ok || found.node.kind !== "dir") return {
		next: buffer,
		options: []
	};
	const options = childNames(found.node, base).filter((name) => name.startsWith(base));
	if (!options.length) return {
		next: buffer,
		options: []
	};
	if (options.length === 1) return {
		next: swapLast(buffer, `${dirPart}${options[0]}`),
		options
	};
	return {
		next: swapLast(buffer, `${dirPart}${sharedStart(options)}`),
		options
	};
}
function flagsFor(command) {
	if (command === "ls") return [
		"-a",
		"-l",
		"-al",
		"-lah",
		"-A",
		"--all"
	];
	if (command === "tree") return ["-a"];
	if (command === "whoami") return ["--verbose"];
	if (command === "skills") return ["--deep"];
	if (command === "grep") return ["-i", "-r"];
	if (command === "find") return ["-name"];
	return [];
}
function sharedStart(values) {
	if (!values.length) return "";
	let prefix = values[0];
	for (const value of values.slice(1)) while (!value.startsWith(prefix)) prefix = prefix.slice(0, -1);
	return prefix;
}
function fillToken(buffer, token, next) {
	return buffer.slice(0, buffer.length - token.length) + next;
}
function swapLast(buffer, next) {
	const trimmed = buffer.trimEnd();
	const tokens = tokenize(trimmed);
	const last = tokens[tokens.length - 1] ?? "";
	if (/\s$/.test(buffer)) return `${buffer}${next}`;
	return trimmed.slice(0, trimmed.length - last.length) + next;
}
var QUICK_COMMANDS = [
	"help",
	"whoami",
	"ls",
	"skills --deep",
	"resume",
	"contact"
];
function Shell({ page, children }) {
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [command, setCommand] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setMenu(false);
	}, [page]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			const target = event.target;
			const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
			if (event.key === "/" && !typing) {
				event.preventDefault();
				setCommand(true);
			}
			if (event.key === "Escape") {
				setCommand(false);
				setMenu(false);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	const pageRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const root = pageRef.current;
		if (!root) return;
		for (const child of root.children) {
			if (child.getAttribute("role") === "dialog") continue;
			if (command) child.setAttribute("inert", "");
			else child.removeAttribute("inert");
		}
	}, [command]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: pageRef,
		className: `relative min-h-screen text-ink ${command ? "pb-[58vh] lg:pb-0 lg:pr-[28rem]" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip",
				href: "#content",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
				menu,
				setMenu,
				onCommand: () => setCommand(true)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Backdrop, {
				name: page,
				eager: page === "home"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "content",
				className: "page-in relative z-10 mx-auto max-w-5xl px-4 py-6 pb-16 sm:px-6 sm:py-8",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			command ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Command, { onClose: () => setCommand(false) }) : null
		]
	});
}
function Progress() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) return;
		const onScroll = () => {
			const height = document.documentElement.scrollHeight - window.innerHeight;
			const ratio = height > 0 ? window.scrollY / height : 0;
			node.style.transform = `scaleX(${ratio})`;
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "progress",
		"aria-hidden": "true"
	});
}
function Header({ menu, setMenu, onCommand }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 border-b border-line bg-navy/90 backdrop-blur-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-14 w-full max-w-[1440px] items-center gap-2 px-3 sm:px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/",
					className: "shrink-0 truncate text-sm font-semibold text-ink",
					children: "Zigh Rountree-Custer"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Pages",
					className: "hidden flex-1 items-center justify-end xl:flex",
					children: PAGES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						activeOptions: { exact: true },
						activeProps: { className: "active text-signal" },
						inactiveProps: { className: "text-muted" },
						className: "nav-link inline-flex h-11 shrink-0 items-center whitespace-nowrap px-1.5 font-mono text-[11px] tracking-tight",
						children: item.label
					}, item.slug))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "btn-ghost inline-flex h-11 items-center rounded-lg px-3 font-mono text-sm",
						onClick: onCommand,
						children: ">_"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex h-11 items-center rounded-lg border border-line px-3 font-mono text-sm text-signal xl:hidden",
						"aria-expanded": menu,
						"aria-controls": "nav-drawer",
						onClick: () => setMenu(!menu),
						children: menu ? "Close" : "Menu"
					})]
				})
			]
		})
	}), menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		id: "nav-drawer",
		"aria-label": "Pages",
		className: "fixed inset-x-0 top-14 bottom-0 z-50 flex flex-col gap-1 overflow-auto bg-navy px-4 py-4 xl:hidden",
		children: PAGES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: item.to,
			activeOptions: { exact: true },
			activeProps: { className: "active text-signal" },
			inactiveProps: { className: "text-ink" },
			className: "nav-link flex min-h-11 items-center rounded-xl px-3 font-mono text-lg",
			onClick: () => setMenu(false),
			children: item.label
		}, item.slug))
	}) : null] });
}
function Backdrop({ name, eager }) {
	const img = (0, import_react.useRef)(null);
	const [failed, setFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const node = img.current;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const narrow = window.matchMedia("(max-width: 767px)").matches;
		const coarse = window.matchMedia("(pointer: coarse)").matches;
		if (!node || reduce || narrow || coarse) return;
		let frame = 0;
		const onScroll = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				node.style.transform = `translate3d(0, ${window.scrollY * .25}px, 0)`;
			});
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
		};
	}, [name]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-bg",
		"aria-hidden": "true",
		children: [failed ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("picture", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
			media: "(max-width: 767px)",
			srcSet: `/assets/bg/bg-${name}-sm.webp`
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			ref: img,
			className: "page-bg-img",
			src: `/assets/bg/bg-${name}.webp`,
			alt: "",
			width: 1920,
			height: 1080,
			decoding: "async",
			loading: eager ? "eager" : "lazy",
			fetchPriority: eager ? "high" : "low",
			onError: () => setFailed(true)
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "page-bg-shade" })]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		id: "contact",
		className: "relative z-10 border-t border-line bg-navy/80",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs text-crimson-text",
					children: "Contact"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold tracking-tight",
					children: "Ten minutes is enough to see the fit."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 sm:flex-row sm:flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "btn",
						href: `mailto:${CONTACT$1.email}`,
						children: CONTACT$1.email
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "btn btn-ghost",
						href: CONTACT$1.resume,
						download: true,
						children: "Download resume PDF"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-wrap gap-2",
					children: LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "btn-ghost inline-flex min-h-11 items-center rounded-lg px-3 font-mono text-sm",
						href: link.href,
						target: "_blank",
						rel: "noopener noreferrer",
						children: [link.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: " (opens in a new tab)"
						})]
					}) }, link.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-2xl text-muted",
					children: "Nashville and Middle Tennessee, or remote. Entry-level pentesting, SOC analyst, and apprentice web and app roles."
				})
			]
		})
	});
}
var SHELL_KEY = "zigh-shell-v1";
function readShellSession() {
	try {
		const raw = sessionStorage.getItem(SHELL_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed.history) || !Array.isArray(parsed.cwd) || !Array.isArray(parsed.lines)) return null;
		return {
			history: parsed.history,
			cwd: parsed.cwd,
			lines: parsed.lines
		};
	} catch {
		return null;
	}
}
function Command({ onClose }) {
	const navigate = useNavigate();
	const input = (0, import_react.useRef)(null);
	const dialog = (0, import_react.useRef)(null);
	const scroller = (0, import_react.useRef)(null);
	const saved = readShellSession();
	const history = (0, import_react.useRef)(saved?.history ?? []);
	const cursor = (0, import_react.useRef)(saved?.history.length ?? -1);
	const draft = (0, import_react.useRef)("");
	const state = (0, import_react.useRef)({ cwd: saved?.cwd ?? [] });
	const linesRef = (0, import_react.useRef)(saved?.lines?.length ? saved.lines : [{
		text: "Professional shell. Type help.",
		kind: "out"
	}]);
	const [lines, setLines] = (0, import_react.useState)(linesRef.current);
	const [hint, setHint] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		input.current?.focus();
	}, []);
	(0, import_react.useEffect)(() => {
		const node = scroller.current;
		if (node) node.scrollTop = node.scrollHeight;
	}, [lines]);
	(0, import_react.useEffect)(() => {
		const root = dialog.current;
		if (!root) return;
		const onKey = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				event.stopPropagation();
				onClose();
				return;
			}
			if (event.key !== "Tab") return;
			const focusable = [...root.querySelectorAll("button, input, a[href]")].filter((node) => !node.hasAttribute("disabled"));
			if (focusable.length < 2) return;
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			const active = document.activeElement;
			if (active === input.current && !event.shiftKey) return;
			if (event.shiftKey && active === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && active === last) {
				event.preventDefault();
				first.focus();
			}
		};
		root.addEventListener("keydown", onKey);
		return () => root.removeEventListener("keydown", onKey);
	}, [onClose]);
	const persist = (nextLines) => {
		sessionStorage.setItem(SHELL_KEY, JSON.stringify({
			history: history.current,
			cwd: state.current.cwd,
			lines: nextLines
		}));
	};
	const run = (raw) => {
		const text = raw.trim();
		if (!text) return;
		const typedAt = promptFor(state.current.cwd);
		history.current = [...history.current, text].slice(-50);
		cursor.current = history.current.length;
		draft.current = "";
		setHint("");
		const result = exec(state.current, text, history.current);
		state.current = result.state;
		const next = result.clear ? [] : [
			...linesRef.current,
			{
				text: `${typedAt} ${text}`,
				kind: "cmd"
			},
			...result.output.map((line) => ({
				text: line,
				kind: /^(cd|cat|ls|tree|find|grep|open|whoami|skills): /.test(line) || line.includes("command not found") ? "err" : "out"
			}))
		].slice(-200);
		linesRef.current = next;
		persist(next);
		setLines(next);
		if (result.open) {
			if (result.open.endsWith(".pdf")) window.location.assign(result.open);
			else navigate({ to: result.open });
			onClose();
		}
	};
	const recall = (next) => {
		const items = history.current;
		if (!items.length || !input.current) return;
		if (cursor.current === items.length) draft.current = input.current.value;
		const clamped = Math.max(0, Math.min(items.length, next));
		cursor.current = clamped;
		input.current.value = clamped === items.length ? draft.current : items[clamped];
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: dialog,
		className: "fixed inset-x-0 bottom-0 z-50 border-t border-line bg-navy p-3 shadow-2xl sm:p-4 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[28rem] lg:border-l lg:border-t-0",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Professional shell",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "card mx-auto flex max-h-[54vh] flex-col p-3 sm:p-4 lg:h-full lg:max-h-none",
			onSubmit: (event) => {
				event.preventDefault();
				const value = input.current?.value ?? "";
				if (input.current) input.current.value = "";
				run(value);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-signal",
						children: promptFor(state.current.cwd)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex min-h-11 items-center px-2 font-mono text-sm text-ink",
						onClick: onClose,
						children: "Close"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: scroller,
					className: "min-h-24 flex-1 space-y-1 overflow-auto font-mono text-sm",
					"aria-live": "polite",
					children: lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: line.kind === "cmd" ? "min-h-5 whitespace-pre-wrap break-words text-signal" : line.kind === "err" ? "min-h-5 whitespace-pre-wrap break-words text-crimson-text" : "min-h-5 whitespace-pre-wrap break-words text-ink",
						children: line.text === "" ? "\xA0" : line.text
					}, `${index}-${line.kind}`))
				}),
				hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-mono text-xs text-signal",
					children: hint
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-2 flex items-center gap-2 font-mono text-sm text-signal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: "$"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: input,
						className: "min-h-11 w-full bg-transparent text-ink outline-none",
						"aria-label": "Command",
						autoComplete: "off",
						autoCapitalize: "off",
						spellCheck: false,
						onChange: () => setHint(""),
						onKeyDown: (event) => {
							if (event.key === "Tab" && !event.shiftKey) {
								const value = input.current?.value ?? "";
								const next = suggest(state.current.cwd, value);
								const canComplete = next.next !== value;
								if (canComplete || next.options.length > 1) {
									event.preventDefault();
									if (canComplete && input.current) input.current.value = next.next;
									setHint(next.options.length > 1 ? next.options.join("  ") : "");
									return;
								}
							}
							if (event.key === "ArrowUp") {
								event.preventDefault();
								recall(cursor.current - 1);
							}
							if (event.key === "ArrowDown") {
								event.preventDefault();
								recall(cursor.current + 1);
							}
						}
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					"aria-label": "Quick commands",
					children: QUICK_COMMANDS.map((command) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "chip",
						onClick: () => {
							if (input.current) input.current.value = "";
							run(command);
							input.current?.focus();
						},
						children: command
					}, command))
				})
			]
		})
	});
}
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		page: "home",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold",
				children: "Page not found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-muted",
				children: "That path is not on this site."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				className: "btn mt-6",
				to: "/",
				children: "Go home"
			})
		]
	});
}
var styles_default = "/assets/styles-DPZ5l6Kc.css";
var DESCRIPTION = "Zigh Rountree-Custer, 6+ years as a U.S. Marine Corps veteran starting a Cybersecurity degree at Golden Gate University in January 2027. Entry-level pentesting, SOC, and apprentice web and app roles. Nashville or remote.";
function publicAppHost(raw) {
	const host = String(raw ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host || !/^[a-z0-9.-]+$/.test(host) || !host.includes(".")) return "";
	if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return "";
	if (host === "vercel.app" || host.endsWith(".vercel.app") || host === "vercel.com" || host.endsWith(".vercel.com")) return "";
	return host;
}
function shareHost() {
	const fromEnv = publicAppHost(void 0);
	if (fromEnv) return fromEnv;
	if (typeof window !== "undefined") {
		const fromWindow = publicAppHost(window.location.hostname);
		if (fromWindow) return fromWindow;
	}
	return "zighresume.grok.me";
}
var Route$10 = createRootRoute({
	head: () => {
		const host = shareHost();
		const ogImage = host ? `https://${host}/og.jpg` : "";
		const xBanner = host ? `https://${host}/x-banner.jpg` : "";
		return {
			meta: [
				{ charSet: "utf-8" },
				{
					name: "viewport",
					content: "width=device-width, initial-scale=1"
				},
				{ title: "Zigh Rountree-Custer" },
				{
					name: "description",
					content: DESCRIPTION
				},
				{
					name: "robots",
					content: "index, follow"
				},
				{
					name: "theme-color",
					content: "#071422"
				},
				{
					property: "og:title",
					content: "Zigh Rountree-Custer"
				},
				{
					property: "og:description",
					content: DESCRIPTION
				},
				{
					property: "og:type",
					content: "website"
				},
				...host ? [{
					property: "og:url",
					content: `https://${host}/`
				}] : [],
				...ogImage ? [
					{
						property: "og:image",
						content: ogImage
					},
					{
						property: "og:image:width",
						content: "1200"
					},
					{
						property: "og:image:height",
						content: "630"
					}
				] : [],
				...xBanner ? [
					{
						property: "x:game:image",
						content: xBanner
					},
					{
						property: "x:game:image:width",
						content: "1200"
					},
					{
						property: "x:game:image:height",
						content: "264"
					}
				] : [],
				{
					name: "twitter:card",
					content: "summary_large_image"
				},
				{
					name: "twitter:title",
					content: "Zigh Rountree-Custer"
				},
				{
					name: "twitter:description",
					content: DESCRIPTION
				},
				...ogImage ? [{
					name: "twitter:image",
					content: ogImage
				}] : []
			],
			links: [
				{
					rel: "preconnect",
					href: "https://fonts.googleapis.com"
				},
				{
					rel: "preconnect",
					href: "https://fonts.gstatic.com",
					crossOrigin: "anonymous"
				},
				{
					rel: "stylesheet",
					href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
				},
				{
					rel: "icon",
					href: "/favicon.ico",
					sizes: "32x32"
				},
				{
					rel: "icon",
					type: "image/svg+xml",
					href: "/favicon.svg"
				},
				...host ? [{
					rel: "canonical",
					href: `https://${host}/`
				}] : [],
				{
					rel: "stylesheet",
					href: styles_default
				},
				{
					rel: "manifest",
					href: "/__grok/manifest.webmanifest"
				},
				{
					rel: "apple-touch-icon",
					href: "/__grok/icon-180.png"
				}
			]
		};
	},
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	}),
	notFoundComponent: NotFound
});
var $$splitComponentImporter$7 = () => import("./routes-DfDlrJA6.mjs");
var Route$9 = createFileRoute("/")({
	component: lazyRouteComponent($$splitComponentImporter$7, "component"),
	head: () => ({ meta: [{ title: "Zigh Rountree-Custer" }, {
		name: "description",
		content: "6+ years as a U.S. Marine Corps veteran starting a Cybersecurity degree at Golden Gate University in January 2027. Entry-level pentesting, SOC analyst, and apprentice web and app roles. Nashville or remote."
	}] })
});
var $$splitComponentImporter$6 = () => import("./about-DPsE3Jam.mjs");
var Route$8 = createFileRoute("/about")({
	component: lazyRouteComponent($$splitComponentImporter$6, "component"),
	head: () => ({ meta: [{ title: "About | Zigh Rountree-Custer" }, {
		name: "description",
		content: "Infantry mortarman, U.S. Marine Corps, March 2018 to July 2024. Starting a Cybersecurity degree at Golden Gate University in January 2027."
	}] })
});
var $$splitComponentImporter$5 = () => import("./certifications-B3cbzaJV.mjs");
var Route$7 = createFileRoute("/certifications")({
	component: lazyRouteComponent($$splitComponentImporter$5, "component"),
	head: () => ({ meta: [{ title: "Certifications | Zigh Rountree-Custer" }, {
		name: "description",
		content: "Completed NexGenT NCSA and FSNA, TryHackMe Pre Security, armed security and safety credentials, and coaching certifications."
	}] })
});
var $$splitComponentImporter$4 = () => import("./contact-Dyf1Tsx4.mjs");
var Route$6 = createFileRoute("/contact")({
	component: lazyRouteComponent($$splitComponentImporter$4, "component"),
	head: () => ({ meta: [{ title: "Contact | Zigh Rountree-Custer" }, {
		name: "description",
		content: "Email zghaykub@gmail.com. Entry-level pentesting, SOC analyst, and apprentice web and app roles in Nashville, TN or remote."
	}] })
});
var $$splitComponentImporter$3 = () => import("./education-BRpZU0OF.mjs");
var Route$5 = createFileRoute("/education")({
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	head: () => ({ meta: [{ title: "Education | Zigh Rountree-Custer" }, {
		name: "description",
		content: "Starting a Cybersecurity degree at Golden Gate University in January 2027. Penn Foster diploma. NexGenT programs completed in 2026."
	}] })
});
var $$splitComponentImporter$2 = () => import("./experience-DLNB4Iu1.mjs");
var Route$4 = createFileRoute("/experience")({
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	head: () => ({ meta: [{ title: "Experience | Zigh Rountree-Custer" }, {
		name: "description",
		content: "Patrol Operations Lieutenant at Archangel Protective Services, Marine Corps service as an infantry mortarman, and gymnastics coaching."
	}] })
});
var $$splitComponentImporter$1 = () => import("./labs-epPUjuvF.mjs");
var Route$3 = createFileRoute("/labs")({
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: () => ({ meta: [{ title: "Labs | Zigh Rountree-Custer" }, {
		name: "description",
		content: "NexGenT NCSA hands-on labs, September 2026, with a written evidence report. TryHackMe and home lab practice are ongoing."
	}] })
});
var Route$2 = createFileRoute("/links")({ beforeLoad: () => {
	throw redirect({ to: "/contact" });
} });
var Route$1 = createFileRoute("/projects")({ beforeLoad: () => {
	throw redirect({ to: "/labs" });
} });
var $$splitComponentImporter = () => import("./skills-BiflrK-2.mjs");
var Route = createFileRoute("/skills")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: () => ({ meta: [{ title: "Skills | Zigh Rountree-Custer" }, {
		name: "description",
		content: "Lab tools, SOC concepts, forensics, networking, systems, and app and site work I use or study."
	}] })
});
var rootRouteChildren = {
	IndexRoute: Route$9.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$10
	}),
	AboutRoute: Route$8.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$10
	}),
	CertificationsRoute: Route$7.update({
		id: "/certifications",
		path: "/certifications",
		getParentRoute: () => Route$10
	}),
	ContactRoute: Route$6.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$10
	}),
	EducationRoute: Route$5.update({
		id: "/education",
		path: "/education",
		getParentRoute: () => Route$10
	}),
	ExperienceRoute: Route$4.update({
		id: "/experience",
		path: "/experience",
		getParentRoute: () => Route$10
	}),
	LabsRoute: Route$3.update({
		id: "/labs",
		path: "/labs",
		getParentRoute: () => Route$10
	}),
	LinksRoute: Route$2.update({
		id: "/links",
		path: "/links",
		getParentRoute: () => Route$10
	}),
	ProjectsRoute: Route$1.update({
		id: "/projects",
		path: "/projects",
		getParentRoute: () => Route$10
	}),
	SkillsRoute: Route.update({
		id: "/skills",
		path: "/skills",
		getParentRoute: () => Route$10
	})
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { CONTACT$1 as a, LABS as c, SERVICE as d, SKILL_FILTERS as f, CERT_GROUPS as i, LAB_CHIPS as l, skillTone as m, Shell as n, CORE_STACK as o, SKILL_GROUPS as p, AWARDS$1 as r, JOBS as s, router_exports as t, LINKS as u };

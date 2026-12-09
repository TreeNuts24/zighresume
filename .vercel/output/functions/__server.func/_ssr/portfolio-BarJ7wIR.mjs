import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as ChevronDown, r as ArrowUpRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/portfolio-BarJ7wIR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		to: "/",
		label: "About",
		exact: true
	},
	{
		to: "/projects",
		label: "Projects",
		exact: false
	},
	{
		to: "/skills",
		label: "Skills",
		exact: false
	},
	{
		to: "/links",
		label: "Links",
		exact: false
	}
];
var LINES = [
	{
		kind: "cmd",
		text: "zigh@nashville:~$ whoami"
	},
	{
		kind: "name",
		text: "Zigh Rountree-Custer"
	},
	{
		kind: "role",
		text: "U.S. Marine Corps veteran"
	}
];
var FACTS = [
	{
		k: "track",
		v: "Aspiring penetration tester"
	},
	{
		k: "study",
		v: "Golden Gate University",
		note: "starting"
	},
	{
		k: "build",
		v: "App and site development"
	},
	{
		k: "base",
		v: "Nashville, TN",
		note: "open to remote"
	}
];
var TRAINING = [{
	name: "NexGenT Full Stack Network Associate",
	when: "September 2026"
}, {
	name: "NexGenT Cyber Security Associate",
	when: "October 2026"
}];
var ANALYSIS = [
	"Packet-capture analysis",
	"Memory-dump analysis",
	"File carving"
];
var LABS = [
	"Reconnaissance",
	"Python port scanner",
	"Cryptography",
	"Incident response"
];
var SKILLS = [
	"Nmap",
	"Wireshark",
	"OpenVAS",
	"Burp Suite",
	"OWASP ZAP",
	"Kali Linux",
	"Linux command line",
	"Basic Python"
];
var PROFILES = [
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/zighrountreecuster",
		path: "linkedin.com/in/zighrountreecuster"
	},
	{
		label: "GitHub",
		href: "https://github.com/TreeNuts24",
		path: "github.com/TreeNuts24"
	},
	{
		label: "TryHackMe",
		href: "https://tryhackme.com/p/zghaykub",
		path: "tryhackme.com/p/zghaykub"
	}
];
function useTypedIntro() {
	const [phase, setPhase] = (0, import_react.useState)({
		line: 1,
		char: 0,
		done: false
	});
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setPhase({
				line: LINES.length,
				char: 0,
				done: true
			});
			return;
		}
		let line = 1;
		let char = 0;
		let timer = 0;
		const step = () => {
			const current = LINES[line];
			if (!current) {
				setPhase({
					line,
					char: 0,
					done: true
				});
				return;
			}
			if (char < current.text.length) {
				char += 1;
				setPhase({
					line,
					char,
					done: false
				});
				timer = window.setTimeout(step, current.kind === "name" ? 28 : 14);
				return;
			}
			line += 1;
			char = 0;
			const done = line >= LINES.length;
			setPhase({
				line,
				char,
				done
			});
			if (!done) timer = window.setTimeout(step, 180);
		};
		timer = window.setTimeout(step, 120);
		return () => window.clearTimeout(timer);
	}, []);
	return phase;
}
function typedText(index, phase) {
	if (phase.done || index < phase.line) return LINES[index].text;
	if (index === phase.line) return LINES[index].text.slice(0, phase.char);
	return "";
}
function Caret() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "caret",
		"aria-hidden": "true"
	});
}
function Terminal() {
	const phase = useTypedIntro();
	const command = typedText(0, phase);
	const name = typedText(1, phase);
	const role = typedText(2, phase);
	const caretAt = phase.done ? 2 : phase.line;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "orbit overflow-hidden rounded-2xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between border-b border-line px-4 py-3 sm:px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs text-muted",
				children: "session.log"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-2 font-mono text-xs text-signal",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "status-dot size-1.5 rounded-full bg-signal",
					"aria-hidden": "true"
				}), "live"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 py-5 sm:px-6 sm:py-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "min-h-6 font-mono text-sm text-signal sm:text-base",
					"aria-hidden": "true",
					children: [command, caretAt === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Caret, {}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: `name-draw mt-4 min-h-10 text-2xl font-semibold tracking-tight text-ink sm:min-h-12 sm:text-4xl ${phase.done ? "is-typed" : ""}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Zigh Rountree-Custer"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: name
						}),
						caretAt === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Caret, {}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 min-h-6 font-mono text-sm text-muted sm:text-base",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "U.S. Marine Corps veteran"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: role
						}),
						caretAt === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Caret, {}) : null
					]
				})
			]
		})]
	});
}
function SectionLabel({ index, name }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "section-label font-mono text-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: index
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: " / "
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-crimson",
				children: name
			})
		]
	});
}
function LabList({ title, items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "font-mono text-xs tracking-wide text-crimson uppercase",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-3 space-y-2",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex gap-3 text-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-2 size-1.5 shrink-0 rounded-sm bg-signal",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
		}, item))
	})] });
}
function SiteShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen bg-navy text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#content",
				className: "sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-panel focus:px-3 focus:py-2 focus:text-signal",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "scroll-track",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-line bg-navy/95 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl flex-col px-4 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						activeOptions: { exact: true },
						className: "flex h-12 items-center text-sm font-semibold tracking-tight text-ink sm:h-14",
						children: "Zigh Rountree-Custer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Pages",
						className: "flex h-11 items-center justify-between gap-1 sm:justify-end",
						children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							activeOptions: { exact: item.exact },
							className: "nav-link inline-flex h-11 items-center px-2 font-mono text-sm sm:px-3",
							activeProps: { "aria-current": "page" },
							children: item.label
						}, item.to))
					})]
				})
			}),
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 pb-24 sm:flex-row sm:items-center sm:justify-between sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Zigh Rountree-Custer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-sm text-signal",
						children: "nashville, tn · open to remote"
					})]
				})
			})
		]
	});
}
function PageBody({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		id: "content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20",
			children
		})
	});
}
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "content",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hero-grid pointer-events-none absolute inset-0",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hero-sweep",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto grid max-w-5xl gap-4 px-4 pt-8 pb-14 sm:px-6 sm:pt-12 lg:grid-cols-[1.45fr_0.85fr] lg:items-stretch lg:gap-5 lg:pb-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "surface rounded-2xl p-4 sm:p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs text-crimson",
								children: "what this is"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 text-xl font-semibold tracking-tight",
								children: "A public record, not a company"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-ink",
								children: "This site is Zigh Rountree-Custer's page. It is not a business and not a course. Four things live here: who he is, one finished lab, the tools he uses, and the profiles where that work sits."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "mt-5 space-y-3",
								children: FACTS.map((fact) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-mono text-xs text-crimson",
									children: fact.k
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									className: "mt-1 text-ink",
									children: [fact.v, fact.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-sm text-signal",
										children: [" · ", fact.note]
									}) : null]
								})] }, fact.k))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex flex-col gap-2 sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									className: "btn",
									to: "/projects",
									children: "View labs"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									className: "btn btn-ghost",
									to: "/skills",
									children: "Tools"
								})]
							})
						]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
						index: "01",
						name: "about"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-2xl font-semibold tracking-tight sm:text-3xl",
						children: "Infantry mortarman, now in cybersecurity"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 max-w-3xl space-y-4 text-ink",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "U.S. Marine Corps, 2018 to 2024, infantry mortarman. Honorable discharge. The job was a crew, a clock, and getting the details right when it counted." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "He is training toward penetration testing and is starting at Golden Gate University. Finished NexGenT Full Stack Network Associate in September 2026 and NexGenT Cyber Security Associate in October 2026. The hands-on work is reconnaissance, a Python port scanner, cryptography, incident response, and written analysis of packet captures, memory dumps, and carved files." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "He also builds apps and sites. Based in Nashville, TN, and open to remote. The other pages are the lab record, the tool list, and links to LinkedIn, GitHub, and TryHackMe." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-sm text-crimson",
							children: "training"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "mt-3 divide-y divide-line border-y border-line",
							children: TRAINING.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: item.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "font-mono text-sm text-signal",
									children: item.when
								})]
							}, item.name))
						})]
					})
				]
			})
		})]
	}) });
}
function ProjectsPage() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageBody, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
			index: "02",
			name: "projects"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "reveal mt-3 text-2xl font-semibold tracking-tight sm:text-3xl",
			children: "Completed lab"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 max-w-3xl text-muted",
			children: "One finished project. Open the card for the lab record."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "orbit mt-8 max-w-3xl overflow-hidden rounded-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "lab-title",
					className: "sr-only",
					children: "NexGenT NCSA Hands-On Labs"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "pressable w-full px-4 py-5 text-left sm:px-6 sm:py-6",
					"aria-expanded": open,
					"aria-controls": "lab-record",
					onClick: () => setOpen((value) => !value),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-crimson",
								children: "ncsa · september 2026"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-signal",
								children: "status: complete"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-3 block text-xl font-semibold tracking-tight text-ink sm:text-2xl",
							children: "NexGenT NCSA Hands-On Labs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-3 block max-w-2xl text-base text-muted",
							children: "Packet-capture analysis, memory-dump analysis, and file carving, with a written evidence report."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-5 inline-flex items-center gap-2 font-mono text-sm text-signal",
							children: [open ? "Close lab record" : "Open lab record", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
								className: `size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`,
								"aria-hidden": "true"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					id: "lab-record",
					className: "fold",
					"data-open": open ? "true" : "false",
					role: "region",
					"aria-labelledby": "lab-title",
					inert: !open,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fold-inner",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-line px-4 pt-5 pb-6 sm:px-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-6 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabList, {
									title: "Analysis",
									items: ANALYSIS
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabList, {
									title: "Completed labs",
									items: LABS
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 border-t border-line pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs tracking-wide text-crimson uppercase",
									children: "Deliverable"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: "Written evidence report"
								})]
							})]
						})
					})
				})
			]
		})
	] }) });
}
function SkillsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageBody, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
			index: "03",
			name: "skills"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "reveal mt-3 text-2xl font-semibold tracking-tight sm:text-3xl",
			children: "Tools in use"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4",
			children: SKILLS.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "skill-cell flex min-h-14 items-center gap-2 rounded-xl px-3 py-3 text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "size-1.5 shrink-0 rounded-sm bg-signal",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-sm",
					children: skill
				})]
			}, skill))
		})
	] }) });
}
function LinksPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageBody, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
			index: "04",
			name: "links"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "reveal mt-3 text-2xl font-semibold tracking-tight sm:text-3xl",
			children: "Profiles"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-8 grid max-w-3xl gap-2",
			children: PROFILES.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				className: "link-row group flex min-h-16 items-center justify-between gap-3 rounded-xl px-4 py-3",
				href: link.href,
				target: "_blank",
				rel: "noreferrer noopener",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-medium text-ink group-hover:text-signal",
							children: link.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate font-mono text-sm text-muted group-hover:text-signal",
							children: link.path
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
						className: "size-5 shrink-0 text-signal",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: " (opens in a new tab)"
					})
				]
			}) }, link.href))
		})
	] }) });
}
//#endregion
export { SkillsPage as i, LinksPage as n, ProjectsPage as r, HomePage as t };

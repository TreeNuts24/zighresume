import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as CONTACT$1, f as SKILL_FILTERS, l as LAB_CHIPS, m as skillTone, n as Shell, o as CORE_STACK, p as SKILL_GROUPS, r as AWARDS$1, u as LINKS } from "./router-B4lxd-Ax.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Dl76Jips.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PROOF = [
	"Daily hands-on practice on TryHackMe and a home lab",
	"Built and shipped this live resume site",
	"6+ years of Marine Corps execution under pressure",
	"Available in Nashville / Middle TN or remote"
];
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		page: "home",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-sm text-crimson-text",
						children: "U.S. Marine Corps veteran, moving into tech"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-4xl font-semibold tracking-tight sm:text-5xl",
						children: "Zigh Rountree-Custer"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-3xl text-lg",
						children: "Starting a Cybersecurity degree at Golden Gate University in January 2027. Looking for entry-level offensive security and SOC work, plus apprentice web and app roles."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [
							"Pentesting / Offensive Security",
							"SOC Analyst",
							"Web and app development, entry-level"
						].map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "tag",
							children: role
						}, role))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs font-bold uppercase tracking-wider text-crimson-text",
								children: "Core tech stack"
							}),
							CORE_STACK.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tag tag-cyber",
								children: skill
							}, skill)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								className: "inline-flex min-h-11 items-center font-mono text-sm text-signal underline",
								to: "/",
								hash: "skills",
								children: "Full breakdown"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 grid gap-2 sm:grid-cols-2",
						children: PROOF.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "card px-3 py-3 text-sm sm:text-base",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-signal",
								"aria-hidden": "true",
								children: ["+", " "]
							}), item]
						}, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "btn col-span-2 sm:col-span-1",
								href: `mailto:${CONTACT$1.email}`,
								children: CONTACT$1.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "btn",
								href: CONTACT$1.resume,
								download: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sm:hidden",
									children: "Resume PDF"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Download resume PDF"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "btn btn-ghost",
								href: LINKS[1].href,
								target: "_blank",
								rel: "noopener noreferrer",
								children: "GitHub"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								className: "btn btn-ghost",
								to: "/",
								hash: "work",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sm:hidden",
									children: "Labs"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Technical work and labs"
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillBoard, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "fit",
				className: "mt-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold tracking-tight",
					children: "Where I fit"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-3 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "card card-lift p-4 sm:p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs text-signal",
								children: "Primary"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 text-xl font-semibold",
								children: "Cybersecurity: pentesting and SOC"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-3 space-y-2 text-sm sm:text-base",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Day 1: documentation, SOP discipline, and calm incident reporting." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Lab work: recon, scanning, packet capture, memory analysis, and file carving." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Active focus: TryHackMe and a home lab, every day." })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "card card-lift p-4 sm:p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs text-crimson-text",
								children: "Secondary, apprentice"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 text-xl font-semibold",
								children: "Web and app development"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-3 space-y-2 text-sm sm:text-base",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "This is active learning, not prior agency experience." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Building sites is how I learn how they break." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "I care about clean, secure builds from the first page." })
								]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "work",
				className: "mt-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold tracking-tight",
					children: "Hands-on technical proof and lab work"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-3 lg:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card card-lift p-4 sm:p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs text-signal",
									children: "Shipped"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-xl font-semibold",
									children: "This resume site"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: "Live, responsive, and built to be read in ten seconds."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "mt-3 inline-flex min-h-11 items-center text-signal underline",
									href: LINKS[1].href,
									target: "_blank",
									rel: "noopener noreferrer",
									children: "github.com/TreeNuts24"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card card-lift p-4 sm:p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs text-signal",
									children: "Complete, Sep 2026"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-xl font-semibold",
									children: "NexGenT NCSA hands-on labs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: "Written evidence report. Isolated lab targets only."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 flex flex-wrap gap-2",
									children: [
										"Packet capture",
										"Memory analysis",
										"File carving",
										...LAB_CHIPS
									].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "tag",
										children: item
									}, item))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									className: "mt-3 inline-flex min-h-11 items-center text-signal underline",
									to: "/labs",
									children: "Lab notes"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card card-lift p-4 sm:p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs text-signal",
									children: "Daily"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-xl font-semibold",
									children: "TryHackMe and home lab"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: "Pre Security completed September 2026. Home lab practice is ongoing. No public write-up yet."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "mt-3 inline-flex min-h-11 items-center text-signal underline",
									href: LINKS[2].href,
									target: "_blank",
									rel: "noopener noreferrer",
									children: "TryHackMe profile"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card p-4 sm:p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs text-muted",
									children: "Open slots"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-xl font-semibold",
									children: "Next write-up and repo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: "Reserved for future lab write-ups and GitHub repos. Nothing invented here."
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "education",
				className: "mt-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold tracking-tight",
					children: "Education and trajectory"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-3 lg:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card p-4 sm:p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs text-signal",
									children: "Starting January 2027"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-lg font-semibold",
									children: "Golden Gate University"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: "Cybersecurity degree. Starting, not finished."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card p-4 sm:p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs text-signal",
									children: "Completed 2026"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-lg font-semibold",
									children: "NexGenT"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: "Full Stack Network Associate, Sep 2026. Cyber Security Associate, Oct 2026."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card p-4 sm:p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs text-muted",
									children: "Prior"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-lg font-semibold",
									children: "Penn Foster"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: "High school diploma, February 2018."
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "service",
				className: "mt-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-semibold tracking-tight",
						children: "Marine Corps, 2018 to 2024"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-3xl",
						children: "Infantry mortarman. Honorable discharge. Two overseas deployments. The habits that transfer:"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 grid gap-2 sm:grid-cols-2",
						children: [
							"Wrote to the standard: reports, checklists, and accountability.",
							"Followed SOPs when the timeline was tight.",
							"Troubleshot gear and comms under pressure.",
							"Led and trained teams. Reliable on the next task."
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "card px-3 py-3",
							children: item
						}, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-6 text-lg font-semibold",
						children: "Awards"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 grid gap-2 sm:grid-cols-2",
						children: AWARDS$1.map((award) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "card px-3 py-3 text-sm sm:text-base",
							children: award
						}, award))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-3xl text-muted",
						children: "After the Corps: armed security officer, Archangel Protective Services, Nashville, May 2025 to Jun 2026. Site coverage, incident response, and the written report after."
					})
				]
			})
		]
	});
}
function SkillBoard() {
	const [group, setGroup] = (0, import_react.useState)("all");
	const selected = SKILL_FILTERS.find((item) => item.id === group) ?? SKILL_FILTERS[0];
	const groups = SKILL_GROUPS.filter((item) => selected.id === "all" || selected.groups.includes(item.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "skills",
		className: "mt-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-semibold tracking-tight",
				children: "Technical skills and hands-on capabilities"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				role: "group",
				"aria-label": "Filter skills",
				children: SKILL_FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "chip",
					"aria-pressed": group === item.id,
					onClick: () => setGroup(item.id),
					children: item.label
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 lg:grid-cols-2",
				children: groups.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "skill-card card-lift",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.label }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-ink",
							children: item.proof
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 flex flex-wrap gap-2",
							children: item.items.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: skillTone(item.id),
								children: skill
							}, skill))
						})
					]
				}, item.id))
			})
		]
	});
}
//#endregion
export { HomePage as component };

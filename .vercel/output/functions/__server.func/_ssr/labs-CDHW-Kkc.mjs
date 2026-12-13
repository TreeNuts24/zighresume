import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as LABS, l as LAB_CHIPS, n as Shell } from "./router-B4lxd-Ax.mjs";
import { t as Fold } from "./ui-C3d4cp5N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/labs-CDHW-Kkc.js
var import_jsx_runtime = require_jsx_runtime();
function LabsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		page: "labs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-sm text-crimson-text",
				children: "04 / labs"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl font-semibold tracking-tight sm:text-4xl",
				children: "Labs and projects"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card card-lift mt-6 max-w-3xl p-4 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-signal",
						children: "status: complete"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-2xl font-semibold",
						children: "NexGenT NCSA Hands-On Labs, September 2026"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3",
						children: "Deliverable: a written evidence report (screenshots and findings)."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid max-w-3xl gap-3",
				children: LABS.map((lab, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fold, {
					title: `${index + 1}. ${lab.title}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: lab.body })
				}, lab.title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 flex max-w-3xl flex-wrap gap-2",
				children: LAB_CHIPS.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "chip inline-flex items-center",
					children: chip
				}, chip))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card mt-6 max-w-3xl p-4 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-semibold",
					children: "Home lab"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3",
					children: "Daily practice on an isolated lab. No public write-up yet. This slot stays empty until there is one."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card mt-4 max-w-3xl p-4 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-semibold",
					children: "This website"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3",
					children: [
						"Live resume site. Code is on",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "text-signal underline",
							href: "https://github.com/TreeNuts24",
							target: "_blank",
							rel: "noopener noreferrer",
							children: "github.com/TreeNuts24"
						}),
						"."
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "card mt-4 max-w-3xl p-4 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-muted",
						children: "Open slot"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-xl font-semibold",
						children: "Next write-up"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3",
						children: "Reserved for a future lab write-up. Not a finished project."
					})
				]
			})
		]
	});
}
//#endregion
export { LabsPage as component };

import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, s as JOBS } from "./router-B4lxd-Ax.mjs";
import { t as Fold } from "./ui-C3d4cp5N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/experience-OWCQNj5D.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	"All",
	"Security",
	"Leadership",
	"Coaching"
];
function ExperiencePage() {
	const [filter, setFilter] = (0, import_react.useState)("All");
	const jobs = JOBS.filter((job) => filter === "All" || job.tags.includes(filter));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		page: "experience",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-sm text-crimson-text",
				children: "02 / experience"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl font-semibold tracking-tight sm:text-4xl",
				children: "Experience"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-wrap gap-2",
				role: "group",
				"aria-label": "Filter experience",
				children: FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "chip",
					"aria-pressed": filter === item,
					onClick: () => setFilter(item),
					children: item
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "timeline mt-8 grid max-w-3xl gap-4",
				children: jobs.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Fold, {
					title: job.role,
					meta: `${job.org} · ${job.when}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: job.body }),
						"awards" in job ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3",
							children: job.awards
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-mono text-sm text-signal",
							children: job.tags.join(" · ")
						})
					]
				}, job.role))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 max-w-3xl text-muted",
				children: "Skills from the Corps and from security work that carry into SOC work: alert triage, incident reporting, documentation, working to a procedure, calm under pressure."
			})
		]
	});
}
//#endregion
export { ExperiencePage as component };

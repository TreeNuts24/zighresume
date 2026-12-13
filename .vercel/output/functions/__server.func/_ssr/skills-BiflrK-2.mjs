import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as SKILL_FILTERS, m as skillTone, n as Shell, p as SKILL_GROUPS } from "./router-BbPQaygC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/skills-BiflrK-2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SkillsPage() {
	const [group, setGroup] = (0, import_react.useState)("all");
	const selected = SKILL_FILTERS.find((item) => item.id === group) ?? SKILL_FILTERS[0];
	const groups = SKILL_GROUPS.filter((item) => selected.id === "all" || selected.groups.includes(item.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		page: "skills",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-sm text-crimson-text",
				children: "05 / skills"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl font-semibold tracking-tight sm:text-4xl",
				children: "Skills"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-wrap gap-2",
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
				className: "mt-8 grid max-w-3xl gap-6",
				children: groups.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "skill-card card-lift",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: item.label }),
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
export { SkillsPage as component };

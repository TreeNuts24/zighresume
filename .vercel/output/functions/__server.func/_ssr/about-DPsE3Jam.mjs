import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as SERVICE, n as Shell, r as AWARDS$1 } from "./router-BbPQaygC.mjs";
import { t as Fold } from "./ui-C3d4cp5N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-DPsE3Jam.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		page: "about",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-sm text-crimson-text",
				children: "01 / about"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl font-semibold tracking-tight sm:text-4xl",
				children: "About"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-3xl space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I served 6+ years as a U.S. Marine Corps infantry mortarman from March 2018 to July 2024 and was honorably discharged. I completed two overseas deployments, in the Indo-Pacific and the Middle East. The work was a crew, a radio, a clock, and full accountability of the gear." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "After the Corps I was Patrol Operations Lieutenant at Archangel Protective Services in Nashville from May 2025 to June 2026. That work was site coverage, incident response, and the written report after." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I am training for entry-level pentesting and SOC analyst work, and I am learning web and app development as an apprentice, not as prior agency work. I am starting a Cybersecurity degree at Golden Gate University in January 2027." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-10 text-2xl font-semibold",
				children: "Service"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid max-w-3xl gap-3",
				children: SERVICE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fold, {
					id: "id" in item ? item.id : void 0,
					title: item.title,
					children: "body" in item ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.body }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "list-disc space-y-2 pl-5",
						children: AWARDS$1.map((award) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: award }, award))
					})
				}, item.title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 font-mono text-sm text-signal",
				children: "Interests: cybersecurity, app and site development, coaching."
			})
		]
	});
}
//#endregion
export { AboutPage as component };

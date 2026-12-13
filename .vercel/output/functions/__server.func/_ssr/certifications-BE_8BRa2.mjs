import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as CERT_GROUPS, n as Shell } from "./router-B4lxd-Ax.mjs";
import { t as Fold } from "./ui-C3d4cp5N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/certifications-BE_8BRa2.js
var import_jsx_runtime = require_jsx_runtime();
function CertificationsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		page: "certifications",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-sm text-crimson-text",
				children: "03 / certifications"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl font-semibold tracking-tight sm:text-4xl",
				children: "Certifications"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid max-w-3xl gap-8",
				children: CERT_GROUPS.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-semibold",
						children: group.heading
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-mono text-sm text-signal",
						children: group.note
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid gap-3",
						children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fold, {
							title: item,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Listed on my record. I do not post license numbers or scans here." })
						}, item))
					})
				] }, group.heading))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 font-mono text-sm text-muted",
				children: "Verification available on request through LinkedIn."
			})
		]
	});
}
//#endregion
export { CertificationsPage as component };

import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as CONTACT$1, n as Shell, u as LINKS } from "./router-B4lxd-Ax.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-CuZ_mFOx.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		page: "contact",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-sm text-crimson-text",
				children: "07 / contact"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl font-semibold tracking-tight sm:text-4xl",
				children: "Let's connect"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex max-w-xl flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "btn",
						href: `mailto:${CONTACT$1.email}`,
						children: CONTACT$1.email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "btn btn-ghost",
						href: CONTACT$1.phoneHref,
						children: CONTACT$1.phone
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "btn btn-ghost",
						href: CONTACT$1.resume,
						download: true,
						children: "Download resume PDF"
					}),
					LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "btn btn-ghost",
						href: link.href,
						target: "_blank",
						rel: "noopener noreferrer",
						children: [link.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: " (opens in a new tab)"
						})]
					}, link.href))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 max-w-2xl",
				children: "Ten minutes is enough to see the fit. Nashville and Middle Tennessee, or remote."
			})
		]
	});
}
//#endregion
export { ContactPage as component };

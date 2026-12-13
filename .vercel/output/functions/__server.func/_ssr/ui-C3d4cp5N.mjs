import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-C3d4cp5N.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Fold({ title, meta, children, id }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const panelId = `${id ?? title.replace(/\s+/g, "-").toLowerCase()}-panel`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		id,
		className: "card card-lift overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "pressable flex w-full items-start justify-between gap-3 px-4 py-4 text-left",
			"aria-expanded": open,
			"aria-controls": panelId,
			onClick: () => setOpen((value) => !value),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-semibold text-ink",
				children: title
			}), meta ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block font-mono text-sm text-crimson-text",
				children: meta
			}) : null] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-sm text-signal",
				children: open ? "Close" : "Open"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: panelId,
			className: "fold",
			"data-open": open ? "true" : "false",
			hidden: false,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fold-inner",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-line px-4 pt-3 pb-4 text-ink",
					inert: !open ? true : void 0,
					children
				})
			})
		})]
	});
}
//#endregion
export { Fold as t };

import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as DevelopmentStatus, r as FinalCTA, s as ModuleGrid } from "./site-CfLNa5fZ.mjs";
import { t as PageIntro } from "./page-intro-Dsw1qJRv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/platform-DjBN8lfr.js
var import_jsx_runtime = require_jsx_runtime();
function Platform() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			label: "ONE PLATFORM. EVERY TEAM.",
			title: "Your business, working together.",
			description: "Eight connected modules. One shared foundation. Explore the workspaces and capabilities taking shape inside Operon."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section page-content",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleGrid, { detailed: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "preview-disclaimer",
				children: "Feature lists describe module scope. Development labels are editorial preview classifications, not a functional certification."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DevelopmentStatus, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCTA, {})
	] });
}
//#endregion
export { Platform as component };

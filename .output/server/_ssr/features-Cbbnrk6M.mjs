import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { c as Principles, r as FinalCTA, s as ModuleGrid, u as SectionHeading } from "./site-CfLNa5fZ.mjs";
import { t as PageIntro } from "./page-intro-Dsw1qJRv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/features-Cbbnrk6M.js
var import_jsx_runtime = require_jsx_runtime();
function Features() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			label: "PURPOSEFUL CAPABILITIES",
			title: "Less switching. More doing.",
			description: "Explore the intended capabilities of every module, supported by real interface previews. Not every capability is fully functional or commercially available."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section page-content",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleGrid, { detailed: true })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				label: "BUILT WITH INTENTION",
				title: "A connected way to work."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Principles, {})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCTA, {})
	] });
}
//#endregion
export { Features as component };

import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { s as Network } from "../_libs/lucide-react.mjs";
import { n as DevelopmentStatus, r as FinalCTA } from "./site-CfLNa5fZ.mjs";
import { t as PageIntro } from "./page-intro-Dsw1qJRv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-DmhISX3C.js
var import_jsx_runtime = require_jsx_runtime();
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			label: "A PRODUCT BY PRAJWAL",
			title: "Built for a more connected business.",
			description: "Operon is an all-in-one business management and ERP platform being developed by Prajwal Jadhav. The idea is simple: bring projects, people, sales, finance and operations into one unified workspace."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section page-content about-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "about-card dark-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "about-brand-icon",
						src: "/operon-icon-transparent.png",
						alt: "",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"One Platform. Every Team.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Complete Business Visibility."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Our vision is a business where departments work with shared context, and every role has a focused place to contribute." })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "about-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { size: 30 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"A practical vision.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"A thoughtful foundation."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Our mission is to reduce the fragmentation of everyday business work through connected modules, clear interfaces and organized workspaces. This website introduces the product’s current UI and the direction of its development." })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DevelopmentStatus, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCTA, {})
	] });
}
//#endregion
export { About as component };

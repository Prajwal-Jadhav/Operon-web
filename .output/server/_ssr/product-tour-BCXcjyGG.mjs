import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as Gallery, f as screens, r as FinalCTA } from "./site-CfLNa5fZ.mjs";
import { t as PageIntro } from "./page-intro-Dsw1qJRv.mjs";
import { t as Route } from "./product-tour-CdVh4kWV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-tour-BCXcjyGG.js
var import_jsx_runtime = require_jsx_runtime();
function Tour() {
	const search = Route.useSearch();
	const navigate = useNavigate({ from: "/product-tour" });
	const module = screens.some((s) => s.group === search.module) ? search.module : "Executive Dashboard";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			label: "21 REAL SCREENS. ONE CONNECTED VISION.",
			title: "Explore the Operon experience.",
			description: "Browse the actual product interface. Choose a module, move between its screenshots and take a closer look. Screenshots document an evolving product, not a live ERP application."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section page-content",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, {
				module,
				onModule: (module) => void navigate({
					to: ".",
					search: { module },
					resetScroll: false
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCTA, {})
	] });
}
//#endregion
export { Tour as component };

import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as pageHead } from "./site-CfLNa5fZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BLerVNmp.js
var $$splitComponentImporter = () => import("./routes-zdzP2BHS.mjs");
var Route = createFileRoute("/")({
	validateSearch: (s) => typeof s["module"] === "string" ? { module: s["module"] } : {},
	head: () => pageHead("Your Entire Business. One Connected Platform.", "Discover OPERON, the all-in-one business management platform under development by Prajwal. Explore real product screens for projects, people, sales and finance."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };

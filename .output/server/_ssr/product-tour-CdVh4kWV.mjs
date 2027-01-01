import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as pageHead } from "./site-CfLNa5fZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-tour-CdVh4kWV.js
var $$splitComponentImporter = () => import("./product-tour-BCXcjyGG.mjs");
var Route = createFileRoute("/product-tour")({
	validateSearch: (s) => typeof s["module"] === "string" ? { module: s["module"] } : {},
	head: () => pageHead("Product Tour", "Explore all 21 actual Operon screenshots across projects, sales, finance, HR and more."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };

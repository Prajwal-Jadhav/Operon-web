globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/about-DTnpn8eM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5e5-UO2wSqoFy5E7w2v1bLz+YKZHijM\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 1509,
		"path": "../public/assets/about-DTnpn8eM.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2027-01-01T05:43:01.071Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/operon-icon-transparent.png": {
		"type": "image/png",
		"etag": "\"19984-2wK/Dd5D5THjCq4xN2vjIfqxbJ4\"",
		"mtime": "2027-01-01T06:10:08.268Z",
		"size": 104836,
		"path": "../public/operon-icon-transparent.png"
	},
	"/assets/features-AaBt7IU9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ed-SX0mv629MNZuH/2c6rArjSmcK9k\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 749,
		"path": "../public/assets/features-AaBt7IU9.js"
	},
	"/assets/arrow-up-right-CWeBWjAT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11a5f-RHMORFJDOCR39M3vXQJvyM3qBx8\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 72287,
		"path": "../public/assets/arrow-up-right-CWeBWjAT.js"
	},
	"/assets/jsx-runtime-Cx0BB4qO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"440-7GwVHNgO4EUMk3cR4Bh6KGJPPX4\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 1088,
		"path": "../public/assets/jsx-runtime-Cx0BB4qO.js"
	},
	"/assets/contact-BS_xUBh0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15ca9-j7lUwENwOAcsZGpq09Yp7esk6mU\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 89257,
		"path": "../public/assets/contact-BS_xUBh0.js"
	},
	"/assets/page-intro-B4oOfy7i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11f-Q3FEFBXmwKajG14W8og0lhjn+Qg\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 287,
		"path": "../public/assets/page-intro-B4oOfy7i.js"
	},
	"/assets/platform-B37ewGvH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2fd-e2+gfziPXTX5PYVM46G2l93BgP0\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 765,
		"path": "../public/assets/platform-B37ewGvH.js"
	},
	"/assets/privacy-CSwvGFXL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"753-aYNr68ISvGcV1EPgmf2cQKS7Gik\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 1875,
		"path": "../public/assets/privacy-CSwvGFXL.js"
	},
	"/assets/product-tour-DNkfrIXi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34c-FVOZY9ij6nCcvKB5POOD2ZfDbzU\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 844,
		"path": "../public/assets/product-tour-DNkfrIXi.js"
	},
	"/assets/routes-B8b2ZWad.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1208-g5jZ45Cpwy1KkPDNCx0RhCzK9Ew\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 4616,
		"path": "../public/assets/routes-B8b2ZWad.js"
	},
	"/assets/screen-02-BXcdGrYr.png": {
		"type": "image/png",
		"etag": "\"1b3b0-+ZL2AdPUKf6dQ+SlGzKD+LMF2Z0\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 111536,
		"path": "../public/assets/screen-02-BXcdGrYr.png"
	},
	"/assets/screen-01-DHjPAjB0.png": {
		"type": "image/png",
		"etag": "\"29c64-PXi2DUUGg7ZwJS3Qwfop6ll8TPA\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 171108,
		"path": "../public/assets/screen-01-DHjPAjB0.png"
	},
	"/assets/index-ChGiiknW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"76d4c-B1qAq1ccmpFbvzLuW7x1V8vhk/E\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 486732,
		"path": "../public/assets/index-ChGiiknW.js"
	},
	"/assets/screen-03-CjljQ1MN.png": {
		"type": "image/png",
		"etag": "\"1c8dc-63/JYW1G6EFRAPkrzVwehwGDtA4\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 116956,
		"path": "../public/assets/screen-03-CjljQ1MN.png"
	},
	"/assets/screen-04-DL_KW0Kf.png": {
		"type": "image/png",
		"etag": "\"23a27-ebWcm30L2T7dcYo4mj4iuk2v1iM\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 145959,
		"path": "../public/assets/screen-04-DL_KW0Kf.png"
	},
	"/assets/screen-05-CdmkdAeV.png": {
		"type": "image/png",
		"etag": "\"21fe4-/MiZXpRtmT1YzOplLV/JG70XePw\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 139236,
		"path": "../public/assets/screen-05-CdmkdAeV.png"
	},
	"/assets/screen-06-DVo0vxO5.png": {
		"type": "image/png",
		"etag": "\"22d91-rxT9lp3NrTLDhvFQcWoy39FjcPo\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 142737,
		"path": "../public/assets/screen-06-DVo0vxO5.png"
	},
	"/assets/screen-07-CO0G57f-.png": {
		"type": "image/png",
		"etag": "\"1b9b0-vLUWT5ZHm9qjADf+IaOTsZsMYEA\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 113072,
		"path": "../public/assets/screen-07-CO0G57f-.png"
	},
	"/assets/screen-08-CT67PNjH.png": {
		"type": "image/png",
		"etag": "\"1f02f-h6GmNtwq4uwHrYK7YMG/PZyinqo\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 127023,
		"path": "../public/assets/screen-08-CT67PNjH.png"
	},
	"/assets/screen-09-DKgk5Krd.png": {
		"type": "image/png",
		"etag": "\"1f77a-NSlDq1uB6QWjKc/rVrlYu5NqS4s\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 128890,
		"path": "../public/assets/screen-09-DKgk5Krd.png"
	},
	"/assets/screen-10-DkPdI6xg.png": {
		"type": "image/png",
		"etag": "\"2cccb-VsTWosP9dYRPKQhJfWPPXI2bN1A\"",
		"mtime": "2027-01-01T07:07:03.343Z",
		"size": 183499,
		"path": "../public/assets/screen-10-DkPdI6xg.png"
	},
	"/assets/screen-11-D5gA-4P5.png": {
		"type": "image/png",
		"etag": "\"1cb6a-hXRQhPMAmKSK1nxg95J0o5ZaByw\"",
		"mtime": "2027-01-01T07:07:03.343Z",
		"size": 117610,
		"path": "../public/assets/screen-11-D5gA-4P5.png"
	},
	"/assets/screen-12-PfVkAPEW.png": {
		"type": "image/png",
		"etag": "\"2b5d6-LzSYkbHaxZhQEFXWNqjp2R5oWws\"",
		"mtime": "2027-01-01T07:07:03.343Z",
		"size": 177622,
		"path": "../public/assets/screen-12-PfVkAPEW.png"
	},
	"/assets/screen-13-BzoBv_0C.png": {
		"type": "image/png",
		"etag": "\"2273b-m2tsgpWvHYydGdL1knRNhmYJZ3c\"",
		"mtime": "2027-01-01T07:07:03.343Z",
		"size": 141115,
		"path": "../public/assets/screen-13-BzoBv_0C.png"
	},
	"/assets/screen-15-uhAmdzo_.png": {
		"type": "image/png",
		"etag": "\"17c07-hSp76mdM/PEiCAsHrBOhsyECfUg\"",
		"mtime": "2027-01-01T07:07:03.343Z",
		"size": 97287,
		"path": "../public/assets/screen-15-uhAmdzo_.png"
	},
	"/assets/screen-16-D31SnMcz.png": {
		"type": "image/png",
		"etag": "\"20138-QP3rlZIT5QTOdVWsH4DxluP6RwM\"",
		"mtime": "2027-01-01T07:07:03.343Z",
		"size": 131384,
		"path": "../public/assets/screen-16-D31SnMcz.png"
	},
	"/assets/screen-14-lqP5boBh.png": {
		"type": "image/png",
		"etag": "\"201fc-miVIlKfwELOyFWQnyKeg8T1a6e0\"",
		"mtime": "2027-01-01T07:07:03.343Z",
		"size": 131580,
		"path": "../public/assets/screen-14-lqP5boBh.png"
	},
	"/assets/screen-17-DbuIj76f.png": {
		"type": "image/png",
		"etag": "\"2412d-vCDl7is+qVS/CfULVGCuWpgWoCs\"",
		"mtime": "2027-01-01T07:07:03.343Z",
		"size": 147757,
		"path": "../public/assets/screen-17-DbuIj76f.png"
	},
	"/assets/screen-19-BOZOgwnN.png": {
		"type": "image/png",
		"etag": "\"18dcb-Gwjnu4AmI6OF3Wp4n7PMMu2BlU0\"",
		"mtime": "2027-01-01T07:07:03.350Z",
		"size": 101835,
		"path": "../public/assets/screen-19-BOZOgwnN.png"
	},
	"/assets/screen-18-B90DVnhI.png": {
		"type": "image/png",
		"etag": "\"209da-A5rc9F/W+cccpTFyIdZwHuVZSZQ\"",
		"mtime": "2027-01-01T07:07:03.343Z",
		"size": 133594,
		"path": "../public/assets/screen-18-B90DVnhI.png"
	},
	"/assets/screen-20-BG38NC79.png": {
		"type": "image/png",
		"etag": "\"1b182-B7jII1W7dn4Wq4DWuhCHb9Mz2f4\"",
		"mtime": "2027-01-01T07:07:03.351Z",
		"size": 110978,
		"path": "../public/assets/screen-20-BG38NC79.png"
	},
	"/assets/solutions-BXmciVG7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f9-9TYqbQfI9EY7Bc1N89AS4U/6BFw\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 505,
		"path": "../public/assets/solutions-BXmciVG7.js"
	},
	"/assets/screen-21-CnmJLRr1.png": {
		"type": "image/png",
		"etag": "\"1833c-1hd1FVTSv1JZZgIksdy/KH/vbYo\"",
		"mtime": "2027-01-01T07:07:03.352Z",
		"size": 99132,
		"path": "../public/assets/screen-21-CnmJLRr1.png"
	},
	"/assets/site-DMJmoobV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17ec4-200o319hY19m4DV3HyOYXCcjJ4U\"",
		"mtime": "2027-01-01T07:07:03.324Z",
		"size": 97988,
		"path": "../public/assets/site-DMJmoobV.js"
	},
	"/assets/styles-BsCFyiHG.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"16dbe-t9vXxMHumEUhCqdjiRh9sOxMIx8\"",
		"mtime": "2027-01-01T07:07:03.352Z",
		"size": 93630,
		"path": "../public/assets/styles-BsCFyiHG.css"
	},
	"/assets/terms-DCayky66.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"809-5xXJHlRM5O6fElOFmtdWUUQXQq8\"",
		"mtime": "2027-01-01T07:07:03.335Z",
		"size": 2057,
		"path": "../public/assets/terms-DCayky66.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_4QMYgn = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_4QMYgn
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };

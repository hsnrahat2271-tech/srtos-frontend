globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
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
	"/assets/AccountGate-Cxcfwg5t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32c-JwlJvOd0DiTzjsNwskpoigS5gTw\"",
		"mtime": "2026-08-24T02:46:42.423Z",
		"size": 812,
		"path": "../public/assets/AccountGate-Cxcfwg5t.js"
	},
	"/assets/account-ClQxzTWz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91c-npsxm1mlCeQsmSv7UvRiqg998EM\"",
		"mtime": "2026-08-24T02:46:42.426Z",
		"size": 2332,
		"path": "../public/assets/account-ClQxzTWz.js"
	},
	"/assets/alerts-DCn-AZ9W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18b6-6cMMTKXEuvly4kI5L+55zlp5ZcA\"",
		"mtime": "2026-08-24T02:46:42.435Z",
		"size": 6326,
		"path": "../public/assets/alerts-DCn-AZ9W.js"
	},
	"/assets/index-Cm39D3tu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53eac-77eeiIzMJ/5y9Pz17CHGNCYU2xE\"",
		"mtime": "2026-08-24T02:46:42.421Z",
		"size": 343724,
		"path": "../public/assets/index-Cm39D3tu.js"
	},
	"/assets/jsx-runtime-CIHwb6Jn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1edb-0rtICLht7O+LJbmVl+RrbkaJL0c\"",
		"mtime": "2026-08-24T02:46:42.437Z",
		"size": 7899,
		"path": "../public/assets/jsx-runtime-CIHwb6Jn.js"
	},
	"/assets/live-BZPsm1wT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11fc-/LA0MCASAtTRqj7sqZXFOJw+IxY\"",
		"mtime": "2026-08-24T02:46:42.464Z",
		"size": 4604,
		"path": "../public/assets/live-BZPsm1wT.js"
	},
	"/assets/login-jrri-BdR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7bf-k1aGKgZaHd4RpHmIaQC0CKoXISg\"",
		"mtime": "2026-08-24T02:46:42.479Z",
		"size": 1983,
		"path": "../public/assets/login-jrri-BdR.js"
	},
	"/assets/register-CNRO8lWQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"812-y7iFfkZbfxZuasuNP1exnsv/Dlw\"",
		"mtime": "2026-08-24T02:46:42.482Z",
		"size": 2066,
		"path": "../public/assets/register-CNRO8lWQ.js"
	},
	"/assets/leaflet-src-Bv4pEK9w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24555-aQFz4WCchjSRfh4tCmchvKLXsf4\"",
		"mtime": "2026-08-24T02:46:42.441Z",
		"size": 148821,
		"path": "../public/assets/leaflet-src-Bv4pEK9w.js"
	},
	"/assets/RouteMap-DWwvdCI0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a9-AG7vMYgzM3Tmc0enemicf46YsCE\"",
		"mtime": "2026-08-24T02:46:42.424Z",
		"size": 2473,
		"path": "../public/assets/RouteMap-DWwvdCI0.js"
	},
	"/assets/rolldown-runtime-CbXtAM7H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24d-+aXgvbJ1Wwcp2A8AXKIBByksYC8\"",
		"mtime": "2026-08-24T02:46:42.484Z",
		"size": 589,
		"path": "../public/assets/rolldown-runtime-CbXtAM7H.js"
	},
	"/assets/saved-routes-QQeEN_EE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf5-INmEpOmxDGfqNZdX+dat1Er9vfk\"",
		"mtime": "2026-08-24T02:46:42.488Z",
		"size": 3061,
		"path": "../public/assets/saved-routes-QQeEN_EE.js"
	},
	"/assets/routes-D8hYBthk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31a8-YuWLHd6rAgINqK01UbfXvU+TW8o\"",
		"mtime": "2026-08-24T02:46:42.485Z",
		"size": 12712,
		"path": "../public/assets/routes-D8hYBthk.js"
	},
	"/assets/styles-BAFafi4h.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"12d4e-H35O1+HePmD5xbg5Y+9huPBaA4E\"",
		"mtime": "2026-08-24T02:46:42.489Z",
		"size": 77134,
		"path": "../public/assets/styles-BAFafi4h.css"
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
var _lazy_j5GCfX = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_j5GCfX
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

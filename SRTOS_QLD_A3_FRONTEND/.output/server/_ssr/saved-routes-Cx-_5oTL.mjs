import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { r as accountApi } from "./router-9hqm4UXQ.mjs";
import { t as AccountGate } from "./AccountGate-rr9DHLhx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/saved-routes-Cx-_5oTL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SavedRoutes, {}) });
}
function SavedRoutes() {
	const [routes, setRoutes] = (0, import_react.useState)([]);
	const [error, setError] = (0, import_react.useState)("");
	async function load() {
		try {
			const d = await accountApi("/api/routes");
			setRoutes(d.routes);
			setError("");
		} catch (e) {
			setError(e.message);
		}
	}
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	async function patch(id, p) {
		try {
			await accountApi(`/api/routes/${id}`, {
				method: "PATCH",
				body: JSON.stringify(p)
			});
			await load();
		} catch (e) {
			setError(e.message);
		}
	}
	async function remove(id) {
		if (!confirm("Delete this saved route?")) return;
		try {
			await accountApi(`/api/routes/${id}`, { method: "DELETE" });
			await load();
		} catch (e) {
			setError(e.message);
		}
	}
	function plan(r) {
		const q = new URLSearchParams({
			fromLabel: r.originLabel,
			fromLat: String(r.originLat),
			fromLon: String(r.originLon),
			toLabel: r.destinationLabel,
			toLat: String(r.destinationLat),
			toLon: String(r.destinationLon),
			savedRouteId: String(r.id)
		});
		location.href = `/?${q}`;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "Saved & favourite routes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Only routes owned by your logged-in account are returned by the API."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/",
					className: "rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground",
					children: "Plan a new route"
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-destructive",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-3",
				children: [routes.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
					className: "srtos-card p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-semibold",
								children: [r.isFavourite ? "★ " : "", r.routeName]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: [
									r.originLabel,
									" → ",
									r.destinationLabel
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									"Services: ",
									r.routeCodes.length ? r.routeCodes.join(", ") : "not recorded",
									" · Used ",
									r.usageCount,
									" time",
									r.usageCount === 1 ? "" : "s"
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => plan(r),
									className: "rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground",
									children: "Plan this route"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => patch(r.id, { isFavourite: !r.isFavourite }),
									className: "rounded-md border border-border px-3 py-2 text-xs font-semibold",
									children: r.isFavourite ? "Remove favourite" : "Favourite"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => remove(r.id),
									className: "rounded-md border border-destructive/40 px-3 py-2 text-xs font-semibold text-destructive",
									children: "Delete"
								})
							]
						})]
					})
				}, r.id)), routes.length === 0 && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "srtos-card p-5 text-sm text-muted-foreground",
					children: "No routes saved yet. Plan a journey and use “Save this route”."
				})]
			})
		]
	});
}
//#endregion
export { Page as component };

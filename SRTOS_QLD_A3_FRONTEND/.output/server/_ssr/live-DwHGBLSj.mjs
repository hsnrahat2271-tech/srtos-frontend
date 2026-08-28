import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/live-DwHGBLSj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LiveBoard() {
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		let ctrl = null;
		async function load() {
			ctrl?.abort();
			ctrl = new AbortController();
			try {
				const json = await (await fetch("/api/live", { signal: ctrl.signal })).json();
				if (!cancelled) {
					setData(json);
					setError("");
				}
			} catch (e) {
				if (!cancelled && e?.name !== "AbortError") setError("Could not reach the live service.");
			}
		}
		load();
		const id = setInterval(load, 3e4);
		return () => {
			cancelled = true;
			clearInterval(id);
			ctrl?.abort();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-6xl px-4 py-6 sm:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold sm:text-3xl",
				children: "Live services"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-3xl text-sm text-muted-foreground",
				children: "Current Translink GTFS Realtime vehicle positions, trip updates and alerts for South East Queensland. Refreshed every 30 seconds."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2 text-[11px] font-medium",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: data ? `${data.vehicleCount} live vehicles in feed` : "loading…" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: data ? `${data.tripUpdateCount} trip updates` : "—" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: data?.feedFetchedAt ? `Feed freshness: ${new Date(data.feedFetchedAt).toLocaleTimeString()}` : "Feed freshness: —" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "30 sec refresh" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: data ? data.dataSource : "—" }),
					data?.calculationMs != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, { children: [data.calculationMs, " ms"] })
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-semibold",
					children: "Vehicles in service"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-2",
					children: [(data?.vehicles ?? []).map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "srtos-card flex flex-wrap items-center gap-2 p-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-primary px-2 py-1 text-xs font-bold text-primary-foreground",
								children: v.routeCode
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-secondary px-2 py-0.5 text-[11px] font-semibold text-secondary-foreground",
								children: v.mode
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate font-medium",
									children: v.routeName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block truncate text-xs text-muted-foreground",
									children: [v.status, v.stop ? ` · ${v.stop}` : ""]
								})]
							})
						]
					}, v.id)), !data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-muted-foreground",
						children: "Loading live vehicles…"
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-semibold",
					children: "Upcoming departures"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-2",
					children: [(data?.departures ?? []).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "srtos-card flex flex-wrap items-center gap-2 p-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-primary px-2 py-1 text-xs font-bold text-primary-foreground",
								children: d.routeCode
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-secondary px-2 py-0.5 text-[11px] font-semibold text-secondary-foreground",
								children: d.mode
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate font-medium",
									children: d.routeName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-xs text-muted-foreground",
									children: d.stop
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-semibold",
									children: d.time
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] text-muted-foreground",
									children: d.status
								})]
							})
						]
					}, d.key)), !data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-muted-foreground",
						children: "Loading trip updates…"
					})]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-semibold",
					children: "Current Translink alerts"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-2",
					children: [(data?.alerts ?? []).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "srtos-card p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: a.header
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: a.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-[11px] text-muted-foreground",
								children: [
									"Effect: ",
									a.effect,
									a.routes.length > 0 ? ` · Routes: ${a.routes.join(", ")}` : ""
								]
							})
						]
					}, a.id)), data && (data.alerts ?? []).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-muted-foreground",
						children: "No current alerts published."
					})]
				})]
			})
		]
	});
}
function Pill({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "rounded-full border border-border bg-card px-2.5 py-1 text-muted-foreground",
		children
	});
}
//#endregion
export { LiveBoard as component };

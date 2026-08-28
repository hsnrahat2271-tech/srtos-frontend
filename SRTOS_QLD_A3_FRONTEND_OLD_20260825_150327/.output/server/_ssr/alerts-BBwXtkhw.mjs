import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { r as accountApi } from "./router-AZc1DTP0.mjs";
import { t as AccountGate } from "./AccountGate-D5PTi6qj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/alerts-BBwXtkhw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alerts, {}) });
}
var defaults = {
	serviceAlertsEnabled: true,
	delayAlertsEnabled: true,
	vehicleAlertsEnabled: false,
	delayThresholdMinutes: 10,
	quietHoursEnabled: false,
	quietStart: "22:00",
	quietEnd: "06:00"
};
function Alerts() {
	const [p, setP] = (0, import_react.useState)(defaults);
	const [notes, setNotes] = (0, import_react.useState)([]);
	const [storedAlerts, setStoredAlerts] = (0, import_react.useState)([]);
	const [live, setLive] = (0, import_react.useState)([]);
	const [msg, setMsg] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	async function load() {
		try {
			const [pr, nr, ar] = await Promise.all([
				accountApi("/api/alerts/preferences"),
				accountApi("/api/notifications"),
				accountApi("/api/alerts/stored")
			]);
			setP(pr.preferences);
			setNotes(nr.notifications);
			setStoredAlerts(ar.alerts);
		} catch (e) {
			setError(e.message);
		}
	}
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	async function refreshLive() {
		setMsg("");
		setError("");
		try {
			const r = await fetch("/api/live");
			if (!r.ok) throw new Error("Current Translink alerts could not be loaded.");
			const alerts = (await r.json()).alerts || [];
			setLive(alerts);
			const items = alerts.map((a) => ({
				sourceKey: `translink-${a.id}`,
				sourceName: "Translink GTFS Realtime",
				routes: Array.isArray(a.routes) ? a.routes : [],
				category: "service_alert",
				title: a.header || "Translink alert",
				message: a.description || "",
				severity: "warning"
			}));
			const out = await accountApi("/api/notifications/sync", {
				method: "POST",
				body: JSON.stringify({ items })
			});
			setNotes(out.notifications);
			const stored = await accountApi("/api/alerts/stored");
			setStoredAlerts(stored.alerts);
			setMsg("Current Translink alerts stored in MySQL and checked against your saved route services.");
		} catch (e) {
			setError(e.message);
		}
	}
	async function save() {
		try {
			const d = await accountApi("/api/alerts/preferences", {
				method: "PUT",
				body: JSON.stringify(p)
			});
			setP(d.preferences);
			setMsg("Alert preferences saved.");
		} catch (e) {
			setError(e.message);
		}
	}
	async function read(id) {
		await accountApi(`/api/notifications/${id}/read`, { method: "PATCH" });
		await load();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold",
				children: "Alerts & notifications"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Current source alerts and personal in-app notifications are stored in MySQL. SMS, email and push delivery are not claimed."
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-destructive",
				children: error
			}),
			msg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm font-medium text-primary",
				children: msg
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "srtos-card mt-5 grid gap-3 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: "Preferences"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Service alerts",
						value: p.serviceAlertsEnabled,
						set: (v) => setP({
							...p,
							serviceAlertsEnabled: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Delay alerts",
						value: p.delayAlertsEnabled,
						set: (v) => setP({
							...p,
							delayAlertsEnabled: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Vehicle updates",
						value: p.vehicleAlertsEnabled,
						set: (v) => setP({
							...p,
							vehicleAlertsEnabled: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm",
						children: ["Delay threshold (minutes)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 1,
							max: 60,
							value: p.delayThresholdMinutes,
							onChange: (e) => setP({
								...p,
								delayThresholdMinutes: Number(e.target.value)
							}),
							className: "ml-2 w-20 rounded-md border border-input bg-background px-2 py-1"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Quiet hours",
						value: p.quietHoursEnabled,
						set: (v) => setP({
							...p,
							quietHoursEnabled: v
						})
					}),
					p.quietHoursEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
							"From",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "time",
								value: p.quietStart || "22:00",
								onChange: (e) => setP({
									...p,
									quietStart: e.target.value
								}),
								className: "rounded border border-input bg-background px-2 py-1"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
							"To",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "time",
								value: p.quietEnd || "06:00",
								onChange: (e) => setP({
									...p,
									quietEnd: e.target.value
								}),
								className: "rounded border border-input bg-background px-2 py-1"
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: save,
							className: "rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground",
							children: "Save preferences"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: refreshLive,
							className: "rounded-md border border-border px-4 py-2 text-sm font-semibold",
							children: "Check current Translink alerts"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: "Relevant alerts stored in MySQL"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "These are source alerts with no route restriction or a route code matching one of your saved routes."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-2",
						children: [storedAlerts.slice(0, 10).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "srtos-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: a.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: a.message
								}),
								a.routeCodes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs",
									children: ["Routes: ", a.routeCodes.join(", ")]
								})
							]
						}, a.id)), storedAlerts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "srtos-card p-4 text-sm text-muted-foreground",
							children: "No relevant source alerts stored yet. Use “Check current Translink alerts”."
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-semibold",
					children: "My notifications"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid gap-2",
					children: [notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
						className: `srtos-card p-4 ${n.isRead ? "opacity-70" : ""}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: n.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: n.message
								}),
								n.routeCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs",
									children: ["Route ", n.routeCode]
								})
							] }), !n.isRead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => read(n.id),
								className: "text-xs font-semibold text-primary",
								children: "Mark read"
							})]
						})
					}, n.id)), notes.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "srtos-card p-4 text-sm text-muted-foreground",
						children: "No personal notifications stored yet."
					})]
				})]
			}),
			live.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-5 text-xs text-muted-foreground",
				children: [
					"Checked ",
					live.length,
					" current Translink alert",
					live.length === 1 ? "" : "s",
					"; source alerts are stored in MySQL, while personal notifications are created only when the alert matches the signed-in user's saved route codes (or is not route-specific)."
				]
			})
		]
	});
}
function Toggle({ label, value, set }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex items-center gap-2 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "checkbox",
			checked: value,
			onChange: (e) => set(e.target.checked)
		}), label]
	});
}
//#endregion
export { Page as component };

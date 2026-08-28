import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link, v as ClientOnly } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useAuth, r as accountApi } from "./router-9hqm4UXQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BMjHE1N1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PlaceInput({ id, label, placeholder, value, onChange, onSelect }) {
	const [suggestions, setSuggestions] = (0, import_react.useState)([]);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const box = (0, import_react.useRef)(null);
	const skip = (0, import_react.useRef)(false);
	const initialValue = (0, import_react.useRef)(value);
	(0, import_react.useEffect)(() => {
		function onDocClick(e) {
			if (box.current && !box.current.contains(e.target)) setOpen(false);
		}
		document.addEventListener("mousedown", onDocClick);
		return () => document.removeEventListener("mousedown", onDocClick);
	}, []);
	(0, import_react.useEffect)(() => {
		if (skip.current) {
			skip.current = false;
			return;
		}
		if (value === initialValue.current) return;
		const q = value.trim();
		if (q.length < 2) {
			setSuggestions([]);
			return;
		}
		const ctrl = new AbortController();
		const t = setTimeout(async () => {
			setLoading(true);
			try {
				const json = await (await fetch(`/api/geocode?q=${encodeURIComponent(q)}`, { signal: ctrl.signal })).json();
				setSuggestions((json.results ?? []).slice(0, 10));
				if (document.activeElement === document.getElementById(id)) setOpen(true);
			} catch {} finally {
				setLoading(false);
			}
		}, 250);
		return () => {
			clearTimeout(t);
			ctrl.abort();
		};
	}, [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		ref: box,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: id,
				className: "text-xs font-semibold tracking-wide text-muted-foreground",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id,
				type: "text",
				autoComplete: "off",
				className: "mt-1 w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30",
				placeholder,
				value,
				onChange: (e) => onChange(e.target.value),
				onFocus: () => suggestions.length > 0 && setOpen(true)
			}),
			loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute top-8 right-3 text-[11px] text-muted-foreground",
				children: "searching…"
			}),
			open && suggestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "absolute z-30 mt-1 max-h-72 w-full overflow-auto rounded-md border border-border bg-card shadow-lg",
				children: suggestions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "block w-full px-3 py-2 text-left text-sm hover:bg-accent",
					onClick: () => {
						skip.current = true;
						onChange(s.label);
						onSelect(s);
						setOpen(false);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium text-foreground",
						children: s.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-[11px] text-muted-foreground",
						children: s.source === "anchor" ? "Queensland transit anchor" : s.detail ?? "Queensland"
					})]
				}) }, s.id))
			})
		]
	});
}
function Planner() {
	const { user } = useAuth();
	const [fromText, setFromText] = (0, import_react.useState)("Brisbane Central"), [toText, setToText] = (0, import_react.useState)("UQ St Lucia");
	const [fromPlace, setFromPlace] = (0, import_react.useState)(null), [toPlace, setToPlace] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)(null), [data, setData] = (0, import_react.useState)(null), [error, setError] = (0, import_react.useState)(""), [loading, setLoading] = (0, import_react.useState)(false), [updatedAt, setUpdatedAt] = (0, import_react.useState)(0), [selected, setSelected] = (0, import_react.useState)(0), [saveMsg, setSaveMsg] = (0, import_react.useState)("");
	const [savedRouteId, setSavedRouteId] = (0, import_react.useState)(null);
	const abort = (0, import_react.useRef)(null), usedInvocation = (0, import_react.useRef)(null);
	const buildParams = (0, import_react.useCallback)(() => {
		const sp = new URLSearchParams();
		const add = (prefix, text, place) => {
			if (place && place.label.trim().toLowerCase() === text.trim().toLowerCase()) {
				sp.set(`${prefix}Lat`, String(place.lat));
				sp.set(`${prefix}Lon`, String(place.lon));
				sp.set(`${prefix}Label`, place.label);
				if (place.source === "anchor") sp.set(`${prefix}Id`, place.id);
			} else sp.set(`${prefix}Text`, text);
		};
		add("from", fromText, fromPlace);
		add("to", toText, toPlace);
		return sp.toString();
	}, [
		fromText,
		toText,
		fromPlace,
		toPlace
	]);
	const run = (0, import_react.useCallback)(async (params, showSpinner) => {
		abort.current?.abort();
		const ctrl = new AbortController();
		abort.current = ctrl;
		if (showSpinner) setLoading(true);
		try {
			const res = await fetch(`/api/journey?${params}`, { signal: ctrl.signal });
			const json = await res.json();
			if (!res.ok) {
				setError(json.error ?? "Journey could not be calculated.");
				setData(null);
			} else {
				setError("");
				setData(json);
				setUpdatedAt(Date.now());
			}
		} catch (e) {
			if (e?.name !== "AbortError") setError("Network error while contacting the journey service.");
		} finally {
			if (showSpinner) setLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (!query) return;
		run(query, true);
		const id = setInterval(() => void run(query, false), 2e4);
		return () => clearInterval(id);
	}, [query, run]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const s = new URLSearchParams(window.location.search);
		const fl = s.get("fromLabel"), tl = s.get("toLabel"), fla = Number(s.get("fromLat")), flo = Number(s.get("fromLon")), tla = Number(s.get("toLat")), tlo = Number(s.get("toLon"));
		const sid = Number(s.get("savedRouteId"));
		if (fl && tl && Number.isFinite(fla) && Number.isFinite(flo) && Number.isFinite(tla) && Number.isFinite(tlo)) {
			const fp = {
				id: "saved-origin",
				label: fl,
				lat: fla,
				lon: flo,
				source: "osm"
			}, tp = {
				id: "saved-destination",
				label: tl,
				lat: tla,
				lon: tlo,
				source: "osm"
			};
			setFromText(fl);
			setToText(tl);
			setFromPlace(fp);
			setToPlace(tp);
			const q = new URLSearchParams({
				fromLat: String(fla),
				fromLon: String(flo),
				fromLabel: fl,
				toLat: String(tla),
				toLon: String(tlo),
				toLabel: tl
			});
			setQuery(q.toString());
			if (Number.isInteger(sid) && sid > 0) setSavedRouteId(sid);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (!data || !savedRouteId || usedInvocation.current === savedRouteId) return;
		usedInvocation.current = savedRouteId;
		accountApi(`/api/routes/${savedRouteId}/use`, { method: "POST" }).catch(() => {});
	}, [data, savedRouteId]);
	function find(e) {
		e.preventDefault();
		if (fromText.trim().length < 2 || toText.trim().length < 2) {
			setError("Enter both a From and a To location in Queensland (2+ characters).");
			return;
		}
		setSelected(0);
		setSavedRouteId(null);
		usedInvocation.current = null;
		setQuery(buildParams());
	}
	async function save() {
		if (!data || !user) return;
		setSaveMsg("");
		try {
			const codes = [...new Set((data.transit ?? []).map((t) => String(t.routeCode || "")).filter(Boolean))];
			await accountApi("/api/routes", {
				method: "POST",
				body: JSON.stringify({
					routeName: `${data.origin.label} → ${data.destination.label}`,
					originLabel: data.origin.label,
					originLat: data.origin.lat,
					originLon: data.origin.lon,
					destinationLabel: data.destination.label,
					destinationLat: data.destination.lat,
					destinationLon: data.destination.lon,
					routeCodes: codes,
					journeySnapshot: {
						savedAt: (/* @__PURE__ */ new Date()).toISOString(),
						live: Boolean(data.live),
						road: (data.road ?? []).slice(0, 2).map((r) => ({
							name: r.name,
							durationMin: r.durationMin,
							distanceKm: r.distanceKm
						})),
						transit: (data.transit ?? []).slice(0, 3).map((t) => ({
							routeCode: t.routeCode,
							routeName: t.routeName,
							mode: t.mode,
							durationMin: t.durationMin,
							status: t.status
						}))
					}
				})
			});
			setSaveMsg("Route saved to your account.");
		} catch (e) {
			setSaveMsg(e.message || "Could not save route.");
		}
	}
	const transit = data?.transit ?? [], active = transit[selected] ?? null, road = data?.road ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-6xl px-4 py-6 sm:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl leading-tight font-bold sm:text-4xl",
						children: "Plan the trip. See what is live."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-3xl text-sm text-muted-foreground sm:text-base",
						children: "Queensland-only location search, Project OSRM road routing and current Translink GTFS Realtime updates for South East Queensland bus, train, ferry and tram services."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2 text-[11px] font-medium",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: data?.live ? "Live Translink feed" : "Feed status shown per result" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "30 sec live board refresh" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "Selected journey refresh: 20 sec" }),
							updatedAt > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, { children: ["Updated ", new Date(updatedAt).toLocaleTimeString()] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: find,
				className: "srtos-card grid gap-4 p-4 sm:grid-cols-2 sm:p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaceInput, {
						id: "from",
						label: "FROM (Queensland)",
						placeholder: "Type a Queensland place, e.g. Brisbane Central",
						value: fromText,
						onChange: setFromText,
						onSelect: setFromPlace
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaceInput, {
						id: "to",
						label: "TO (Queensland)",
						placeholder: "Type a Queensland place, e.g. UQ St Lucia",
						value: toText,
						onChange: setToText,
						onSelect: setToPlace
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-2 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: loading,
								className: "rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60",
								children: loading ? "Finding live route…" : "Find live route"
							}),
							data && user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: save,
								className: "rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary",
								children: "Save this route"
							}),
							data && !user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/login",
								className: "rounded-md border border-border px-4 py-3 text-sm font-semibold",
								children: "Log in to save"
							})
						]
					})
				]
			}),
			saveMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm font-medium text-primary",
				children: saveMsg
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive",
				children: error
			}),
			data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6 lg:col-span-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "srtos-card p-4 sm:p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-semibold",
									children: "Journey summary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: [
										"From ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-foreground",
											children: data.origin?.label
										}),
										" to ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-foreground",
											children: data.destination?.label
										}),
										". ",
										transit.length > 0 ? `${transit.length} current Translink option${transit.length > 1 ? "s" : ""} derived from the official SEQ GTFS feed for these exact coordinates.` : data.transitNote ?? "No verified public-transport match for this journey.",
										" ",
										road.length > 0 ? `Road routing: ${road[0].durationMin} min / ${road[0].distanceKm} km via Project OSRM.` : "Road routing unavailable right now."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-[11px] text-muted-foreground",
									children: data.live ? "Live Translink GTFS Realtime data in use." : "Translink realtime feed unavailable — schedule-only information shown, not live."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-semibold",
									children: "Public transport alternatives"
								}),
								transit.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "srtos-card p-4 text-sm text-muted-foreground",
									children: data.transitNote
								}),
								transit.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSelected(i),
									className: `srtos-card block w-full p-4 text-left ${i === selected ? "ring-2 ring-ring" : "hover:bg-accent/40"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-md bg-primary px-2.5 py-1 text-sm font-bold text-primary-foreground",
													children: t.routeCode
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-md bg-secondary px-2 py-1 text-[11px] font-semibold",
													children: t.mode
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-medium",
													children: t.routeName
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [
												"Towards ",
												t.headsign,
												" · ",
												t.durationMin,
												" min scheduled · ",
												t.stopsCount,
												" stops"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `rounded px-2 py-1 font-semibold ${t.live ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`,
												children: t.live ? `Live · ${t.status}` : t.status
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-2 space-y-1 text-xs text-muted-foreground",
											children: (t.departures ?? []).map((d, k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"Departs ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: d.time
												}),
												" → arrives ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: d.arrival
												}),
												" · ",
												d.live ? d.status : "scheduled"
											] }, k))
										}),
										(t.alerts ?? []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-2 space-y-1 text-xs text-destructive",
											children: t.alerts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["⚠ ", a.header] }, a.id))
										})
									]
								}, `${t.routeId}-${i}`))
							]
						}),
						road.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "srtos-card p-4 sm:p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-semibold",
								children: "Road routes (Project OSRM)"
							}), road.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 border-t border-border pt-3 first:border-0 first:pt-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-medium",
									children: [
										r.name,
										" · ",
										r.durationMin,
										" min · ",
										r.distanceKm,
										" km"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "mt-1 list-decimal space-y-0.5 pl-5 text-xs text-muted-foreground",
									children: (r.steps ?? []).map((s, k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: s }, k))
								})]
							}, i))]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6 lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "srtos-card overflow-hidden p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-2 px-1 text-base font-semibold",
								children: "Route map"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[320px] rounded-md bg-muted" }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "px-1 pt-2 text-[11px] text-muted-foreground",
								children: [
									"Teal line: selected ",
									active?.mode ?? "transit",
									" route. Dashed grey: road route. A = from, B = to, ▲ = live vehicle."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "srtos-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-semibold",
							children: "Alerts for these services"
						}), transit.flatMap((t) => t.alerts ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "No current Translink alerts for the derived routes."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-2 text-sm",
							children: transit.flatMap((t) => (t.alerts ?? []).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "border-l-2 border-destructive pl-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: a.header
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: a.description
								})]
							}, `${t.routeId}-${a.id}`)))
						})]
					})]
				})]
			})
		]
	});
}
function Badge({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "rounded-full border border-border bg-card px-2.5 py-1 text-muted-foreground",
		children
	});
}
//#endregion
export { Planner as component };

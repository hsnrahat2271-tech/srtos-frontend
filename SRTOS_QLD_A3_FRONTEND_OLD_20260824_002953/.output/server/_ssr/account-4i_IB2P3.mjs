import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as useAuth, r as accountApi } from "./router-DF0NhUNi.mjs";
import { t as AccountGate } from "./AccountGate-DUd5Mkbf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-4i_IB2P3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Account, {}) });
}
function Account() {
	const { profile, refresh } = useAuth();
	const [form, setForm] = (0, import_react.useState)(profile);
	const [msg, setMsg] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => setForm(profile), [profile]);
	if (!form) return null;
	const field = "rounded-md border border-input bg-background px-3 py-2";
	async function save(e) {
		e.preventDefault();
		setMsg("");
		setError("");
		try {
			await accountApi("/api/profile", {
				method: "PUT",
				body: JSON.stringify(form)
			});
			await refresh();
			setMsg("Profile saved.");
		} catch (e) {
			setError(e.message);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold",
				children: "My profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Personal data is stored in MySQL for the signed-in account."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: save,
				className: "srtos-card mt-5 grid gap-4 p-5 sm:grid-cols-2",
				children: [
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "sm:col-span-2 text-sm text-destructive",
						children: error
					}),
					msg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "sm:col-span-2 text-sm font-medium text-primary",
						children: msg
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1 text-sm",
						children: ["Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							disabled: true,
							value: form.email,
							className: `${field} opacity-70`
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1 text-sm",
						children: ["Display name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							maxLength: 100,
							value: form.displayName || "",
							onChange: (e) => setForm({
								...form,
								displayName: e.target.value
							}),
							className: field
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1 text-sm",
						children: ["Phone", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							maxLength: 40,
							value: form.phone || "",
							onChange: (e) => setForm({
								...form,
								phone: e.target.value
							}),
							className: field
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1 text-sm",
						children: ["Occupation", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							maxLength: 120,
							value: form.occupation || "",
							onChange: (e) => setForm({
								...form,
								occupation: e.target.value
							}),
							className: field
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1 text-sm sm:col-span-2",
						children: ["Home location", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							maxLength: 255,
							value: form.homeLocation || "",
							onChange: (e) => setForm({
								...form,
								homeLocation: e.target.value
							}),
							className: field
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground sm:w-fit",
						children: "Save profile"
					})
				]
			})
		]
	});
}
//#endregion
export { Page as component };

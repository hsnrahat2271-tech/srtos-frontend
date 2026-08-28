import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as useNavigate, h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useAuth } from "./router-DF0NhUNi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-DPG-qjmj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Register() {
	const { register, user } = useAuth();
	const nav = useNavigate();
	const [displayName, setDisplayName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	if (user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-xl px-4 py-10",
		children: "Already signed in."
	});
	async function submit(e) {
		e.preventDefault();
		setBusy(true);
		setError("");
		try {
			await register(email, password, displayName);
			await nav({ to: "/account" });
		} catch (e) {
			setError(e.message || "Could not register.");
		} finally {
			setBusy(false);
		}
	}
	const cls = "rounded-md border border-input bg-background px-3 py-2";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-md px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "srtos-card grid gap-4 p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "Create account"
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-md border border-destructive/40 bg-destructive/10 p-2 text-sm text-destructive",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-1 text-sm font-medium",
					children: ["Display name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						required: true,
						maxLength: 100,
						value: displayName,
						onChange: (e) => setDisplayName(e.target.value),
						className: cls
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-1 text-sm font-medium",
					children: ["Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						required: true,
						type: "email",
						value: email,
						onChange: (e) => setEmail(e.target.value),
						className: cls
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-1 text-sm font-medium",
					children: [
						"Password",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							required: true,
							minLength: 8,
							type: "password",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							className: cls
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-normal text-muted-foreground",
							children: "8–128 characters."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					disabled: busy,
					className: "rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground disabled:opacity-60",
					children: busy ? "Creating…" : "Register"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: ["Already registered? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						className: "font-semibold text-primary",
						children: "Log in"
					})]
				})
			]
		})
	});
}
//#endregion
export { Register as component };

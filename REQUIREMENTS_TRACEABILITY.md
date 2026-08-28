# Assessment 3 requirement traceability

| Requirement from Rahat | Frontend implementation |
|---|---|
| Profile | `src/routes/account.tsx` |
| Log in / Log out | `login.tsx`, `AuthContext.tsx`, auth-aware root navigation |
| Secure user session | credentialed requests; token is not exposed to localStorage |
| Save routes | `Save this route` in current planner replacement |
| Favourite routes | `saved-routes.tsx` |
| Display own saved/favourite routes | `saved-routes.tsx`; backend enforces ownership |
| Alerts/notifications | `alerts.tsx` |
| Notifications connected to user | account API; backend owns user association |
| MySQL | frontend calls the separate A3 MySQL backend API |
| Keep existing Lovable website | overlay replaces only root/planner and adds account files; Live/GTFS/OSRM files are untouched |
| Do not use Lovable prompt-generated implementation | `apply-a3-overlay.mjs` performs ordinary file copies with backups |
| End-to-end flow | Login → Profile → Plan/Save/Favourite → Alerts → Logout |

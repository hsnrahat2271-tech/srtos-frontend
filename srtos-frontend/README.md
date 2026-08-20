# SRTOS QLD – Assessment 3 Frontend (Fixed)

This is the corrected version of Rahat's original `srtos-frontend` React project. It keeps the intended Dashboard / Login / Register / Saved Routes / Alerts / Profile experience and fixes its integration with the `srtos-qld` backend.

## Main fixes

- Authentication token is restored by validating it against `/api/profile` after refresh.
- Protected API requests send the Bearer token reliably.
- A 401 clears the in-app session without trying to navigate to a non-existent React browser route.
- Saved Routes uses the backend's camelCase fields (`routeName`, `fromLocation`, `usageCount`, etc.).
- Saved Routes now supports create, favourite/unfavourite, mark-as-used and delete against real backend endpoints.
- Alert Settings uses the backend camelCase preference contract and persists correctly.
- Email, SMS, push and road-incident channels are explicitly shown as unavailable rather than falsely advertised.
- Dashboard statistics come from real saved-route / alert data rather than hard-coded zero values.
- Profile data can be edited and saved.
- Backend address can be set with `REACT_APP_API_BASE_URL` instead of being permanently hard-coded.

## Run

Start the backend first. Then:

```bash
npm install
npm start
```

Default frontend: `http://localhost:3000`
Default backend: `http://127.0.0.1:4173`

If the backend runs elsewhere, copy `.env.example` to `.env` and change:

```text
REACT_APP_API_BASE_URL=http://127.0.0.1:4173
```

## Verify

```bash
npm test -- --watchAll=false
npm run build
```

The final handover was tested with its React test suite and an optimized production build.

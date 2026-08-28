SRTOS QLD A3 — RAHAT FRONTEND PACKAGE
=====================================

This ZIP contains the Assessment 3 frontend integration separately from the backend.

It preserves the existing Assessment 2 Lovable/TanStack frontend and manually adds:
- Register / Log in / Log out UI
- Account/Profile
- Save route
- Saved Routes + Favourite
- Alerts & Notifications
- Auth-aware navigation

It also restores the official Translink static GTFS index omitted from the exported A2 ZIP and restores the ESLint config.

IMPORTANT:
- The account API backend must be running separately on http://localhost:4173
- The frontend is intended to run locally on http://localhost:8080
- No Base44.
- No Lovable AI prompt generation is required.
- The public A2 site is not changed.

GIT BASH:
1. ./01_PREPARE_FRONTEND_GIT_BASH.sh
2. ./02_VALIDATE_FRONTEND_GIT_BASH.sh
3. ./03_START_FRONTEND_GIT_BASH.sh

POWERSHELL:
1. powershell -ExecutionPolicy Bypass -File .\01_PREPARE_FRONTEND_WINDOWS.ps1
2. powershell -ExecutionPolicy Bypass -File .\02_VALIDATE_FRONTEND_WINDOWS.ps1
3. powershell -ExecutionPolicy Bypass -File .\03_START_FRONTEND_WINDOWS.ps1

Expected validation result:
FRONTEND VALIDATION: PASS

Browser:
http://localhost:8080/

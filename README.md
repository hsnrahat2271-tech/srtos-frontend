# SRTOS QLD – Assessment 3 Frontend Manual Integration

This ZIP is a **source-code overlay** for the existing working Lovable/TanStack SRTOS QLD project. It is not a replacement Base44 app and it does not require Lovable AI prompt generation.

## Adds to the existing website
- Register / Log in / Log out.
- My Profile.
- `Save this route` on a successful existing Plan Trip result.
- Saved Routes, favourite/unfavourite, delete, exact-coordinate `Plan this route`, usage count.
- Alerts & Notifications, personal preferences, current Translink alert check.
- Retrieval of relevant source alerts stored in the MySQL `alerts` table.
- Personal in-app notifications stored in MySQL.
- Auth-aware navigation.

## Preserves
`src/routes/live.tsx`, `/api/geocode`, `/api/journey`, `/api/live`, GTFS processing, Queensland anchors/place search, Leaflet route map and existing transport behaviour.

## Manual merge method
Run `node apply-a3-overlay.mjs --target=C:\path\to\existing-lovable-source` from this extracted folder. The script validates the expected SRTOS baseline files and creates a timestamped backup of every source file it replaces.

For the easiest clean-Windows setup, use the outer handover package's `01_PREPARE_PROJECT_WINDOWS.ps1` instead of doing these steps manually.

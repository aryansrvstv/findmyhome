# Find My Home — Mocha Edition
A fictional Dehradun rental platform for the GharPadharo full-stack internship challenge. Built with Next.js App Router, TypeScript, Tailwind CSS and MongoDB native driver.

## Run locally
Use Node.js 22+ and npm. Run `npm install`, copy `.env.example` to `.env.local`, and set `MONGODB_URI` using your own Atlas database credentials. Never commit this file. Configure Atlas database user and network access. Run `npm run seed` and `npm run dev`. Open http://localhost:3000.

If upgrading the previous edition, keep the existing `.env.local`. The seed script adds missing fictional records and fills empty image fields without overwriting other fields or existing photos. Do not run it against production data.

## Architecture
The seeker and owner pages fetch the same MongoDB collection through Next.js route handlers. Search and combined type/budget filtering operate on the fetched listings. `lib/property.ts` validates writes; `lib/db.ts` reuses the database client. The owner dashboard is intentionally public and demo-only.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/properties | List properties |
| POST | /api/properties | Create property |
| GET | /api/properties/:id | Read property |
| PUT | /api/properties/:id | Update property |
| DELETE | /api/properties/:id | Delete property |

## Testing
- `npm test`: validation unit tests.
- `npm run typecheck` and `npm run build`: type and production checks.
- With the dev server running in another terminal, `npm run smoke`: live CRUD and validation smoke test. It creates and deletes a temporary listing. Only run against your own demo database. For deployed testing use `npm run smoke -- https://YOUR-DEPLOYMENT`.
- Manually verify welcome animation, search by title/locality, combined filters, reset, detail page, delete cancellation, empty/error states, persistence after reload and mobile layout.

## Images
Seed listings use illustrative Unsplash CDN image URLs, not photographs of the fictional addresses. The URLs could not be fetched or verified in the editing environment. Local original SVG room illustrations are included as fallback. All listing imagery is labeled illustrative. Verify remote photos and their suitability before submission.

## Deployment
Push source to GitHub, keeping `.env.local` private. Import the repository in Vercel and set `MONGODB_URI` in environment variables. Configure Atlas access for the deployment and use a database user limited to read/write on `find_my_home`. If broad IP access is necessary for a demo, use strong unique credentials and remove the access rule after evaluation. Deploy, then verify the live URL and API. Submit repository and live demo links.

## AI assistance and verification
ChatGPT generated the initial implementation and assisted with UI, debugging, image fallbacks, code cleanup, validation tests and documentation. The candidate configured Atlas, resolved authentication and demonstrated five listings on the previous local version. The revised version's validation tests and TypeScript syntax parsing were run in the editing environment; dependency installation was blocked, so full build, live CRUD and visual verification remain pending. Update this statement with actual candidate review, changes and test results before submission.

## Known limitations
Public demo owner dashboard; no authentication, bookings, payments or image uploads. Fictional listings only. Remote photo availability depends on the external CDN. The revised application has not been deployed or tested against a live database in the editing environment.

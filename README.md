# Find My Home

A Dehradun rental demo for the GharPadharo Full Stack Developer internship assignment. Browse fictional PGs, hostels and flats, or manage the same listings from the owner dashboard.

[Explore rentals](https://findmyhome-theta.vercel.app/#properties) · [Open Owner Studio](https://findmyhome-theta.vercel.app/owner)

**Demo only:** Owner Studio is public. Please use fictional data and edit or delete only your own test listings.

## Try the two views

- **Property seeker:** Search by title or locality, combine property type and maximum monthly rent, or reset all filters. Open a listing to see its photo, rent, amenities and availability.
- **Demo owner:** Create a temporary listing, change its rent or availability, then refresh the seeker view to see the update. Deleting a listing requires confirmation.

## How it works

The interface uses React, TypeScript, Next.js App Router and Tailwind CSS. Both views use Next.js Route Handlers to access the same MongoDB Atlas collection, `find_my_home.properties`. The browser filters the fetched listings. [Database connection](lib/db.ts) and [server-side validation](lib/property.ts) are separate from the UI.

| Method | Route | Action |
| --- | --- | --- |
| GET | `/api/properties` | List all properties |
| GET | `/api/properties/:id` | Read one property |
| POST | `/api/properties` | Create a listing |
| PUT | `/api/properties/:id` | Update a listing |
| DELETE | `/api/properties/:id` | Delete a listing |

Writes require a title, locality, supported property type, positive rent, amenities array and availability flag. Invalid input returns `400`; missing or invalid property IDs return `404`.

## Run locally

Use a recent Node.js 22.x release or newer, npm and a dedicated MongoDB demo database.

1. Clone the repository and install dependencies:

   ```sh
   git clone https://github.com/aryansrvstv/findmyhome.git
   cd findmyhome
   npm ci
   ```

2. Copy [.env.example](.env.example) to `.env.local` unless you already have one. Set `MONGODB_URI` to your Atlas connection string. Configure network access and give the database user read/write access only to `find_my_home`. Never commit credentials.
3. Load the sample listings and start the app:

   ```sh
   npm run seed
   npm run dev
   ```

4. Open [localhost:3000](http://localhost:3000).

The [seed script](scripts/seed.mjs) includes 11 fictional listings. It matches by title and locality, inserts missing samples and fills empty sample image fields without replacing existing photos. Run it only against a demo database.

**Deployment:** Import the GitHub repository into Vercel, configure `MONGODB_URI` as a server-side environment variable and allow the deployment to reach Atlas. Deployment does not seed the database.

## Verification

Desktop browser checks on the deployed demo covered all 11 listing photos, search, combined filters, reset, empty results, property details and missing listings. The owner form rejected negative rent. A temporary listing was created, updated and checked after a refresh in both views. Deletion was cancelled once, then confirmed. Both views returned to the original 11 listings.

Mobile breakpoints are implemented, but the live layout has not been verified at phone width.

| Command | Purpose |
| --- | --- |
| `npm test` | Run property validation tests |
| `npm run typecheck` | Check TypeScript types |
| `npm run build` | Build for production |
| `npm run smoke` | Check API validation and CRUD against the running local server |

Run the smoke test in a second terminal against your own demo database. It creates and deletes a temporary listing.

## Scope and limitations

- The public demo has no authentication or ownership checks. It is not intended for real customer data, bookings or payments.
- Photos are illustrative Unsplash images, not photos of the listed addresses. Local SVG illustrations serve as fallbacks.
- Search loads the full collection, which is suitable for this small demo. The maximum-rent filter currently treats a negative budget as no matches rather than displaying a validation message.

## My contributions

- **Frontend and UI/UX:** I helped shape the browsing experience by keeping the Mocha colour palette and suggesting smoother transitions and subtle hover effects for property cards.
- **React components and state management:** My AI-assisted frontend development focused on understanding reusable React components, state management, and how search and filter interactions update the interface.
- **Property selection:** I proposed adding more photo-based listings so visitors could compare a wider range of PGs, hostels and flats. The demo grew from five listings to eleven.
- **Database setup and debugging:** I configured MongoDB Atlas, resolved a database authentication issue and worked around a PowerShell script restriction by running `npm.cmd run seed`.
- **Manual testing:** I checked that the initial five listings appeared in the local app and verified that the seed script completed successfully after the update.
- **Version control and deployment:** I set up the GitHub repository, committed and pushed the project, configured environment variables, and deployed the application on Vercel.

## AI assistance

I used Claude for development guidance. ChatGPT generated the initial implementation and helped with debugging, UI refinements, image fallbacks, validation tests and documentation. It also applied the animation and sample-listing updates through a GitHub pull request and ran the desktop browser checks described above.

# Vila Flux Mamaia Nord

Booking website and admin dashboard for a 13-unit property in Mamaia Nord, with local reservation management and iCal feed synchronization (Booking.com, Airbnb, Travelminit, etc.).

## Stack

- React + TypeScript + Vite frontend
- Express API server (`server.ts`)
- SQLite database (`better-sqlite3`)
- JWT-based admin authentication

## Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm

## Environment Variables

Copy `.env.example` to `.env` and set values before running:

- `ADMIN_PASSWORD` (required): admin login password for `/api/admin/login`
- `JWT_SECRET` (required): long, random secret used for admin JWT signing
- `GEMINI_API_KEY` (optional): used by frontend integrations that require Gemini

## Local Development

1. Install dependencies:
   - `npm install`
2. Create your local env file:
   - `copy .env.example .env` (Windows)
   - `cp .env.example .env` (macOS/Linux)
3. Start the app:
   - `npm run dev`
4. Open:
   - `http://localhost:3000`

## Build and Preview

- Build production assets: `npm run build`
- Preview built frontend: `npm run preview`
- Type-check: `npm run lint`
- Clean build output: `npm run clean`

## API Overview

- `POST /api/admin/login` - Admin login (returns JWT)
- `GET /api/rooms` - Room/unit list
- `GET /api/availability` - Availability by date range
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Admin-only booking list (local + external)
- `PATCH /api/bookings/:id` - Admin-only status update
- `DELETE /api/bookings/:id` - Admin-only delete booking
- `GET /api/sync/feeds` - Admin-only iCal feed list
- `POST /api/sync/feeds` - Admin-only add iCal feed
- `DELETE /api/sync/feeds/:id` - Admin-only remove iCal feed
- `POST /api/sync/trigger` - Admin-only manual feed sync

## Security Notes

- Do not use weak `ADMIN_PASSWORD` or `JWT_SECRET` values.
- Never commit real `.env` files or credentials.
- Rotate `JWT_SECRET` if credentials are exposed.
- Consider adding request rate limiting before public deployment.

## Deployment Notes

- In production, set `NODE_ENV=production` and run the built app behind a reverse proxy.
- Ensure persistent storage for `bookings.db` (volume mount/backups).
- Restrict access to the admin route and monitor failed login attempts.

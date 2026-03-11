# Mumbai Firm Delivery Console

A clean, modern Next.js 15 PWA for address lookup and live delivery agent tracking.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local env file:

```bash
cp .env.local.example .env.local
```

3. Run the app:

```bash
npm run dev
```

## Environment

- `NEXT_PUBLIC_API_URL` (default: `http://localhost:4000`)

## Routes

- `/` Landing page with quick navigation
- `/address-lookup` Address lookup with geolocation + typeahead
- `/live-tracking` Live agent tracking with Socket.IO updates

## Key Features

- PWA installable shell with offline-ready configuration
- Reverse geocoding and typeahead search UX
- Leaflet maps with safe client-only rendering
- Live tracking with real-time Socket.IO events
- Responsive, modern UI built with Tailwind CSS

## PWA Note

The service worker is enabled in production builds. Run `npm run build` and `npm run start` to validate installability.



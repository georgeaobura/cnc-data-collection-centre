# CNC Data Collection Centre

A starter implementation for a configurable, offline-aware data collection platform.

## Included in this starter

- Responsive administration dashboard with SDA emblem and CNC blue/navy/gold branding
- Refined motion, glass-like hero panel and responsive layouts
- Church visitors sample form
- Repeatable Church → Department → Activity sections
- Configurable minimum and maximum repeat counts in the sample schema
- Nested entry data model with parent-child relationships
- Local browser persistence for draft submissions
- CSV exports for submission summaries and nested records
- PWA manifest and service-worker application shell
- Initial Supabase relational schema

## Requirements

- Node.js 20 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

Create a production build:

```bash
npm run build
npm run preview
```

## Important implementation status

This is an initial runnable frontend MVP, not yet a production multi-user service.

The current demo stores submissions in the browser's localStorage. That is useful for demonstrating local-first data entry, but it is not encrypted durable storage, is not shared across devices, and does not synchronise to a server. The service worker caches the application shell; it does not by itself guarantee that every dynamic route, upload or API request works offline.

The form designer currently demonstrates top-level field addition and previews the nested section structure. A full drag-and-drop designer, editable nested-section configuration, authentication, role enforcement, file upload pipeline, XLSX generation and conflict-safe cloud sync are planned implementation milestones.

## Supabase setup

The project URL supplied for this build is already recorded in `.env.example`. Copy it to `.env.local` and add the project publishable (or legacy anon) key from Supabase Project Settings → API. Do not share or commit a service-role key.

1. Use the existing Supabase project (`https://nesrtskziuywgcnrbqfy.supabase.co`).
2. Review and apply `supabase/schema.sql`.
3. Configure Auth providers and email policies.
4. Create private storage buckets for attachments.
5. Add reviewed role-aware RLS policies before production use.
6. Connect the frontend through environment variables and a dedicated API layer.
7. Never put the service-role key in frontend code.

## Recommended next milestones

1. Supabase authentication, profiles, roles and organisation workspaces.
2. Persist form definitions and submissions in the database.
3. Full dynamic form builder with field properties and nested repeatable section editor.
4. IndexedDB offline queue, background sync, idempotency and conflict handling.
5. Secure attachment upload and download.
6. XLSX multi-sheet exports and CSV export options.
7. Analytics, audit trail, notifications and production deployment.

## Data model principle

Each submission has one stable submission ID. The response payload stores values and nested entry arrays. Each nested entry has a stable ID and child collections. The CSV export includes a hierarchical `entry_path` and the parent submission ID so rows can be joined and traced.


## Brand assets

The SDA emblem is stored at `public/sda-logo.png` and used in the application sidebar. The logo asset has an alpha channel for transparent placement.

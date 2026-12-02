# Soul Space Architecture

This document describes the current application structure, runtime boundaries, and data flow for the Soul Space landing page and dashboard.

## Overview

Soul Space is a Next.js 15 application that mixes:

- a public marketing site
- a public content/resource section
- a protected dashboard for authenticated users
- real-time chat and session features
- checkout flows for counseling and courses

The app uses the App Router, route groups, server components for data fetching, and client components for interactive forms and UI state.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui and Radix UI primitives
- TanStack React Query
- Axios
- Socket.IO client
- Firebase / Firebase Admin
- Agora RTC
- Zod + react-hook-form
- Framer Motion
- React Hot Toast / Sonner

## Top-Level Structure

```text
src/
  app/
    (public)/           Public marketing, content, and purchase flows
    (dashboard)/        Protected authenticated dashboard
    content/            Internal content pages
    login/              Client auth entry point
    register/
    forgot-password/
    reset-password/
    layout.tsx          Root providers and global metadata
  components/           Reusable UI and feature components
  lib/                  API clients, routes, utils, SEO helpers
  hooks/                Shared client hooks
  schemas/               Zod schemas
  types/                API and domain types
public/                 Static images, JSON animation files, icons
docs/                   Project documentation
```

## Routing Architecture

### Public routes

The `(public)` route group contains the marketing site and user-facing content:

- `/` landing page
- `/about`
- `/services`
- `/services/counselors`
- `/services/counselors/[counselorId]/checkout`
- `/experts`
- `/forBusiness`
- `/blogs`
- `/blogs/[id]`
- `/courses`
- `/courses/[slug]`
- `/testAndGames`
- `/testAndGames/[id]`
- `/testAndGames/[id]/results`
- `/privacy-policy`
- `/terms`
- `/payment/success`
- `/payment/failed`

These pages reuse `NavbarGeneral` and `FooterGeneral` through the public layout, with content fetched from the API or rendered from local components.

### Dashboard routes

The `(dashboard)` route group is protected by `ProtectedRoute` and uses `SidebarProvider` plus the dashboard navbar/sidebar shell.

Key routes include:

- `/dashboard`
- `/dashboard/profile`
- `/dashboard/courses`
- `/dashboard/sessions`
- `/dashboard/chats/[id]`
- `/dashboard/reports`
- `/dashboard/users/[id]`

### Content routes

`/content/*` appears to be an internal content management section for blogs, games, and quizzes. It is isolated behind a noindex layout so it does not compete in search results.

## Rendering Model

The app uses a mixed server/client model:

- Server components fetch data directly from the backend API with `api.get(...)`.
- Client components handle forms, search filters, local state, socket events, and UI interactivity.
- Dynamic pages typically fetch a server-side fallback and render safely even if the API is unavailable.
- Route groups keep the public and authenticated shells separated without duplicating layout code.

## Data Flow

### API layer

`src/lib/api.ts` wraps Axios with typed `get`, `post`, `patch`, `put`, and `delete` helpers.

`src/lib/route.ts` centralizes API endpoint paths under `apiRoutes`.

The app reads the base URL from:

- `NEXT_PUBLIC_API_BASE_URL`

### Domain data

Type definitions live in `src/types/index.ts` and cover:

- users and auth
- psychologists and counselling types
- blogs and courses
- appointments and payments
- test/game content
- landing-page CMS sections
- chat and messaging

### Validation

Forms use Zod schemas from `src/schemas/*` and `react-hook-form` in the relevant client pages.

## Core Providers

`src/app/layout.tsx` wires global providers:

- `ThemeProvider`
- `ReactQueryProvider`
- `AuthProvider`
- `SocketProvider`
- global toaster notifications

This means shared auth state, socket connections, and query caching are available across the app shell.

## Public Layout

`src/app/(public)/layout.tsx`:

- fetches footer contact data from the backend
- falls back to local defaults if the API is unavailable
- renders `NavbarGeneral`
- renders `FooterGeneral`

This keeps marketing pages consistent while still allowing page-specific content blocks to vary.

## Dashboard Layout

`src/app/(dashboard)/dashboard/layout.tsx`:

- checks the sidebar cookie state
- wraps children in `ProtectedRoute`
- renders the dashboard sidebar and navbar shell

This separates authenticated app UX from the public site.

## Feature Areas

### Home and marketing

The homepage is assembled from reusable sections such as:

- hero/banner
- two-apps positioning
- professional counseling
- mental health messaging
- wellbeing timeline
- expert showcase
- FAQ
- latest insight/blog teaser
- footer call-to-action

### Services and booking

The services flow is built around:

- service listings from `counsellingTypes`
- counselor search by speciality/date/time/approach
- appointment checkout and payment initialization
- EPS payment callback handling

### Content

The blog and course modules are content-heavy and fetch server-side details for:

- listing pages
- dynamic detail pages
- review and rating sections
- share sections and related content

### Test and games

This area exposes self-assessment content and interactive flows with results pages.

### Business

The business page presents workplace wellbeing messaging plus a contact form for corporate leads.

## SEO and Indexing

The app now has a shared SEO base in `src/lib/seo.ts` and route-level metadata on the public pages.

Highlights:

- global `metadataBase` and title template in the root layout
- canonical URLs for public content pages
- Open Graph and Twitter card defaults
- `robots` noindex for dashboard, auth, checkout, payment, and internal content areas
- dynamic metadata for blog and course detail pages

For production, set:

- `NEXT_PUBLIC_SITE_URL`

If that value is missing, the app falls back to the current deployed URL defined in `src/lib/seo.ts`.

## Environment Variables

Required runtime variables:

- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_SOCKET_BASE_URL`
- `NEXT_PUBLIC_AWS_REGION`
- `NEXT_PUBLIC_AWS_S3_BUCKET`
- `NEXT_PUBLIC_AGORA_APP_ID`
- `NEXT_PUBLIC_SITE_URL`

## Key Runtime Notes

- `src/lib/getImgePath.ts` resolves local asset paths to the S3 bucket when needed.
- `SocketProvider` and `use-socket` keep chat and call features connected.
- `ProtectedRoute` guards authenticated areas on the client.
- Public pages generally fetch with `force-dynamic` and `force-no-store` because the landing content is CMS-driven.

## Build And Run

```bash
npm install
npm run dev
npm run build
npm start
```

## Suggested Maintenance Areas

- keep `NEXT_PUBLIC_SITE_URL` aligned with the deployed frontend domain
- keep metadata updated when new public routes are added
- keep internal/admin routes under `noindex`
- document any new API sections in `src/lib/route.ts` and `src/types/index.ts`

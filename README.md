# ArtWander

Art museum discovery platform with precision filtering and group visit matching. iOS-first, built with Next.js.

## Overview

ArtWander solves three problems art enthusiasts face before visiting a museum:

1. **Discovery** — Finding museums that match specific interests (art style, price, audience type) across cities and countries
2. **Planning** — Filtering and saving museums before travel or weekend outings
3. **Social** — Finding like-minded people to visit museums together via the Squad feature

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL via Prisma |
| Caching | Next.js 16 Cache Components (`use cache`) |
| Auth | Cookie-based (NextAuth-compatible) |

## Project Structure

```
artwander/
├── prisma/
│   ├── schema.prisma          # Database schema (7 models)
│   └── seed.ts                # Initial data seeding
└── src/
    ├── types/
    │   ├── index.ts            # Frontend business types
    │   └── api.ts              # API request/response types
    ├── lib/
    │   ├── auth.ts             # Auth helpers
    │   ├── db/                 # Database layer (CRUD per entity)
    │   │   ├── client.ts       # Prisma singleton
    │   │   ├── museums.ts
    │   │   ├── exhibitions.ts
    │   │   ├── squads.ts
    │   │   └── reviews.ts
    │   ├── services/           # Business logic + caching
    │   │   ├── museum.service.ts
    │   │   └── squad.service.ts
    │   └── actions/            # Server Actions for mutations
    │       ├── museum.actions.ts
    │       ├── squad.actions.ts
    │       └── review.actions.ts
    ├── components/
    │   ├── ui/                 # Base components (Button, Input, Badge, FilterBar)
    │   ├── museum/             # MuseumCard, ExhibitionCard
    │   ├── squad/              # SquadCard, CreateSquadSheet
    │   └── layout/             # TabBar
    └── app/
        ├── page.tsx            # Discovery Feed
        ├── search/             # Search with real-time filtering
        ├── nearby/             # Map + list view
        ├── squad/              # Squad plaza
        ├── museum/[id]/        # Museum detail
        ├── profile/            # User profile
        └── api/                # REST API routes
```

## User Flow

### Core Flow: Discovery

```
App launch
  -> Onboarding: select interest tags + city
  -> Discovery Feed (personalized by tags)
  -> Filter by art type / price / open status
  -> Museum card -> Museum detail page
  -> View current exhibitions
  -> Save to wishlist
```

### Core Flow: Search

```
Search icon (top right of feed)
  -> Search page
  -> Type museum name / city / art type
  -> Real-time results
  -> Tap result -> Museum detail page
```

### Core Flow: Squad (Group Visit)

```
Option A — Start from museum detail:
  Museum detail page
    -> "Start Squad" button
    -> CreateSquadSheet (bottom sheet)
      Step 1: Museum (pre-filled)
      Step 2: Visit date
      Step 3: Visit time
      Step 4: Max members (2-10)
      Step 5: Description (optional)
    -> Publish squad
    -> Squad appears in Squad Plaza

Option B — Join existing squad:
  Squad Plaza tab
    -> Browse squads (filter by date / city)
    -> Tap squad card
    -> "Apply to Join" button
    -> Creator approves
    -> Squad chat becomes available
```

### Core Flow: Profile

```
Profile tab
  -> View visit history (check-ins)
  -> View saved museums
  -> View active squads
  -> Edit interest tags
```

## API Reference

### Museums

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/museums` | List museums with filters |
| GET | `/api/museums/:id` | Museum detail |
| GET | `/api/museums/:id/exhibitions` | Active exhibitions |
| GET | `/api/museums/:id/reviews` | Paginated reviews |
| POST | `/api/museums/:id/reviews` | Create review (auth required) |

Query parameters for `GET /api/museums`:

| Parameter | Type | Description |
|-----------|------|-------------|
| `city` | string | Filter by city name |
| `artType` | string[] | One or more art types (repeatable) |
| `maxPrice` | number | Max ticket price in cents |
| `minRating` | number | Minimum rating (1-5) |
| `isOpenToday` | boolean | Only show museums open today |
| `search` | string | Keyword search across name / city / address |
| `page` | number | Page number (default: 1) |
| `pageSize` | number | Items per page (default: 20) |

### Squads

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/squads` | List public squads |
| POST | `/api/squads` | Create squad (auth required) |
| GET | `/api/squads/:id` | Squad detail |
| POST | `/api/squads/:id/join` | Join squad (auth required) |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/:id` | User profile |
| PATCH | `/api/users/:id` | Update profile (auth required, own user only) |
| GET | `/api/users/:id/saved` | Saved museums (auth required, own user only) |

## Data Models

```
User
  id, name, avatar, bio, email
  interests: ArtType[]
  -> savedMuseums, visitLogs, reviews, createdSquads, squadMembers

Museum
  id, name, city, country, address, lat/lng
  coverImage, images[]
  artTypes: ArtType[], audience: AudienceType[]
  rating, reviewCount, price, openHours
  -> exhibitions, reviews, squads

Exhibition
  id, museumId, name, curator, artists[]
  coverImage, startDate, endDate
  artTypes: ArtType[]

Squad
  id, museumId, creatorId
  visitDate, maxMembers, description
  status: OPEN | FULL | COMPLETED | CANCELLED
  -> members: SquadMember[]

Review
  id, museumId, userId
  rating (1-5), content, images[], visitedAt
```

## Caching Strategy

Museum and exhibition data is cached at the service layer using Next.js 16 `use cache`.

| Data | Cache Profile | Invalidation |
|------|--------------|-------------|
| Museum list | `hours` | New review via `revalidateTag('museums')` |
| Museum detail | `hours` | New review via `revalidateTag('museum-{id}')` |
| Exhibition list | `days` | Manual or scheduled |
| Ending-soon exhibitions | `hours` | Automatic expiry |
| Squads | No cache | Dynamic per request |

Squads are not cached — membership state is per-user and changes frequently.

## Setup

### Prerequisites

- Node.js 20+
- PostgreSQL 15+

### Install

```bash
npm install
```

### Configure environment

```bash
cp .env.example .env
# Edit .env with your DATABASE_URL and other values
```

### Database

```bash
npx prisma migrate dev
npx prisma db seed
```

### Run

```bash
npm run dev
```

Open `http://localhost:3000`. The app renders in a 390px centered container to simulate iOS viewport.

## Design System

Design tokens are defined in [tailwind.config.ts](tailwind.config.ts) and [src/styles/globals.css](src/styles/globals.css).

| Token | Value | Usage |
|-------|-------|-------|
| `ink-black` | `#0D0D0D` | Primary text, CTA background |
| `parchment` | `#F5F0E8` | App background |
| `clay` | `#B8886A` | Squad feature accent |
| `dusk` | `#7A85A0` | Contemporary art tags |
| `gold-muted` | `#C4A96B` | Ratings |

Typography uses two typefaces: SF Pro (UI elements) and Playfair Display (museum/exhibition titles) to distinguish functional text from content.

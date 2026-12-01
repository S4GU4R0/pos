# Life Map — handoff notes

## What this is
A literal, **read-only** map of a person's life, framed as quests: each item on
the map is a **mission** (an objective on a quest) or **loot** (a reward for /
from a quest). Every mission happens somewhere (lat/lng) and sometime
(scheduledAt). The map is the whole UI.

Stack: Next.js 16 (App Router) + TypeScript + Tailwind 4 + shadcn/ui (New York).
Map rendering is Leaflet. State is Zustand + TanStack Query. Data is
Prisma/SQLite (a stand-in for an external source).

## The rules it implements (from the user)
1. It's a literal map (at least at one zoom level). → Esri Gray Canvas tiles +
   Leaflet, real geography.
2. It incorporates time/missions — everything happens somewhere. → each mission
   has lat/lng + scheduledAt; a time bar drives a focus window.
3. Zooming in/out exposes and hides detail in ALL contexts, not just terrain. →
   zoom shrinks the time window (Years → Months → Weeks → Hours → Minutes) AND
   changes tile detail. Time granularity is coupled to zoom — see `TIERS` in
   `src/lib/types.ts`.

## IMPORTANT scope notes (the user is strict about this)
- **Read-only.** No create/update/delete. There are NO write API routes. Don't
  add mission CRUD, an "add" button, or editable fields unless explicitly asked.
- **No invented categories.** Domains and projects were built and then removed
  at the user's request. The only structure is what the user asked for:
  missions, with a free-text `quest` field and a `kind` (mission|loot). Do NOT
  reintroduce a domain/project/category legend or sidebar.
- The user dislikes scope creep — only build what's explicitly requested.

## Current state
- **Model:** `Mission` (`prisma/schema.prisma`) — title, quest?, kind
  (mission|loot), notes?, lat, lng, scheduledAt, durationMin, status
  (todo|done|missed).
- **Seed:** `prisma/seed.ts` — 34 missions across San Francisco, ~6-month
  window, several quests, 3 loot items.
- **API:** `GET /api/map` → `{ missions: MissionDTO[] }`. This is the ONLY data
  route and the single place to swap in an external source.
- **Map:** `src/components/life-map/LifeMap.tsx` — Leaflet; mission pins (round)
  + loot pins (diamond), colored by status; hover tooltip (title→quest→time);
  click → detail panel. Zoom-coupled focus highlight (in-window missions full
  opacity, others dimmed; "hide outside window" toggle lives in the time bar).
- **Time bar:** `src/components/life-map/TimeBar.tsx` — sticky footer; scrub
  focus time; play/pause sweeps the window; zoom-aware granularity label.
- **Detail panel:** `src/components/life-map/DetailPanel.tsx` — read-only
  Mission/Loot card (quest, when, duration, where, status, notes).
- **Tiles:** Esri `World_(Light|Dark)_Gray_Base` + `_Reference`, key-free,
  `maxNativeZoom: 16`, `maxZoom: 19`. Chosen because they're a quiet, minimal
  backdrop (user asked for "less visually distracting"). Do NOT switch back to
  CARTO (now requires an API key) or OSM (too busy) without reason.

## Next step: external data via n8n webhook
The user is building an n8n workflow that will serve the mission data.
Endpoint:
`https://n8n.saguaroprole.com/webhook/7ecc9c9d-ade8-4311-b6ef-a257177392ad`

As of writing it returns **404** ("workflow not registered") — the workflow
isn't activated yet. When it's live, point `GET /api/map` at it (fetch + map to
`MapData`). The contract the webhook should produce:

```json
{
  "missions": [
    {
      "title": "Long run 10 mi",
      "quest": "Run the Half",
      "kind": "mission",
      "lat": 37.7694,
      "lng": -122.4862,
      "scheduledAt": "2026-12-02T07:00:00.000Z",
      "durationMin": 100,
      "status": "todo",
      "notes": "optional"
    }
  ]
}
```
- `kind`: `"mission"` | `"loot"`. `quest`, `durationMin`, `notes` optional.
- `status`: `todo` | `done` | `missed`. `scheduledAt`: ISO string or epoch ms.
- `id` optional (generate one if absent).
- Consider keeping the Prisma/SQLite seed as a fallback if the webhook is down.

## Run locally
```
bun install
cp .env.example .env        # set DATABASE_URL
bun run db:push             # create sqlite schema
bun run prisma/seed.ts      # seed demo missions
bun run dev                 # http://localhost:3000
```
Lint: `bun run lint`.

## Sandbox caveat
Built in a sandbox that reaps background processes after each tool call, so
`bun run dev` may not stay alive across sessions. If the preview is blank,
refresh the preview panel to restart dev. After any Prisma schema change,
restart dev (the running server caches the old Prisma client): run
`bun run db:push && bun run db:generate`, then restart `bun run dev`.

## Key files
- `src/lib/types.ts` — `MissionDTO`, `MapData`, `TIERS` (zoom→time-granularity),
  `STATUS_COLORS`.
- `src/lib/store.ts` — Zustand (`selectedMissionId`, `mapZoom`, `focusTime`,
  `focusFilter`, `playing`).
- `src/components/life-map/LifeMap.tsx` — the map.
- `src/components/life-map/TimeBar.tsx` — sticky footer time control.
- `src/app/api/map/route.ts` — the data route (swap point for the webhook).
- `prisma/schema.prisma`, `prisma/seed.ts` — model + demo data.
- `src/app/globals.css` — theme + life-map pin/tooltip CSS.

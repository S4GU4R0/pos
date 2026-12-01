# Life Map

A read-only, literal map of life as quests — missions and loot, each somewhere
and sometime. Zoom changes detail across geography **and** time (Years →
Minutes), not just terrain.

See **[HANDOFF.md](./HANDOFF.md)** for full context, architecture, decisions,
and the next-agent to-do (n8n webhook integration).

## Quick start

```bash
bun install
cp .env.example .env
bun run db:push
bun run prisma/seed.ts
bun run dev
```

Lint: `bun run lint`.

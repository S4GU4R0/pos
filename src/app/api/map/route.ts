import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { MapData, MissionDTO } from "@/lib/types";

// Returns the read-only payload the map needs: missions.
// (This is the single place to swap in an external data source later —
// e.g. the n8n webhook — the frontend contract is MapData.missions.)
export async function GET() {
  const missions = await db.mission.findMany({ orderBy: { scheduledAt: "asc" } });

  const out: MapData = {
    missions: missions.map<MissionDTO>((m) => ({
      id: m.id,
      title: m.title,
      quest: m.quest,
      kind: m.kind as MissionDTO["kind"],
      notes: m.notes,
      lat: m.lat,
      lng: m.lng,
      scheduledAt: m.scheduledAt.toISOString(),
      durationMin: m.durationMin,
      status: m.status as MissionDTO["status"],
    })),
  };

  return NextResponse.json(out);
}

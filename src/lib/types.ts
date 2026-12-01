// Shared domain types for the Life Map.

export type MissionStatus = "todo" | "done" | "missed";
export type MissionKind = "mission" | "loot";

export interface MissionDTO {
  id: string;
  title: string;
  quest: string | null;
  kind: MissionKind;
  notes: string | null;
  lat: number;
  lng: number;
  scheduledAt: string; // ISO
  durationMin: number;
  status: MissionStatus;
}

// Aggregate payload for the map.
export interface MapData {
  missions: MissionDTO[];
}

// Status -> accent color. Status is a mission attribute (not an invented
// category), so coloring pins by it is read-only, faithful detail.
export const STATUS_COLORS: Record<MissionStatus, string> = {
  todo: "#d4a13a",
  done: "#6b9b6b",
  missed: "#c2557a",
};

// Semantic zoom tiers. Zoom drives detail across ALL contexts, not just terrain:
//  - the map tiles (terrain) get more detailed,
//  - the focus time window shrinks (time granularity: years -> minutes),
//  - the pins gain detail (tooltips become useful closer in).
export type ZoomTier = "years" | "months" | "weeks" | "hours" | "minutes";

export interface TierConfig {
  tier: ZoomTier;
  label: string;
  blurb: string;
  minZoom: number;
  maxZoom: number;
  timeToleranceMs: number; // half-window around the focus time
  timeFormat: "year" | "month" | "day" | "hour" | "minute";
}

// Tuned for city-scale data (San Francisco).
export const TIERS: TierConfig[] = [
  {
    tier: "years",
    label: "Years",
    blurb: "Your missions across the years — the long view.",
    minZoom: 0,
    maxZoom: 4,
    timeToleranceMs: 1000 * 60 * 60 * 24 * 365 * 3, // ±3 years
    timeFormat: "year",
  },
  {
    tier: "months",
    label: "Months",
    blurb: "Missions across the months of this season.",
    minZoom: 5,
    maxZoom: 8,
    timeToleranceMs: 1000 * 60 * 60 * 24 * 90, // ±3 months
    timeFormat: "month",
  },
  {
    tier: "weeks",
    label: "Weeks",
    blurb: "Missions in the weeks around now.",
    minZoom: 9,
    maxZoom: 12,
    timeToleranceMs: 1000 * 60 * 60 * 24 * 14, // ±2 weeks
    timeFormat: "day",
  },
  {
    tier: "hours",
    label: "Hours",
    blurb: "Today's missions, hour by hour.",
    minZoom: 13,
    maxZoom: 15,
    timeToleranceMs: 1000 * 60 * 60 * 12, // ±12 hours
    timeFormat: "hour",
  },
  {
    tier: "minutes",
    label: "Minutes",
    blurb: "Street-level: exactly where and when, to the minute.",
    minZoom: 16,
    maxZoom: 20,
    timeToleranceMs: 1000 * 60 * 60, // ±1 hour
    timeFormat: "minute",
  },
];

export const DEFAULT_CENTER: [number, number] = [37.772, -122.43];
export const DEFAULT_ZOOM = 14;

export function tierForZoom(zoom: number): TierConfig {
  for (const t of TIERS) {
    if (zoom >= t.minZoom && zoom <= t.maxZoom) return t;
  }
  return TIERS[TIERS.length - 1];
}

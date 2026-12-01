import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

// Anchor: "now" at seed time. Spread missions across a ~6 month window.
const NOW = new Date();
const day = 24 * 60 * 60 * 1000;
const at = (daysFromNow: number, hour: number, minute = 0) => {
  const d = new Date(NOW.getTime() + daysFromNow * day);
  d.setHours(hour, minute, 0, 0);
  return d;
};

type Kind = "mission" | "loot";
type Seed = {
  title: string;
  quest: string;
  kind?: Kind;
  notes?: string;
  lat: number;
  lng: number;
  days: number;
  hour: number;
  minute?: number;
  durationMin?: number;
  status?: "todo" | "done" | "missed";
};

const MISSIONS: Seed[] = [
  // --- quest: Ship the Life Map ---
  { title: "Draft the zoom-tier concept", quest: "Ship the Life Map", notes: "Couple time granularity to zoom.", lat: 37.782, lng: -122.393, days: -40, hour: 9, minute: 30, durationMin: 90, status: "done" },
  { title: "Wire the data layer", quest: "Ship the Life Map", lat: 37.782, lng: -122.393, days: -30, hour: 10, status: "done" },
  { title: "Build the map layers", quest: "Ship the Life Map", notes: "Zoom exposes & hides detail.", lat: 37.782, lng: -122.393, days: -10, hour: 14, durationMin: 180, status: "todo" },
  { title: "Polish the time bar", quest: "Ship the Life Map", lat: 37.782, lng: -122.393, days: 4, hour: 11, durationMin: 120, status: "todo" },
  { title: "Ship v0.1", quest: "Ship the Life Map", lat: 37.782, lng: -122.393, days: 22, hour: 16, durationMin: 30, status: "todo" },
  { title: "First real user", quest: "Ship the Life Map", kind: "loot", notes: "Someone who isn't you, actually using it.", lat: 37.782, lng: -122.393, days: 25, hour: 18, status: "todo" },

  // --- quest: Build the network ---
  { title: "Coffee with a collaborator", quest: "Build the Network", lat: 37.794, lng: -122.399, days: -14, hour: 8, status: "done" },
  { title: "Evening meetup downtown", quest: "Build the Network", lat: 37.794, lng: -122.399, days: -3, hour: 18, minute: 30, durationMin: 120, status: "done" },
  { title: "Send three intro emails", quest: "Build the Network", lat: 37.794, lng: -122.399, days: 2, hour: 9, durationMin: 45, status: "todo" },

  // --- quest: Run the half ---
  { title: "Easy 4 mi", quest: "Run the Half", lat: 37.7694, lng: -122.4862, days: -7, hour: 6, minute: 30, durationMin: 40, status: "done" },
  { title: "Tempo 6 mi", quest: "Run the Half", lat: 37.7694, lng: -122.4862, days: -2, hour: 6, minute: 15, durationMin: 55, status: "done" },
  { title: "Long run 10 mi", quest: "Run the Half", notes: "Loop the park twice.", lat: 37.7694, lng: -122.4862, days: 1, hour: 7, durationMin: 100, status: "todo" },
  { title: "Race day", quest: "Run the Half", lat: 37.7694, lng: -122.4862, days: 58, hour: 8, durationMin: 130, status: "todo" },
  { title: "Finisher medal", quest: "Run the Half", kind: "loot", lat: 37.7694, lng: -122.4862, days: 58, hour: 9, durationMin: 5, status: "todo" },

  // --- quest: Stay healthy ---
  { title: "Dental cleaning", quest: "Stay Healthy", lat: 37.7599, lng: -122.4148, days: -60, hour: 9, durationMin: 45, status: "done" },
  { title: "Eye exam", quest: "Stay Healthy", lat: 37.7599, lng: -122.4148, days: 5, hour: 10, minute: 30, durationMin: 30, status: "todo" },

  // --- quest: Keep the folks close ---
  { title: "Dinner with parents", quest: "Keep the Folks Close", lat: 37.7806, lng: -122.4644, days: -4, hour: 18, durationMin: 150, status: "done" },
  { title: "Dinner with parents", quest: "Keep the Folks Close", lat: 37.7806, lng: -122.4644, days: 3, hour: 18, durationMin: 150, status: "todo" },
  { title: "Date night", quest: "Keep the Folks Close", lat: 37.8028, lng: -122.4098, days: -3, hour: 19, minute: 30, durationMin: 120, status: "done" },
  { title: "Movie + a walk", quest: "Keep the Folks Close", lat: 37.8028, lng: -122.4098, days: 6, hour: 19, durationMin: 180, status: "todo" },

  // --- quest: Read 24 books ---
  { title: "Finish 'Range'", quest: "Read 24 Books", lat: 37.7794, lng: -122.407, days: -1, hour: 21, status: "done" },
  { title: "Pick the next book", quest: "Read 24 Books", lat: 37.7794, lng: -122.407, days: 2, hour: 21, durationMin: 20, status: "todo" },

  // --- quest: Learn Spanish ---
  { title: "Spanish class", quest: "Learn Spanish", notes: "Past tense.", lat: 37.7589, lng: -122.4166, days: -6, hour: 18, minute: 30, durationMin: 90, status: "done" },
  { title: "Spanish class", quest: "Learn Spanish", notes: "Subjunctive.", lat: 37.7589, lng: -122.4166, days: 1, hour: 18, minute: 30, durationMin: 90, status: "todo" },

  // --- quest: Shoot the fog ---
  { title: "Dawn shoot at Twin Peaks", quest: "Shoot the Fog", notes: "Bring the 35mm.", lat: 37.7544, lng: -122.4477, days: -5, hour: 5, minute: 45, durationMin: 120, status: "done" },
  { title: "Edit + cull the roll", quest: "Shoot the Fog", lat: 37.7544, lng: -122.4477, days: 0, hour: 20, durationMin: 90, status: "todo" },
  { title: "Three prints for the wall", quest: "Shoot the Fog", kind: "loot", lat: 37.7544, lng: -122.4477, days: 14, hour: 16, durationMin: 60, status: "todo" },

  // --- quest: Sort the money ---
  { title: "Auto-transfer savings", quest: "Sort the Money", lat: 37.77, lng: -122.43, days: -1, hour: 9, durationMin: 5, status: "done" },
  { title: "Review the budget", quest: "Sort the Money", lat: 37.77, lng: -122.43, days: 7, hour: 20, durationMin: 45, status: "todo" },

  // --- quest: Fix the place ---
  { title: "Pick up mulch", quest: "Fix the Place", lat: 37.7649, lng: -122.435, days: -2, hour: 10, status: "done" },
  { title: "Plant the natives", quest: "Fix the Place", lat: 37.7649, lng: -122.435, days: 4, hour: 9, durationMin: 180, status: "todo" },
  { title: "Call the plumber", quest: "Fix the Place", notes: "Leak under the sink — missed it.", lat: 37.7649, lng: -122.435, days: -9, hour: 12, durationMin: 15, status: "missed" },

  // --- quest: Give back ---
  { title: "Sort produce shift", quest: "Give Back", lat: 37.7311, lng: -122.3893, days: -6, hour: 8, minute: 30, durationMin: 180, status: "done" },
  { title: "Pack boxes shift", quest: "Give Back", lat: 37.7311, lng: -122.3893, days: 1, hour: 8, minute: 30, durationMin: 180, status: "todo" },
];

async function main() {
  await db.mission.deleteMany();
  for (const m of MISSIONS) {
    await db.mission.create({
      data: {
        title: m.title,
        quest: m.quest,
        kind: m.kind ?? "mission",
        notes: m.notes ?? null,
        lat: m.lat,
        lng: m.lng,
        scheduledAt: at(m.days, m.hour, m.minute),
        durationMin: m.durationMin ?? 60,
        status: m.status ?? "todo",
      },
    });
  }
  console.log(`Seeded: ${MISSIONS.length} missions`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

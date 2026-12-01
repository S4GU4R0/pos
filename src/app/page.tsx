"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import type { MapData } from "@/lib/types";
import { TopBar } from "@/components/life-map/TopBar";
import { DetailPanel } from "@/components/life-map/DetailPanel";
import { TimeBar } from "@/components/life-map/TimeBar";

const LifeMap = dynamic(() => import("@/components/life-map/LifeMap"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 animate-pulse bg-muted/40" />,
});

function MapApp() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["map"],
    queryFn: async () => {
      const r = await fetch("/api/map");
      if (!r.ok) throw new Error("Failed to load map data");
      return (await r.json()) as MapData;
    },
    staleTime: 2000,
  });

  return (
    <div className="flex h-screen flex-col">
      <main className="relative flex-1 overflow-hidden">
        {data && <LifeMap key="map" data={data} />}

        {isLoading && (
          <div className="absolute inset-0 grid place-items-center bg-background/60">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-muted border-t-foreground" />
              <span className="text-xs">Loading your life…</span>
            </div>
          </div>
        )}

        {isError && (
          <div className="absolute inset-0 grid place-items-center bg-background/80 p-6 text-center">
            <div className="max-w-sm space-y-2">
              <p className="text-sm font-medium">Couldn’t load the map.</p>
              <p className="text-xs text-muted-foreground">Something went wrong fetching your data.</p>
              <button
                onClick={() => refetch()}
                className="mt-2 rounded-lg bg-primary px-3 py-1.5 text-xs text-primary-foreground"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        <TopBar />
        {data && <DetailPanel data={data} />}
      </main>

      <TimeBar />
    </div>
  );
}

export default function Home() {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1 } },
      })
  );
  return (
    <QueryClientProvider client={client}>
      <MapApp />
    </QueryClientProvider>
  );
}

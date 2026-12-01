"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Clock, Map as MapIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLifeMap } from "@/lib/store";

export function TopBar() {
  const { setTheme } = useTheme();
  const setFocusTime = useLifeMap((s) => s.setFocusTime);

  function toggleTheme() {
    const isDark =
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-[1000] p-3">
      <div className="lm-glass pointer-events-auto flex w-full max-w-6xl items-center gap-3 rounded-2xl px-3 py-2 sm:px-4">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <MapIcon className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">Life Map</div>
            <div className="text-[10px] text-muted-foreground">everything happens somewhere</div>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => setFocusTime(Date.now())}
          >
            <Clock className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Now</span>
          </Button>

          <Button variant="outline" size="icon" aria-label="Toggle theme" onClick={toggleTheme}>
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="block h-4 w-4 dark:hidden" />
          </Button>
        </div>
      </div>
    </header>
  );
}

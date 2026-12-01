import { create } from "zustand";

interface LifeMapState {
  // selection / detail panel
  selectedMissionId: string | null;
  selectMission: (id: string | null) => void;

  // current map zoom (kept here so the time bar + top bar can react to it)
  mapZoom: number;
  setMapZoom: (z: number) => void;

  // data time range (for the time bar bounds)
  dataRange: { min: number; max: number } | null;
  setDataRange: (r: { min: number; max: number } | null) => void;

  // time focus (epoch ms) + playback
  focusTime: number;
  setFocusTime: (t: number) => void;
  playing: boolean;
  setPlaying: (p: boolean) => void;

  // dim missions outside the current focus window
  focusFilter: boolean;
  setFocusFilter: (v: boolean) => void;
}

export const useLifeMap = create<LifeMapState>((set) => ({
  selectedMissionId: null,
  selectMission: (id) => set({ selectedMissionId: id }),

  mapZoom: 14,
  setMapZoom: (z) => set({ mapZoom: z }),

  dataRange: null,
  setDataRange: (r) => set({ dataRange: r }),

  focusTime: Date.now(),
  setFocusTime: (t) => set({ focusTime: t }),
  playing: false,
  setPlaying: (p) => set({ playing: p }),

  focusFilter: false,
  setFocusFilter: (v) => set({ focusFilter: v }),
}));

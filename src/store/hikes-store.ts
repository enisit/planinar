import * as api from "@/data/api";
import type { Hike } from "@/types";
import { create } from "zustand";

type Status = "idle" | "loading" | "error" | "ready";
type HikeData = Omit<Hike, "id" | "photoUrl">;

type HikesState = {
  hikes: Hike[];
  status: Status;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addHike: (hike: HikeData) => Promise<Hike>;
  deleteHike: (id: string) => void;
  updateHike: (id: string, data: HikeData) => Promise<Hike>;
};

export const useHikesStore = create<HikesState>()((set, get) => ({
  hikes: [],
  status: "idle",

  load: async () => {
    if (get().status === "loading") return; // already on its way
    set({ status: "loading" });
    try {
      const hikes = await api.fetchHikes();
      set({ hikes, status: "ready" });
    } catch {
      set({ status: "error" });
    }
  },

  // Like load, but keeps the list on screen and lets the caller handle errors
  refresh: async () => {
    const hikes = await api.fetchHikes();
    set({ hikes, status: "ready" });
  },
  addHike: async (data: HikeData) => {
    const hike = await api.saveHike(data);
    set((state) => ({ hikes: [hike, ...state.hikes] }));
    return hike;
  },

  deleteHike: (id) => {
    api.deleteHike(id);
    set((state) => ({ hikes: state.hikes.filter((h) => h.id !== id) }));
  },

  updateHike: async (id, data) => {
    const updated = await api.updateHike(id, data);
    set((state) => ({
      hikes: state.hikes.map((h) => (h.id === id ? updated : h)),
    }));
    return updated;
  },
}));

export function useHike(id: string) {
  return useHikesStore((state) => state.hikes.find((h) => h.id === id));
}

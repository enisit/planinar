import { sampleHikes } from "@/data/sample-hikes";
import type { Hike } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type HikeData = Omit<Hike, "id" | "photoUrl">;

type HikesState = {
  hikes: Hike[];
  hydrated: boolean;

  addHike: (hike: HikeData) => Hike;
  deleteHike: (id: string) => void;
  updateHike: (id: string, data: HikeData) => void;
};

export const useHikesStore = create<HikesState>()(
  persist(
    (set) => ({
      hikes: sampleHikes,
      hydrated: false,
      addHike: (data: HikeData) => {
        const hike: Hike = {
          ...data,
          id: String(Date.now()),
          photoUrl: `https://picsum.photos/seed/${encodeURIComponent(data.name)}/600/400`,
        };
        set((state) => ({ hikes: [hike, ...state.hikes] }));
        return hike;
      },

      deleteHike: (id) => {
        set((state) => ({ hikes: state.hikes.filter((h) => h.id !== id) }));
      },

      updateHike: (id, data) => {
        set((state) => ({
          hikes: state.hikes.map((h) => (h.id === id ? { ...h, ...data } : h)),
        }));
      },
    }),
    {
      name: "planinar-hikes",
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      partialize: (state) => ({ hikes: state.hikes }),
      onRehydrateStorage: () => () => {
        useHikesStore.setState({ hydrated: true });
      },
    },
  ),
);

export function useHike(id: string) {
  return useHikesStore((state) => state.hikes.find((h) => h.id === id));
}

import { useHikesStore } from "@/store/hikes-store";

export function useHike(id: string) {
  return useHikesStore((state) => state.hikes.find((h) => h.id === id));
}

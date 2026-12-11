import type { Hike } from "@/types";
import { hikes } from "./hikes";

// A hike without the fields the server fills in
export type HikeData = Omit<Hike, "id" | "photoUrl">;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Fake server: waits 800 ms, then returns the sample hikes (or fails on request).
// Returns a new array, so React sees a change after a save.
export async function fetchHikes(
  options: { fail?: boolean } = {},
): Promise<Hike[]> {
  await wait(800);
  if (options.fail) throw new Error("Could not load hikes");
  return [...hikes];
}

export function getHike(id: string): Hike | undefined {
  return hikes.find((hike) => hike.id === id);
}

// Adds a hike to the in-memory list; it is lost when the app reloads
export async function saveHike(data: HikeData): Promise<Hike> {
  await wait(600);
  const id = String(Date.now());
  const hike: Hike = {
    ...data,
    id,
    photoUrl: `https://picsum.photos/seed/hike-${id}/600/400`,
  };
  hikes.unshift(hike);
  return hike;
}

export function deleteHike(id: string): void {
  const index = hikes.findIndex((hike) => hike.id === id);
  if (index !== -1) hikes.splice(index, 1);
}

// Replaces the data of an existing hike; keeps its id and photo
export async function updateHike(id: string, data: HikeData): Promise<Hike> {
  await wait(600);
  const index = hikes.findIndex((hike) => hike.id === id);
  if (index === -1) throw new Error(`No hike with id ${id}`);
  const hike: Hike = { ...hikes[index], ...data, id };
  hikes[index] = hike;
  return hike;
}

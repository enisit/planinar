// Approximate coordinates of mountains in Bosnia and Herzegovina, used for the weather forecast.
// A hike on a mountain that is not in this list simply shows no forecast.
export const MOUNTAINS: Record<
  string,
  { latitude: number; longitude: number }
> = {
  bjelašnica: { latitude: 43.71, longitude: 18.26 },
  igman: { latitude: 43.76, longitude: 18.25 },
  jahorina: { latitude: 43.73, longitude: 18.57 },
  trebević: { latitude: 43.84, longitude: 18.44 },
  treskavica: { latitude: 43.59, longitude: 18.37 },
  visočica: { latitude: 43.55, longitude: 18.2 },
  prenj: { latitude: 43.55, longitude: 17.92 },
  čvrsnica: { latitude: 43.58, longitude: 17.55 },
  vranica: { latitude: 43.95, longitude: 17.74 },
  vlašić: { latitude: 44.3, longitude: 17.63 },
  maglić: { latitude: 43.28, longitude: 18.73 },
};

export function findMountain(name: string) {
  return MOUNTAINS[name.trim().toLowerCase()];
}

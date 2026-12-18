import { findMountain } from "@/constants/mountains";
import { fetchWeather } from "@/data/weather";
import { useQuery } from "@tanstack/react-query";

export function useWeather(mountain: string) {
  const coords = findMountain(mountain);

  return useQuery({
    queryKey: ["weather", mountain.trim().toLowerCase()],
    queryFn: () => fetchWeather(coords!.latitude, coords!.longitude),
    enabled: coords !== undefined,
  });
}

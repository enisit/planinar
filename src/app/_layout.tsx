/*
 * Navigator tree
 *
 * Root Stack (src/app/_layout.tsx)
 * ├── (tabs)            NativeTabs, header hidden here
 * │   ├── (hikes)       Stack
 * │   │   ├── index         /           My hikes (list)
 * │   │   └── hike/[id]     /hike/:id   Hike details
 * │   └── stats         Stack
 * │       └── index         /stats      Stats
 * ├── about             /about      About (covers the tabs)
 * ├── new-hike          /new-hike   New hike (modal over the tabs)
 * ├── edit-hike/[id]    /edit-hike/:id  Edit hike (modal)
 * └── +not-found        unmatched addresses
 */
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useHikesStore } from "@/store/hikes-store";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const load = useHikesStore((state) => state.load);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: "About" }} />
        <Stack.Screen
          name="new-hike"
          options={{ title: "New hike", presentation: "modal" }}
        />
        <Stack.Screen
          name="edit-hike/[id]"
          options={{ title: "Edit hike", presentation: "modal" }}
        />
      </Stack>
    </>
  );
}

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
 * └── +not-found        unmatched addresses
 */
import { useHeaderOptions } from "@/hooks/use-header-options";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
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
      </Stack>
    </>
  );
}

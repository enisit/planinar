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
import {
  QueryClient,
  QueryClientProvider,
  focusManager,
} from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { AppState, Platform } from "react-native";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();

  const [queryClient] = useState(() => new QueryClient());

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (status) => {
      if (Platform.OS !== "web") focusManager.setFocused(status === "active");
    });
    return () => subscription.remove();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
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
    </QueryClientProvider>
  );
}

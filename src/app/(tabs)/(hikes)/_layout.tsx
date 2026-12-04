import { Spacing } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";
import { Link, Stack } from "expo-router";
import { View } from "react-native";

export const unstable_settings = {
  initialRouteName: "index",
};

export default function HikesLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();
  const link = { color: theme.primary, fontSize: 16 };
  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: "My hikes",
          headerRight: () => (
            <View style={{ flexDirection: "row", gap: Spacing.md }}>
              <Link href="/about" style={link}>
                About
              </Link>
              <Link href="/new-hike" style={[link, { fontWeight: "600" }]}>
                Add
              </Link>
            </View>
          ),
        }}
      />
      <Stack.Screen name="hike/[id]" options={{ title: "" }} />
    </Stack>
  );
}

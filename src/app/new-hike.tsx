import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NewHikeModal() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const close = () =>
    router.canGoBack() ? router.back() : router.replace("/");

  return (
    <View style={[styles.box, { paddingBottom: Spacing.lg + insets.bottom }]}>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close} hitSlop={8} accessibilityRole="button">
              <Text style={{ color: theme.primary, fontSize: 16 }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />

      <Text style={[styles.title, { color: theme.text }]}>Log a new hike</Text>
      <Text style={[styles.text, { color: theme.muted }]}>
        The form for name, mountain, date and distance comes in Week 9. For now
        this screen shows how a modal opens over the tabs and closes again.
      </Text>

      <Pressable
        accessibilityRole="button"
        onPress={close}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.primary },
          pressed && { opacity: 0.7 },
        ]}
      >
        <Text style={[styles.buttonLabel, { color: theme.onPrimary }]}>
          Done
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, padding: Spacing.lg, gap: Spacing.md },
  title: { fontSize: FontSize.title, fontWeight: "700" },
  text: { fontSize: FontSize.body, lineHeight: 24 },
  button: {
    marginTop: "auto", // pushes the button to the bottom of the modal
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: Radius.pill,
  },
  buttonLabel: { fontSize: FontSize.body, fontWeight: "600" },
});

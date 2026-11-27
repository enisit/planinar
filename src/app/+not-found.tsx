import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function NotFound() {
  const theme = useTheme();
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Not found" }} />
      <Text style={[styles.title, { color: theme.text }]}>
        This page does not exist
      </Text>
      <Text style={[styles.message, { color: theme.muted }]}>
        The address may be wrong or the page was moved.
      </Text>
      <Link href="/" replace style={[styles.link, { color: theme.primary }]}>
        Go to my hikes
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.sm,
    padding: Spacing.lg,
  },
  title: { fontSize: FontSize.title, fontWeight: "700", textAlign: "center" },
  message: { fontSize: FontSize.body, textAlign: "center" },
  link: { fontSize: FontSize.body, fontWeight: "600", marginTop: Spacing.sm },
});

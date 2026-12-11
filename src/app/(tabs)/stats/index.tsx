import { useTheme } from "@/hooks/use-theme";
import { Link } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import EmptyState from "@/components/EmptyState";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useHikesStore } from "@/store/hikes-store";
export default function StatsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const hikes = useHikesStore((state) => state.hikes);
  const status = useHikesStore((state) => state.status);

  if (status !== "ready") {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (hikes.length === 0) {
    return (
      <EmptyState
        title="No hikes yet"
        message="Add your first hike to get started"
      />
    );
  }

  const totalKm = hikes.reduce((sum, h) => sum + h.distanceKm, 0);
  const longest = hikes.reduce((a, b) => (b.distanceKm > a.distanceKm ? b : a));
  const mountains = new Set(hikes.map((h) => h.mountain)).size;

  const tiles = [
    { label: "Hikes", value: String(hikes.length) },
    { label: "Kilometres", value: totalKm.toFixed(1) },
    { label: "Mountains", value: String(mountains) },
  ];

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={styles.tiles}>
        {tiles.map((tile) => (
          <View
            key={tile.label}
            style={[
              styles.tile,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.value, { color: theme.text }]}>
              {tile.value}
            </Text>
            <Text style={[styles.label, { color: theme.muted }]}>
              {tile.label}
            </Text>
          </View>
        ))}
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.label, { color: theme.muted }]}>Longest hike</Text>
        <Text style={[styles.title, { color: theme.text }]}>
          {longest.name}
        </Text>
        <Text style={{ color: theme.muted }}>
          {longest.mountain} · {longest.distanceKm} km
        </Text>
        <Link
          href={`/hike/${longest.id}`}
          style={[styles.link, { color: theme.primary }]}
        >
          Open hike
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  content: { padding: Spacing.md, gap: Spacing.md },
  tiles: { flexDirection: "row", gap: Spacing.sm },
  tile: {
    flex: 1,
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  value: { fontSize: FontSize.hero, fontWeight: "700" },
  label: { fontSize: FontSize.small },
  card: {
    padding: Spacing.md,
    gap: Spacing.xs,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  title: { fontSize: FontSize.title, fontWeight: "700" },
  link: { marginTop: Spacing.sm, fontSize: FontSize.body, fontWeight: "600" },
});

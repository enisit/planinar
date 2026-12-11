import EmptyState from "@/components/EmptyState";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { getHike } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import { formatDate } from "@/utils/format";
import type { Hike } from "@/types";
import {
  Link,
  Stack,
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useCallback, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HikeDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bottom } = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  const [hike, setHike] = useState<Hike | undefined>(() => getHike(id));

  // Read the hike again when the screen comes back into view,
  // e.g. after the edit modal closes
  useFocusEffect(
    useCallback(() => {
      setHike(getHike(id));
    }, [id]),
  );

  function backToList() {
    // Opened directly (e.g. a new browser tab) there is no history to go back to
    if (router.canGoBack()) router.back();
    else router.replace("/");
  }

  if (!hike) {
    return (
      <>
        <Stack.Screen options={{ title: "Not found" }} />
        <EmptyState
          title="Hike not found"
          message={`There is no hike with id "${id}".`}
        />
      </>
    );
  }

  const facts = [
    `${hike.distanceKm} km`,
    hike.difficulty,
    formatDate(hike.date),
  ];

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.md + bottom },
      ]}
    >
      <Stack.Screen
        options={{
          title: hike.name,
          headerRight: () => (
            <Link
              href={`/edit-hike/${hike.id}`}
              style={{ color: theme.primary, fontSize: FontSize.body }}
            >
              Edit
            </Link>
          ),
        }}
      />
      <Image source={{ uri: hike.photoUrl }} style={styles.photo} />

      <View style={styles.content}>
        <View>
          <Text style={[styles.name, { color: theme.text }]}>{hike.name}</Text>
          <Text style={[styles.mountain, { color: theme.muted }]}>
            {hike.mountain}
          </Text>
        </View>

        <View style={styles.facts}>
          {facts.map((fact) => (
            <View
              key={fact}
              style={[
                styles.fact,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.factText, { color: theme.text }]}>
                {fact}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[styles.heading, { color: theme.text }]}>Notes</Text>
          <Text
            style={[
              styles.notes,
              { color: hike.notes ? theme.text : theme.muted },
            ]}
          >
            {hike.notes ?? "No notes for this hike."}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={backToList}
          style={({ pressed }) => [
            styles.button,
            { borderColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.buttonText, { color: theme.primary }]}>
            Back to the list
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1 },
  photo: { width: "100%", aspectRatio: 16 / 9 },
  content: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: Spacing.md,
    gap: Spacing.lg,
  },
  name: { fontSize: FontSize.hero, fontWeight: "700" },
  mountain: { fontSize: FontSize.body, marginTop: Spacing.xs },
  facts: { flexDirection: "row", gap: Spacing.sm },
  fact: {
    flex: 1,
    alignItems: "center",
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
  },
  factText: { fontSize: FontSize.body, fontWeight: "600", textAlign: "center" },
  section: { gap: Spacing.sm },
  heading: { fontSize: FontSize.title, fontWeight: "700" },
  notes: { fontSize: FontSize.body, lineHeight: 22 },
  button: {
    alignSelf: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  pressed: { opacity: 0.6 },
  buttonText: { fontSize: FontSize.body, fontWeight: "600" },
});

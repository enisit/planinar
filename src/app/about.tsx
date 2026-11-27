import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function About() {
  const theme = useTheme();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>Planinar</Text>
      <Text style={[styles.body, { color: theme.text }]}>
        Planinar is a personal log of mountain hikes in Bosnia and Herzegovina.
        Save each trip with its photo, distance and difficulty, and look back at
        your season.
      </Text>
      <Text style={[styles.small, { color: theme.muted }]}>
        Semester project for IT 3003 Cross-Platform Development, International
        Burch University.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  title: { fontSize: FontSize.hero, fontWeight: "700" },
  body: { fontSize: FontSize.body, lineHeight: 24 },
  small: { fontSize: FontSize.small },
});

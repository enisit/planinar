import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useWeather } from "@/hooks/use-weather";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

type WeatherCardProps = {
  mountain: string;
};

export default function WeatherCard({ mountain }: WeatherCardProps) {
  const theme = useTheme();
  const { data, isPending, isError, isFetching, refetch, fetchStatus } =
    useWeather(mountain);

  let content;
  if (isPending && fetchStatus === "idle") {
    // The query is disabled: this mountain has no coordinates
    content = (
      <Text style={[styles.muted, { color: theme.muted }]}>
        No forecast for this mountain.
      </Text>
    );
  } else if (isPending) {
    content = <ActivityIndicator />;
  } else if (isError) {
    content = (
      <View style={styles.row}>
        <Text style={[styles.muted, { color: theme.muted }]}>
          Could not load the weather.
        </Text>
        <Pressable
          onPress={() => refetch()}
          hitSlop={8}
          accessibilityRole="button"
        >
          <Text style={[styles.link, { color: theme.primary }]}>Try again</Text>
        </Pressable>
      </View>
    );
  } else {
    content = (
      <View style={styles.row}>
        <Text style={[styles.temperature, { color: theme.text }]}>
          {Math.round(data.temperature)}°C
        </Text>
        <View style={{ flex: 1 }}>
          <Text style={[styles.muted, { color: theme.muted }]}>
            Wind {Math.round(data.windSpeed)} km/h
          </Text>
        </View>
        {isFetching && <ActivityIndicator size="small" />}
      </View>
    );
  }

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
      ]}
    >
      <Text style={[styles.heading, { color: theme.text }]}>
        Weather on {mountain} now
      </Text>
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.sm,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  heading: {
    fontSize: FontSize.body,
    fontWeight: "700",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  temperature: {
    fontSize: FontSize.hero,
    fontWeight: "700",
  },
  label: {
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  muted: {
    fontSize: FontSize.small,
  },
  link: {
    fontSize: FontSize.small,
    fontWeight: "600",
  },
});

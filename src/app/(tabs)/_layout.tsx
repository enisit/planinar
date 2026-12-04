import { useTheme } from "@/hooks/use-theme";
import { NativeTabs } from "expo-router/native-tabs";

export default function TabsLayout() {
  const theme = useTheme();

  return (
    <NativeTabs
      backgroundColor={theme.card}
      iconColor={{ default: theme.muted, selected: theme.primary }}
      labelStyle={{
        default: { color: theme.muted },
        selected: { color: theme.primary },
      }}
      indicatorColor={theme.border}
    >
      <NativeTabs.Trigger name="(hikes)">
        <NativeTabs.Trigger.Label>Hikes</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="figure.hiking" md="hiking" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>Stats</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

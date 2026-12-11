import FormField from "@/components/FormField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { emptyHikeForm, type HikeFormValues } from "@/utils/hike-form";
import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NewHikeModal() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [values, setValues] = useState<HikeFormValues>(emptyHikeForm);

  function set<K extends keyof HikeFormValues>(
    key: K,
    value: HikeFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  const close = () =>
    router.canGoBack() ? router.back() : router.replace("/");

  function submit() {
    console.log(values);
  }

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close} hitSlop={8} accessibilityRole="button">
              <Text style={{ color: theme.primary, fontSize: 16 }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />

      <FormField
        label="Name"
        value={values.name}
        onChangeText={(text) => set("name", text)}
        placeholder="e.g. Bjelašnica summit"
      />
      <FormField
        label="Mountain"
        value={values.mountain}
        onChangeText={(text) => set("mountain", text)}
        placeholder="e.g. Bjelašnica"
      />
      <FormField
        label="Date"
        value={values.date}
        onChangeText={(text) => set("date", text)}
        placeholder="YYYY-MM-DD"
      />
      <FormField
        label="Distance (km)"
        value={values.distance}
        onChangeText={(text) => set("distance", text)}
        placeholder="e.g. 11,5"
      />

      <Pressable
        accessibilityRole="button"
        onPress={submit}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.primary },
          pressed && { opacity: 0.7 },
        ]}
      >
        <Text style={[styles.buttonLabel, { color: theme.onPrimary }]}>
          Save hike
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.lg, gap: Spacing.md },
  button: {
    marginTop: Spacing.sm,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
  },
  buttonLabel: { fontSize: FontSize.body, fontWeight: "600" },
});

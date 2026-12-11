import FilterChip from "@/components/FilterChip";
import FormField from "@/components/FormField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { saveHike } from "@/data/api";
import {
  emptyHikeForm,
  type HikeFormValues,
  toHikeData,
  validateHike,
} from "@/utils/hike-form";
import { Stack, useRouter } from "expo-router";
import { useHeaderHeight } from "expo-router/react-navigation";
import type { Difficulty } from "@/types";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  type TextInputInstance,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

export default function NewHikeModal() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const [values, setValues] = useState<HikeFormValues>(emptyHikeForm);
  const [showErrors, setShowErrors] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  // State updates only on the next render, so a fast double tap would get
  // past the saving flag; the ref blocks the second tap at once
  const savingRef = useRef(false);
  const mountainRef = useRef<TextInputInstance>(null);
  const dateRef = useRef<TextInputInstance>(null);
  const distanceRef = useRef<TextInputInstance>(null);

  function set<K extends keyof HikeFormValues>(
    key: K,
    value: HikeFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  // Derived on every render, never stored; shown after the first Save
  const errors = validateHike(values);
  const visibleErrors = showErrors ? errors : {};
  const isValid = Object.keys(errors).length === 0;

  const close = () =>
    router.canGoBack() ? router.back() : router.replace("/");

  async function submit() {
    setShowErrors(true);
    if (!isValid || savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setSaveError(null);
    try {
      await saveHike(toHikeData(values));
      close();
    } catch {
      setSaveError("Could not save the hike. Try again.");
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={styles.flex}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Spacing.lg + insets.bottom },
        ]}
      >
        <Stack.Screen
          options={{
            headerLeft: () => (
              <Pressable onPress={close} hitSlop={8} accessibilityRole="button">
                <Text style={{ color: theme.primary, fontSize: 16 }}>
                  Cancel
                </Text>
              </Pressable>
            ),
          }}
        />

        <FormField
          label="Name"
          value={values.name}
          error={visibleErrors.name}
          onChangeText={(text) => set("name", text)}
          placeholder="e.g. Bjelašnica summit"
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => mountainRef.current?.focus()}
        />
        <FormField
          ref={mountainRef}
          label="Mountain"
          value={values.mountain}
          error={visibleErrors.mountain}
          onChangeText={(text) => set("mountain", text)}
          placeholder="e.g. Bjelašnica"
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => dateRef.current?.focus()}
        />
        <FormField
          ref={dateRef}
          label="Date"
          value={values.date}
          error={visibleErrors.date}
          onChangeText={(text) => set("date", text)}
          placeholder="YYYY-MM-DD"
          keyboardType="numbers-and-punctuation"
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={10}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => distanceRef.current?.focus()}
        />
        {/* Last in the chain: the iOS decimal keypad has no return key */}
        <FormField
          ref={distanceRef}
          label="Distance (km)"
          value={values.distance}
          error={visibleErrors.distance}
          onChangeText={(text) => set("distance", text)}
          placeholder="e.g. 11,5"
          keyboardType="decimal-pad"
          returnKeyType="done"
        />

        <View style={styles.group}>
          <Text style={[styles.label, { color: theme.text }]}>Difficulty</Text>
          <View style={styles.chips} accessibilityRole="radiogroup">
            {DIFFICULTIES.map((d) => (
              <FilterChip
                key={d}
                label={d}
                selected={values.difficulty === d}
                onPress={() => set("difficulty", d)}
              />
            ))}
          </View>
          {visibleErrors.difficulty ? (
            <Text style={[styles.error, { color: theme.danger }]}>
              {visibleErrors.difficulty}
            </Text>
          ) : null}
        </View>

        <View style={styles.switchRow}>
          <Text style={[styles.label, { color: theme.text }]}>Add notes</Text>
          <Switch
            value={values.hasNotes}
            onValueChange={(on) => set("hasNotes", on)}
            trackColor={{ true: theme.primary, false: theme.border }}
            accessibilityLabel="Add notes"
          />
        </View>
        {values.hasNotes ? (
          <FormField
            label="Notes"
            value={values.notes}
            error={visibleErrors.notes}
            onChangeText={(text) => set("notes", text)}
            placeholder="e.g. Strong wind near the top"
            multiline
            autoCapitalize="sentences"
            maxLength={500}
            style={styles.notes}
          />
        ) : null}

        {saveError ? (
          <Text style={[styles.error, { color: theme.danger }]}>
            {saveError}
          </Text>
        ) : null}

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: saving, busy: saving }}
          disabled={saving}
          onPress={submit}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary },
            (pressed || saving) && { opacity: 0.7 },
          ]}
        >
          {saving ? (
            <ActivityIndicator color={theme.onPrimary} />
          ) : (
            <Text style={[styles.buttonLabel, { color: theme.onPrimary }]}>
              Save hike
            </Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: Spacing.lg, gap: Spacing.md },
  group: { gap: Spacing.sm },
  label: { fontSize: FontSize.body, fontWeight: "600" },
  error: { fontSize: FontSize.small },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  switchRow: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  notes: { minHeight: 96, textAlignVertical: "top" },
  button: {
    marginTop: Spacing.sm,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
  },
  buttonLabel: { fontSize: FontSize.body, fontWeight: "600" },
});

import { FontSize } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useRouter } from "expo-router";
import { Pressable, Text } from "react-native";

// "Cancel" for the headerLeft of a modal
export default function CancelButton() {
  const router = useRouter();
  const theme = useTheme();

  const close = () =>
    router.canGoBack() ? router.back() : router.replace("/");

  return (
    <Pressable onPress={close} hitSlop={8} accessibilityRole="button">
      <Text style={{ color: theme.primary, fontSize: FontSize.body }}>
        Cancel
      </Text>
    </Pressable>
  );
}

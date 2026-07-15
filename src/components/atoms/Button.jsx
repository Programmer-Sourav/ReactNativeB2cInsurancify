import { Pressable, Text, StyleSheet, ActivityIndicator } from "react-native";
import { useTheme } from "@/hooks/useTheme";
import { withFallback } from "@/styles/theme";

/** Atom: pure presentation, zero data-fetching (SRP) — mirrors the web Button's contract exactly. */
export default function Button({ children, variant = "primary", onPress, disabled, loading }) {
  const { theme } = useTheme();
  const colors = withFallback(theme).colors;
  const isSecondary = variant === "secondary";

  const styles = StyleSheet.create({
    button: {
      backgroundColor: isSecondary ? colors.secondary : colors.primary,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      alignItems: "center",
      opacity: disabled ? 0.6 : 1
    },
    label: {
      color: isSecondary ? "#111" : colors.primaryContrast,
      fontWeight: "600"
    }
  });

  return (
    <Pressable style={styles.button} onPress={onPress} disabled={disabled} accessibilityRole="button">
      {loading ? <ActivityIndicator color={styles.label.color} /> : <Text style={styles.label}>{children}</Text>}
    </Pressable>
  );
}

import { View, Text, StyleSheet } from "react-native";
import TextField from "../atoms/TextField";
import { useTheme } from "@/hooks/useTheme";
import { withFallback } from "@/styles/theme";

/** Molecule: composes TextField + validation-message concerns, same contract as the web FormField. */
export default function FormField({ label, error, ...inputProps }) {
  const { theme } = useTheme();
  const colors = withFallback(theme).colors;
  const styles = StyleSheet.create({ error: { color: colors.danger, fontSize: 13, marginTop: -8, marginBottom: 12 } });

  return (
    <View>
      <TextField label={label} {...inputProps} />
      {error && (
        <Text style={styles.error} accessibilityRole="alert">
          {error}
        </Text>
      )}
    </View>
  );
}

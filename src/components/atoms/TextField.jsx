import { View, Text, TextInput, StyleSheet } from "react-native";
import { useTheme } from "@/hooks/useTheme";
import { withFallback } from "@/styles/theme";

/** Atom: RN equivalent of the web Input atom. */
export default function TextField({ label, value, onChangeText, ...rest }) {
  const { theme } = useTheme();
  const colors = withFallback(theme).colors;

  const styles = StyleSheet.create({
    wrapper: { marginBottom: 16 },
    label: { marginBottom: 4, color: colors.text, fontWeight: "500" },
    input: {
      borderWidth: 1,
      borderColor: colors.surface,
      borderRadius: 8,
      padding: 10,
      color: colors.text
    }
  });

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} value={value} onChangeText={onChangeText} {...rest} />
    </View>
  );
}

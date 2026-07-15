import { Text, StyleSheet } from "react-native";
import { useTheme } from "@/hooks/useTheme";
import { withFallback } from "@/styles/theme";

export default function PriceTag({ amount, period = "yr" }) {
  const { theme } = useTheme();
  const colors = withFallback(theme).colors;
  const styles = StyleSheet.create({
    price: { fontWeight: "700", fontSize: 16, color: colors.text },
    period: { fontWeight: "400", color: colors.muted, fontSize: 12 }
  });

  return (
    <Text style={styles.price}>
      &#8377;{amount.toLocaleString("en-IN")}
      <Text style={styles.period}> /{period}</Text>
    </Text>
  );
}

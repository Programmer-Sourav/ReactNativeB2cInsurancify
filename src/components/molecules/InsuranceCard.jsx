import { View, Text, Pressable, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import PriceTag from "../atoms/PriceTag";
import { useTheme } from "@/hooks/useTheme";
import { withFallback } from "@/styles/theme";

/** Molecule: a single product card, used inside the InsuranceList organism's FlatList. */
export default function InsuranceCard({ product }) {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const colors = withFallback(theme).colors;

  const styles = StyleSheet.create({
    card: { backgroundColor: colors.surface, borderRadius: 8, padding: 16, marginBottom: 12 },
    title: { fontWeight: "700", fontSize: 16, color: colors.text, marginBottom: 4 },
    category: { color: colors.muted, marginBottom: 8 },
    cta: { marginTop: 10, alignSelf: "flex-start", backgroundColor: colors.secondary, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 6 },
    ctaLabel: { fontWeight: "600", color: "#111" }
  });

  return (
    <View style={styles.card} accessibilityRole="summary">
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.category}>{product.category}</Text>
      <PriceTag amount={product.base_premium} />
      <Pressable
        style={styles.cta}
        onPress={() => navigation.navigate("InsuranceDetail", { id: product.id })}
        accessibilityRole="button"
      >
        <Text style={styles.ctaLabel}>View plans</Text>
      </Pressable>
    </View>
  );
}

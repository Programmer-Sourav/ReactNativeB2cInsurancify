import { View, Text, StyleSheet } from "react-native";
import Slider from "@react-native-community/slider";
import PriceTag from "../atoms/PriceTag";
import { usePremiumCalculator } from "@/hooks/usePremiumCalculator";

export default function PremiumCalculator({ basePremium }) {
  const { coverageLakhs, setCoverageLakhs, tenureYears, setTenureYears, estimatedPremium } =
    usePremiumCalculator({ basePremium });

  return (
    <View accessibilityLabel="Premium calculator">
      <Text style={styles.heading}>Estimate your premium</Text>
      <Text>Coverage (in lakhs): {coverageLakhs}</Text>
      <Slider minimumValue={1} maximumValue={50} step={1} value={coverageLakhs} onValueChange={setCoverageLakhs} />
      <Text>Tenure (years): {tenureYears}</Text>
      <Slider minimumValue={1} maximumValue={5} step={1} value={tenureYears} onValueChange={setTenureYears} />
      <Text style={styles.result}>
        Estimated premium: <PriceTag amount={estimatedPremium} />
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { fontWeight: "700", fontSize: 16, marginBottom: 8 },
  result: { marginTop: 12 }
});

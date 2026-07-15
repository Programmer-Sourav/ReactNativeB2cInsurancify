import { View, Text, ActivityIndicator } from "react-native";
import ScreenTemplate from "@/components/templates/ScreenTemplate";
import PremiumCalculator from "@/components/organisms/PremiumCalculator";
import Button from "@/components/atoms/Button";
import { useTheme } from "@/hooks/useTheme";
import { useInsuranceDetail } from "@/hooks/useInsuranceDetail";
import { usePolicyPurchase } from "@/hooks/usePolicyPurchase";
import { withFallback } from "@/styles/theme";

export default function InsuranceDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const { theme } = useTheme();
  const t = withFallback(theme);
  const { product, isLoading } = useInsuranceDetail(id);
  const { selectPlan } = usePolicyPurchase();

  if (isLoading || !product) {
    return (
      <ScreenTemplate>
        <ActivityIndicator />
      </ScreenTemplate>
    );
  }

  function handleBuy(plan) {
    selectPlan(plan.id, plan.premium);
    navigation.navigate("Checkout", { planId: plan.id });
  }

  return (
    <ScreenTemplate>
      <Text accessibilityRole="header" style={{ fontSize: 20, fontWeight: "700" }}>
        {product.name}
      </Text>
      <Text style={{ marginBottom: 16 }}>{product.category}</Text>

      <Text style={{ fontWeight: "700", marginBottom: 8 }}>Available plans</Text>
      {(product.plans || []).map((plan) => (
        <View key={plan.id} style={{ marginBottom: 12 }}>
          <Text>
            {plan.tier_name} &mdash; &#8377;{plan.premium}
          </Text>
          <Button onPress={() => handleBuy(plan)}>{t.copy.ctaBuy}</Button>
        </View>
      ))}

      <View style={{ marginTop: 20 }}>
        <PremiumCalculator basePremium={product.base_premium} />
      </View>
    </ScreenTemplate>
  );
}

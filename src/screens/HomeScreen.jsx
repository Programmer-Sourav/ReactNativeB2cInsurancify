import { View, Text } from "react-native";
import ScreenTemplate from "@/components/templates/ScreenTemplate";
import Button from "@/components/atoms/Button";
import { useTheme } from "@/hooks/useTheme";
import { withFallback } from "@/styles/theme";

export default function HomeScreen({ navigation }) {
  const { theme } = useTheme();
  const t = withFallback(theme);

  return (
    <ScreenTemplate>
      <Text accessibilityRole="header" style={{ fontSize: 22, fontWeight: "700", marginBottom: 8 }}>
        {t.copy.tagline}
      </Text>
      <Text style={{ marginBottom: 16 }}>Compare and buy insurance online in minutes.</Text>
      <Button onPress={() => navigation.navigate("InsuranceList")}>{t.copy.ctaBuy}</Button>
      <View style={{ height: 12 }} />
      <Button variant="secondary" onPress={() => navigation.navigate("Claims")}>
        My claims
      </Button>
    </ScreenTemplate>
  );
}

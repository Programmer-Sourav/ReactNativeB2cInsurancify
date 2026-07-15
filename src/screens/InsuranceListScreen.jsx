import { Text } from "react-native";
import ScreenTemplate from "@/components/templates/ScreenTemplate";
import InsuranceList from "@/components/organisms/InsuranceList";

export default function InsuranceListScreen() {
  return (
    <ScreenTemplate>
      <Text accessibilityRole="header" style={{ fontSize: 20, fontWeight: "700", marginBottom: 12 }}>
        Browse insurance plans
      </Text>
      <InsuranceList />
    </ScreenTemplate>
  );
}

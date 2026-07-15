import { Text } from "react-native";
import ScreenTemplate from "@/components/templates/ScreenTemplate";
import LoginForm from "@/components/organisms/LoginForm";

export default function LoginScreen() {
  return (
    <ScreenTemplate>
      <Text accessibilityRole="header" style={{ fontSize: 20, fontWeight: "700", marginBottom: 12 }}>
        Log in
      </Text>
      <LoginForm />
    </ScreenTemplate>
  );
}

import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import FormField from "../molecules/FormField";
import Button from "../atoms/Button";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { withFallback } from "@/styles/theme";

export default function LoginForm() {
  const { login, status } = useAuth();
  const { theme } = useTheme();
  const colors = withFallback(theme).colors;
  const navigation = useNavigation();
  const route = useRoute();
  const [form, setForm] = useState({ email: "", password: "" });
  const [formError, setFormError] = useState(null);

  const styles = StyleSheet.create({ error: { color: colors.danger, marginBottom: 12 } });

  async function handleSubmit() {
    setFormError(null);
    const ok = await login(form.email, form.password);
    if (ok) {
      navigation.navigate(route.params?.next || "Home");
    } else {
      setFormError("Invalid email or password.");
    }
  }

  return (
    <View>
      <FormField
        label="Email"
        value={form.email}
        onChangeText={(v) => setForm((f) => ({ ...f, email: v }))}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <FormField
        label="Password"
        value={form.password}
        onChangeText={(v) => setForm((f) => ({ ...f, password: v }))}
        secureTextEntry
      />
      {formError && <Text style={styles.error}>{formError}</Text>}
      <Button onPress={handleSubmit} loading={status === "loading"}>
        Log in
      </Button>
    </View>
  );
}

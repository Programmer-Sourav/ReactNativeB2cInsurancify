import { useState } from "react";
import { View, Text } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import ScreenTemplate from "@/components/templates/ScreenTemplate";
import FormField from "@/components/molecules/FormField";
import Button from "@/components/atoms/Button";
import { usePolicyPurchase } from "@/hooks/usePolicyPurchase";

/** Multi-step checkout (FR-3) — all mutation goes through usePolicyPurchase, mirrors the web CheckoutPage. */
export default function CheckoutScreen({ route, navigation }) {
  const { planId } = route.params || {};
  const { saveProposer, uploadDocument, submitPurchase, isSubmitting, error } = usePolicyPurchase();
  const [step, setStep] = useState(1);
  const [proposer, setProposer] = useState({ name: "", dob: "" });
  const [pickedFileName, setPickedFileName] = useState(null);

  function handleProposerNext() {
    saveProposer(proposer);
    setStep(2);
  }

  async function handlePickDocument() {
    const result = await DocumentPicker.getDocumentAsync({ type: "*/*" });
    if (result.canceled) return;
    const file = result.assets[0];
    await uploadDocument(file);
    setPickedFileName(file.name);
  }

  async function handleFinalSubmit() {
    const policy = await submitPurchase();
    if (policy) navigation.navigate("Claims", { newPolicy: policy.policy_number });
  }

  return (
    <ScreenTemplate>
      <Text accessibilityRole="header" style={{ fontSize: 20, fontWeight: "700", marginBottom: 8 }}>
        Checkout {planId ? `for plan ${planId}` : ""}
      </Text>
      <Text style={{ marginBottom: 16 }}>Step {step} of 3</Text>

      {step === 1 && (
        <View>
          <FormField label="Full name" value={proposer.name} onChangeText={(v) => setProposer((p) => ({ ...p, name: v }))} />
          <FormField label="Date of birth (YYYY-MM-DD)" value={proposer.dob} onChangeText={(v) => setProposer((p) => ({ ...p, dob: v }))} />
          <Button onPress={handleProposerNext}>Continue</Button>
        </View>
      )}

      {step === 2 && (
        <View>
          <Button variant="secondary" onPress={handlePickDocument}>
            {pickedFileName || "Upload ID proof"}
          </Button>
          <View style={{ height: 12 }} />
          <Button onPress={() => setStep(3)}>Continue</Button>
        </View>
      )}

      {step === 3 && (
        <View>
          <Text style={{ marginBottom: 12 }}>Review your details, then complete payment.</Text>
          {error && <Text style={{ color: "red", marginBottom: 12 }}>{error}</Text>}
          <Button onPress={handleFinalSubmit} loading={isSubmitting}>
            Pay & buy policy
          </Button>
        </View>
      )}
    </ScreenTemplate>
  );
}

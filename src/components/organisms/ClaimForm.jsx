import { useState } from "react";
import { View, Text } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import FormField from "../molecules/FormField";
import Button from "../atoms/Button";
import { useClaims } from "@/hooks/useClaims";

export default function ClaimForm({ policyId }) {
  const { draftIncidentDesc, draftAmount, setIncidentDesc, setAmount, uploadClaimDocument, submitClaim } =
    useClaims();
  const [submitted, setSubmitted] = useState(false);
  const [pickedFileName, setPickedFileName] = useState(null);

  async function handlePickDocument() {
    const result = await DocumentPicker.getDocumentAsync({ type: "*/*" });
    if (result.canceled) return;
    const file = result.assets[0];
    await uploadClaimDocument(file);
    setPickedFileName(file.name);
  }

  async function handleSubmit() {
    const result = await submitClaim(policyId);
    if (result) setSubmitted(true);
  }

  if (submitted) {
    return <Text accessibilityRole="alert">Your claim has been submitted and is under review.</Text>;
  }

  return (
    <View>
      <FormField
        label="Describe what happened"
        value={draftIncidentDesc}
        onChangeText={setIncidentDesc}
        multiline
      />
      <FormField
        label="Amount claimed (\u20b9)"
        value={draftAmount ? String(draftAmount) : ""}
        onChangeText={(v) => setAmount(Number(v) || 0)}
        keyboardType="numeric"
      />
      <Button variant="secondary" onPress={handlePickDocument}>
        {pickedFileName || "Attach supporting document"}
      </Button>
      <View style={{ height: 12 }} />
      <Button onPress={handleSubmit}>Submit claim</Button>
    </View>
  );
}

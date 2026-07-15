import { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import ScreenTemplate from "@/components/templates/ScreenTemplate";
import ClaimForm from "@/components/organisms/ClaimForm";
import Button from "@/components/atoms/Button";
import { useClaims } from "@/hooks/useClaims";

export default function ClaimsScreen({ route }) {
  const newPolicy = route.params?.newPolicy;
  const { claims, loadClaims } = useClaims();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadClaims();
  }, [loadClaims]);

  return (
    <ScreenTemplate>
      <Text accessibilityRole="header" style={{ fontSize: 20, fontWeight: "700", marginBottom: 12 }}>
        My claims
      </Text>

      {newPolicy && (
        <Text accessibilityRole="alert" style={{ marginBottom: 12 }}>
          Policy {newPolicy} issued successfully. You can file a claim any time below.
        </Text>
      )}

      <Text style={{ fontWeight: "700", marginBottom: 8 }}>Claim history</Text>
      <FlatList
        data={claims}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Text style={{ marginBottom: 6 }}>
            {item.policy_number} &mdash; {item.status}
          </Text>
        )}
        ListEmptyComponent={<Text>No claims filed yet.</Text>}
      />

      <View style={{ height: 16 }} />
      <Button variant="secondary" onPress={() => setShowForm((s) => !s)}>
        {showForm ? "Cancel" : "File a new claim"}
      </Button>
      {showForm && (
        <View style={{ marginTop: 16 }}>
          <ClaimForm policyId={newPolicy} />
        </View>
      )}
    </ScreenTemplate>
  );
}

import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { Picker } from "@react-native-picker/picker";
import InsuranceCard from "../molecules/InsuranceCard";
import { useInsuranceList } from "@/hooks/useInsuranceList";

/**
 * Organism: FlatList replaces the web version's CSS grid + <div> mapping —
 * same data source (useInsuranceList), same responsibility split (this
 * component only renders; all fetching/sorting logic lives in the hook).
 */
export default function InsuranceList({ category }) {
  const { products, sort, setSort, isLoading } = useInsuranceList({ category });

  return (
    <View>
      <Picker selectedValue={sort} onValueChange={setSort} accessibilityLabel="Sort insurance plans">
        <Picker.Item label="Newest" value="newest" />
        <Picker.Item label="Price: Low to High" value="price_asc" />
      </Picker>

      {isLoading ? (
        <ActivityIndicator accessibilityRole="progressbar" />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <InsuranceCard product={item} />}
          ListEmptyComponent={<Text>No plans found.</Text>}
        />
      )}
    </View>
  );
}

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "@/screens/HomeScreen";
import InsuranceListScreen from "@/screens/InsuranceListScreen";
import InsuranceDetailScreen from "@/screens/InsuranceDetailScreen";
import LoginScreen from "@/screens/LoginScreen";
import CheckoutScreen from "@/screens/CheckoutScreen";
import ClaimsScreen from "@/screens/ClaimsScreen";
import { useAuth } from "@/hooks/useAuth";

const Stack = createNativeStackNavigator();

/**
 * RN equivalent of the web PrivateRoute: Checkout requires auth, so if a
 * user taps "Buy" while logged out we redirect them into the Login screen
 * with a `next` param, same UX contract as both web versions' route guard.
 */
function CheckoutGate(props) {
  const { isAuthenticated, bootChecked } = useAuth();
  if (!bootChecked) return null;
  if (!isAuthenticated) {
    props.navigation.replace("Login", { next: "Checkout" });
    return null;
  }
  return <CheckoutScreen {...props} />;
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="InsuranceList" component={InsuranceListScreen} options={{ title: "Browse" }} />
        <Stack.Screen name="InsuranceDetail" component={InsuranceDetailScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Checkout" component={CheckoutGate} />
        <Stack.Screen name="Claims" component={ClaimsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

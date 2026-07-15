import { View, Text, Image, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/useTheme";
import { withFallback } from "@/styles/theme";

/**
 * Template: screen skeleton (header + scrollable content + footer), same
 * composition pattern as the web PageTemplate — accepts named slots plus a
 * default `children` slot so a tenant can rearrange sections without
 * touching this file.
 */
export default function ScreenTemplate({ headerExtra, footerExtra, children }) {
  const { theme } = useTheme();
  const t = withFallback(theme);
  const colors = t.colors;

  const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    header: { backgroundColor: colors.primary, padding: 16, flexDirection: "row", alignItems: "center" },
    logo: { width: 28, height: 28, marginRight: 8 },
    tenantName: { color: colors.primaryContrast, fontWeight: "700", fontSize: 16 },
    content: { padding: 16, flexGrow: 1 },
    footer: { padding: 16, backgroundColor: colors.surface, alignItems: "center" },
    footerText: { color: colors.muted, fontSize: 12 }
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header} accessibilityRole="header">
        {t.logoUrl && <Image source={{ uri: t.logoUrl }} style={styles.logo} accessibilityLabel={`${t.tenantName} logo`} />}
        <Text style={styles.tenantName}>{t.tenantName}</Text>
        {headerExtra}
      </View>

      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          &copy; {new Date().getFullYear()} {t.tenantName}
        </Text>
        {footerExtra}
      </View>
    </SafeAreaView>
  );
}

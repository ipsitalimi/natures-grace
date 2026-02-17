import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import Svg, { Path, Circle, Rect, Line } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import AppHeader from "@/components/AppHeader";
import SellerDrawer from "@/components/SellerDrawer";
import { sellerStats } from "@/data/sellerMockData";

function ProductsIcon({ size = 36 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <Rect x="5" y="8" width="26" height="20" rx="4" fill="#C3E6CB" />
      <Rect x="8" y="12" width="10" height="6" rx="2" fill="#7BC47F" opacity={0.7} />
      <Rect x="20" y="12" width="8" height="6" rx="2" fill="#7BC47F" opacity={0.5} />
      <Rect x="8" y="20" width="8" height="5" rx="2" fill="#7BC47F" opacity={0.5} />
      <Rect x="18" y="20" width="10" height="5" rx="2" fill="#7BC47F" opacity={0.7} />
    </Svg>
  );
}

function InventoryIcon({ size = 36 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <Rect x="6" y="10" width="24" height="18" rx="3" fill="#A8D8EA" />
      <Rect x="6" y="10" width="24" height="7" rx="3" fill="#6CB4D9" />
      <Rect x="14" y="6" width="8" height="8" rx="2" fill="#4A90A4" opacity={0.4} />
      <Line x1="12" y1="22" x2="24" y2="22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <Line x1="12" y1="25" x2="20" y2="25" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity={0.7} />
    </Svg>
  );
}

function StorePreviewIcon({ size = 36 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <Circle cx="18" cy="18" r="14" fill="#FDEBD0" />
      <Rect x="10" y="12" width="16" height="12" rx="2" fill="#F5C77E" opacity={0.6} />
      <Path d="M10 15H26" stroke="#D4943A" strokeWidth="1.5" />
      <Circle cx="14" cy="21" r="1.5" fill="#D4943A" opacity={0.7} />
      <Circle cx="22" cy="21" r="1.5" fill="#D4943A" opacity={0.7} />
      <Path d="M12 12L14 8H22L24 12" stroke="#D4943A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </Svg>
  );
}

function AnalyticsIcon({ size = 36 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <Circle cx="18" cy="18" r="14" fill="#F3D1DC" />
      <Rect x="10" y="18" width="4" height="8" rx="1" fill="#E8A0B5" />
      <Rect x="16" y="14" width="4" height="12" rx="1" fill="#D4728B" opacity={0.7} />
      <Rect x="22" y="10" width="4" height="16" rx="1" fill="#E8A0B5" />
    </Svg>
  );
}

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={[styles.statCard]}>
      <View style={[styles.statDot, { backgroundColor: color }]} />
      <ThemedText style={styles.statValue}>{value}</ThemedText>
      <ThemedText style={styles.statLabel}>{label}</ThemedText>
    </View>
  );
}

function ActionCard({
  icon,
  label,
  value,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.actionCard, pressed ? { opacity: 0.85, transform: [{ scale: 0.97 }] } : null]}
      onPress={onPress}
    >
      <View style={styles.actionIconWrap}>{icon}</View>
      <ThemedText style={styles.actionLabel}>{label}</ThemedText>
      {value ? <ThemedText style={styles.actionValue}>{value}</ThemedText> : null}
    </Pressable>
  );
}

export default function SellerHomeScreen() {
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation();
  const [drawerVisible, setDrawerVisible] = useState(false);

  return (
    <View style={styles.container}>
      <SellerDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <AppHeader onProfilePress={() => setDrawerVisible(true)} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: tabBarHeight + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleSection}>
          <ThemedText style={styles.appTitle}>Nature's Grace</ThemedText>
          <ThemedText style={styles.roleLabel}>Seller</ThemedText>
        </View>

        <View style={styles.greetingSection}>
          <ThemedText style={styles.greetingText}>
            Welcome back, <ThemedText style={styles.nameHighlight}>Priya</ThemedText>
          </ThemedText>
          <ThemedText style={styles.subGreeting}>Your store is looking great today.</ThemedText>
        </View>

        <ThemedText style={styles.sectionTitle}>Store Overview</ThemedText>

        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatCard label="Total Products" value={String(sellerStats.totalProducts)} color="#4A5A2B" />
            <StatCard label="Active Categories" value={String(sellerStats.activeCategories)} color="#6CB4D9" />
          </View>
          <View style={styles.statsRow}>
            <StatCard label="Low Stock Items" value={String(sellerStats.lowStockItems)} color="#D4943A" />
            <StatCard label="Revenue" value={`Rs.${(sellerStats.revenue / 1000).toFixed(1)}k`} color="#D4728B" />
          </View>
        </View>

        <ThemedText style={styles.sectionTitle}>Quick Actions</ThemedText>

        <View style={styles.actionsGrid}>
          <View style={styles.actionsRow}>
            <ActionCard
              icon={<ProductsIcon />}
              label="Manage Products"
              onPress={() => (navigation as any).navigate("SellerProductsTab")}
            />
            <ActionCard
              icon={<InventoryIcon />}
              label="Inventory"
              onPress={() => (navigation as any).navigate("SellerProductsTab")}
            />
          </View>
          <View style={styles.actionsRow}>
            <ActionCard
              icon={<StorePreviewIcon />}
              label="Store Preview"
              onPress={() => (navigation as any).navigate("SellerProductsTab")}
            />
            <ActionCard
              icon={<AnalyticsIcon />}
              label="Analytics"
              value="Coming soon"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  titleSection: {
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  appTitle: {
    fontSize: 34,
    fontWeight: "600",
    color: Colors.light.accent,
    fontFamily: "ui-serif",
    letterSpacing: 0.5,
  },
  roleLabel: {
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textMuted,
    marginTop: 2,
  },
  greetingSection: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  greetingText: {
    fontSize: 20,
    color: Colors.light.text,
    fontFamily: "ui-serif",
    marginBottom: 2,
  },
  nameHighlight: {
    fontWeight: "600",
    fontStyle: "italic",
    color: Colors.light.accent,
    fontSize: 20,
  },
  subGreeting: {
    fontSize: 15,
    color: Colors.light.textMuted,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: Spacing.md,
  },
  statsGrid: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statsRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 14,
    padding: Spacing.lg,
    alignItems: "center",
  },
  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textMuted,
    textAlign: "center",
  },
  actionsGrid: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  actionsRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  actionCard: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: Spacing.md,
    alignItems: "center",
  },
  actionIconWrap: {
    marginBottom: 6,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: "600",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    textAlign: "center",
    marginBottom: 2,
  },
  actionValue: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textMuted,
    textAlign: "center",
  },
});

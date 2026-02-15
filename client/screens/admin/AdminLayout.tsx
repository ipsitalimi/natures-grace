import React from "react";
import { View, StyleSheet, Pressable, ScrollView, Dimensions } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";

const SIDEBAR_WIDTH = 220;

export type AdminScreenName =
  | "Dashboard"
  | "Users"
  | "Practitioners"
  | "Store"
  | "Community"
  | "Resources"
  | "Settings";

interface SidebarItem {
  name: AdminScreenName;
  icon: keyof typeof Feather.glyphMap;
}

const sidebarItems: SidebarItem[] = [
  { name: "Dashboard", icon: "grid" },
  { name: "Users", icon: "users" },
  { name: "Practitioners", icon: "heart" },
  { name: "Store", icon: "shopping-bag" },
  { name: "Community", icon: "message-circle" },
  { name: "Resources", icon: "book-open" },
  { name: "Settings", icon: "settings" },
];

interface AdminLayoutProps {
  activeScreen: AdminScreenName;
  onNavigate: (screen: AdminScreenName) => void;
  onBack: () => void;
  children: React.ReactNode;
}

export default function AdminLayout({ activeScreen, onNavigate, onBack, children }: AdminLayoutProps) {
  const insets = useSafeAreaInsets();
  const windowWidth = Dimensions.get("window").width;
  const isNarrow = windowWidth < 700;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable style={styles.backButton} onPress={onBack} testID="button-admin-back">
            <Feather name="arrow-left" size={20} color={Colors.light.cardBackground} />
          </Pressable>
          <ThemedText style={styles.headerTitle}>Admin Panel</ThemedText>
        </View>
        <View style={styles.headerRight}>
          <Pressable style={styles.headerIconBtn} testID="button-admin-notifications">
            <Feather name="bell" size={20} color={Colors.light.cardBackground} />
          </Pressable>
          <View style={styles.avatarCircle}>
            <Feather name="user" size={16} color={Colors.light.accent} />
          </View>
        </View>
      </View>

      <View style={styles.body}>
        {!isNarrow ? (
          <View style={styles.sidebar}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {sidebarItems.map((item) => {
                const isActive = activeScreen === item.name;
                return (
                  <Pressable
                    key={item.name}
                    style={[styles.sidebarItem, isActive && styles.sidebarItemActive]}
                    onPress={() => onNavigate(item.name)}
                    testID={`sidebar-${item.name.toLowerCase()}`}
                  >
                    <Feather
                      name={item.icon}
                      size={18}
                      color={isActive ? Colors.light.cardBackground : Colors.light.textSecondary}
                    />
                    <ThemedText
                      style={[styles.sidebarLabel, isActive && styles.sidebarLabelActive]}
                    >
                      {item.name}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        ) : null}

        <View style={styles.content}>
          {isNarrow ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.tabBar}
              contentContainerStyle={styles.tabBarContent}
            >
              {sidebarItems.map((item) => {
                const isActive = activeScreen === item.name;
                return (
                  <Pressable
                    key={item.name}
                    style={[styles.tabItem, isActive && styles.tabItemActive]}
                    onPress={() => onNavigate(item.name)}
                  >
                    <Feather
                      name={item.icon}
                      size={16}
                      color={isActive ? Colors.light.cardBackground : Colors.light.textSecondary}
                    />
                    <ThemedText style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                      {item.name}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </ScrollView>
          ) : null}
          {children}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.light.accent,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    height: 56,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.cardBackground,
    fontFamily: "Nunito_700Bold",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  headerIconBtn: {
    padding: 6,
  },
  avatarCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.light.cardBackground,
    justifyContent: "center",
    alignItems: "center",
  },
  body: {
    flex: 1,
    flexDirection: "row",
  },
  sidebar: {
    width: SIDEBAR_WIDTH,
    backgroundColor: Colors.light.cardBackground,
    paddingVertical: Spacing.lg,
    borderRightWidth: 1,
    borderRightColor: Colors.light.divider,
  },
  sidebarItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: 14,
    gap: 12,
    marginHorizontal: Spacing.sm,
    borderRadius: BorderRadius.xs,
  },
  sidebarItemActive: {
    backgroundColor: Colors.light.accent,
  },
  sidebarLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.text,
    fontFamily: "Nunito_400Regular",
  },
  sidebarLabelActive: {
    color: Colors.light.cardBackground,
    fontWeight: "600",
    fontFamily: "Nunito_700Bold",
  },
  content: {
    flex: 1,
  },
  tabBar: {
    backgroundColor: Colors.light.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.divider,
    maxHeight: 48,
  },
  tabBarContent: {
    paddingHorizontal: Spacing.sm,
    gap: 4,
    alignItems: "center",
  },
  tabItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 6,
    borderRadius: BorderRadius.xs,
  },
  tabItemActive: {
    backgroundColor: Colors.light.accent,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: Colors.light.text,
  },
  tabLabelActive: {
    color: Colors.light.cardBackground,
    fontWeight: "600",
  },
});

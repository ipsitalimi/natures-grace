import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import ProfileDrawer from "@/components/ProfileDrawer";
import AppHeader from "@/components/AppHeader";
import { mockJournalEntriesContent } from "@/data/mockJournalEntries";

type RouteParams = {
  JournalEntryView: { entryId: string };
};

export default function JournalEntryViewScreen() {
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RouteParams, "JournalEntryView">>();
  const { entryId } = route.params;
  const [drawerVisible, setDrawerVisible] = useState(false);

  const entry = mockJournalEntriesContent[entryId];

  if (!entry) {
    return (
      <View style={styles.container}>
        <AppHeader showBack title="Entry" />
        <View style={styles.emptyState}>
          <ThemedText style={styles.emptyText}>Entry not found.</ThemedText>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <AppHeader
        showBack
        title="Entry"
        onProfilePress={() => setDrawerVisible(true)}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: tabBarHeight + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dateContainer}>
          <Feather name="calendar" size={16} color={Colors.light.accent} />
          <ThemedText style={styles.dateText}>{entry.date}</ThemedText>
        </View>

        <View style={styles.contentCard}>
          <ThemedText style={styles.entryText}>{entry.fullText}</ThemedText>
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
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: Spacing.lg,
  },
  dateText: {
    fontSize: 15,
    fontWeight: "500",
    color: Colors.light.accent,
  },
  contentCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.xl,
  },
  entryText: {
    fontSize: 16,
    lineHeight: 26,
    color: Colors.light.text,
  },
});

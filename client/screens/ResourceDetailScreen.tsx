import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRoute, RouteProp } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import AppHeader from "@/components/AppHeader";
import ProfileDrawer from "@/components/ProfileDrawer";
import { mockResources } from "@/screens/ResourcesScreen";

type ParamList = {
  ResourceDetail: { resourceId: string };
};

export default function ResourceDetailScreen() {
  const insets = useSafeAreaInsets();
  const route = useRoute<RouteProp<ParamList, "ResourceDetail">>();
  const { resourceId } = route.params;
  const [drawerVisible, setDrawerVisible] = useState(false);

  const resource = mockResources.find((r) => r.id === resourceId);

  if (!resource) {
    return (
      <View style={styles.container}>
        <AppHeader showBack title="Resource" />
        <View style={styles.emptyState}>
          <ThemedText style={styles.emptyText}>Resource not found.</ThemedText>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <AppHeader
        showBack
        title={resource.section}
        onProfilePress={() => setDrawerVisible(true)}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerSection}>
          <ThemedText style={styles.title}>{resource.title}</ThemedText>
          {resource.duration ? (
            <ThemedText style={styles.duration}>{resource.duration}</ThemedText>
          ) : null}
          <ThemedText style={styles.sectionLabel}>{resource.section}</ThemedText>
        </View>

        <View style={styles.bodyCard}>
          <ThemedText style={styles.bodyText}>{resource.body}</ThemedText>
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
  headerSection: {
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 6,
    lineHeight: 28,
  },
  duration: {
    fontSize: 14,
    color: Colors.light.accent,
    fontWeight: "500",
    marginBottom: 4,
  },
  sectionLabel: {
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  bodyCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.xl,
  },
  bodyText: {
    fontSize: 15,
    color: Colors.light.text,
    lineHeight: 24,
  },
});

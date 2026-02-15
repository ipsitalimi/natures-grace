import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import ProfileDrawer from "@/components/ProfileDrawer";
import { ResourceItem } from "@/data/mockResources";
import { useDataContext } from "@/context/DataContext";

type RootStackParamList = {
  ResourceDetail: { resourceId: string };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

function ResourceCard({ resource, onPress }: { resource: ResourceItem; onPress: () => void }) {
  return (
    <Pressable style={styles.card} onPress={onPress} testID={`resource-card-${resource.id}`}>
      <View style={styles.cardContent}>
        <View style={styles.cardText}>
          <ThemedText style={styles.cardTitle}>{resource.title}</ThemedText>
          {resource.duration ? (
            <ThemedText style={styles.cardDuration}>{resource.duration}</ThemedText>
          ) : null}
          <ThemedText style={styles.cardDescription} numberOfLines={2}>{resource.description}</ThemedText>
        </View>
        <Pressable style={styles.actionButton} onPress={onPress}>
          <ThemedText style={styles.actionButtonText}>{resource.actionLabel}</ThemedText>
        </Pressable>
      </View>
    </Pressable>
  );
}

function SkeletonCard() {
  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <View style={styles.cardText}>
          <View style={styles.skeletonLine} />
          <View style={[styles.skeletonLine, { width: "60%", marginTop: 6 }]} />
        </View>
      </View>
    </View>
  );
}

export default function ResourcesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const { resources } = useDataContext();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const articles = resources.filter((r) => r.section === "Articles");
  const audioSessions = resources.filter((r) => r.section === "Audio Sessions");
  const practices = resources.filter((r) => r.section === "Practices");

  const openResource = (resourceId: string) => {
    navigation.navigate("ResourceDetail", { resourceId });
  };

  return (
    <View style={styles.container}>
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <View style={[styles.headerRow, { paddingTop: insets.top + 8 }]}>
        <Pressable style={styles.headerIconButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={Colors.light.accent} />
        </Pressable>
        <View style={styles.headerCenter} />
        <Pressable style={styles.headerIconButton} onPress={() => navigation.navigate("Notifications" as never)} testID="button-notifications">
          <Feather name="bell" size={22} color={Colors.light.accent} />
        </Pressable>
      </View>

      <View style={styles.titleSection}>
        <ThemedText style={styles.pageTitle}>Courses & Resources</ThemedText>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ThemedText style={styles.sectionTitle}>Articles</ThemedText>
          <SkeletonCard />
          <SkeletonCard />
          <ThemedText style={[styles.sectionTitle, { marginTop: Spacing.lg }]}>Audio Sessions</ThemedText>
          <SkeletonCard />
          <SkeletonCard />
        </View>
      ) : resources.length > 0 ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Articles</ThemedText>
            {articles.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                onPress={() => openResource(resource.id)}
              />
            ))}
          </View>

          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Audio Sessions</ThemedText>
            {audioSessions.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                onPress={() => openResource(resource.id)}
              />
            ))}
          </View>

          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Practices</ThemedText>
            {practices.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                onPress={() => openResource(resource.id)}
              />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <Feather name="book" size={36} color={Colors.light.textSecondary} />
          <ThemedText style={styles.emptyText}>Nothing here yet.</ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingBottom: 8,
    backgroundColor: Colors.light.backgroundRoot,
  },
  headerIconButton: {
    padding: 8,
  },
  headerCenter: {
    flex: 1,
  },
  titleSection: {
    alignItems: "center",
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  pageTitle: {
    fontSize: 34,
    fontWeight: "600",
    color: Colors.light.accent,
    fontFamily: "ui-serif",
    letterSpacing: 0.5,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: Spacing.md,
  },
  card: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: 10,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardText: {
    flex: 1,
    marginRight: Spacing.md,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  cardDuration: {
    fontSize: 12,
    color: Colors.light.accent,
    fontWeight: "500",
    marginBottom: 2,
  },
  cardDescription: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    lineHeight: 18,
  },
  actionButton: {
    backgroundColor: Colors.light.button,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  skeletonLine: {
    height: 14,
    width: "80%",
    borderRadius: 6,
    backgroundColor: Colors.light.backgroundSecondary,
  },
});

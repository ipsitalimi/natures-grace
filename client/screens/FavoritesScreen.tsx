import React from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import AppHeader from "@/components/AppHeader";

const mockFavorites = [
  {
    id: "1",
    name: "Dr. Neelam Parwani",
    specialty: "Guided Meditation & Breathwork",
  },
  {
    id: "2",
    name: "Ananya Sharma",
    specialty: "Reiki & Energy Healing",
  },
  {
    id: "3",
    name: "Priya Kapoor",
    specialty: "Naturopathy & Holistic Wellness",
  },
  {
    id: "4",
    name: "Arjun Mehta",
    specialty: "Spiritual Counseling",
  },
];

function FavoriteCard({ item }: { item: (typeof mockFavorites)[0] }) {
  return (
    <View style={styles.card} testID={`favorite-card-${item.id}`}>
      <View style={styles.cardTop}>
        <View style={styles.cardInfo}>
          <ThemedText style={styles.name}>{item.name}</ThemedText>
          <ThemedText style={styles.specialty}>{item.specialty}</ThemedText>
        </View>
        <Feather name="heart" size={20} color="#D4534A" />
      </View>
      <Pressable style={styles.viewButton} testID={`button-view-profile-${item.id}`}>
        <ThemedText style={styles.viewButtonText}>View Profile</ThemedText>
      </Pressable>
    </View>
  );
}

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <AppHeader showBack title="Favorites" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        {mockFavorites.map((item) => (
          <FavoriteCard key={item.id} item={item} />
        ))}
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
    gap: 10,
  },
  card: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
  },
  cardInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  specialty: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  viewButton: {
    backgroundColor: `${Colors.light.accent}10`,
    borderRadius: BorderRadius.sm,
    paddingVertical: 10,
    alignItems: "center",
  },
  viewButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.accent,
  },
});

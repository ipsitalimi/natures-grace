import React, { useState } from "react";
import { View, ScrollView, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import { useDataContext } from "@/context/DataContext";
import { Practitioner } from "@/data/practitioners";

function PractitionerCard({
  practitioner,
  onDelete,
}: {
  practitioner: Practitioner;
  onDelete: () => void;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        <View style={styles.avatar}>
          <Feather name="user" size={22} color="#FFFFFF" />
        </View>
        <View style={styles.cardInfo}>
          <ThemedText style={styles.practitionerName}>{practitioner.name}</ThemedText>
          <ThemedText style={styles.practitionerCategory}>{practitioner.category}</ThemedText>
          <ThemedText style={styles.practitionerExperience}>{practitioner.experience}</ThemedText>
          <ThemedText style={styles.practitionerPrice}>Rs. {practitioner.pricePerSession}/-</ThemedText>
        </View>
      </View>
      <View style={styles.cardRight}>
        <View style={styles.ratingRow}>
          <Feather name="star" size={14} color={Colors.light.divider} />
          <ThemedText style={styles.ratingText}>{practitioner.rating}</ThemedText>
        </View>
        <Pressable
          style={styles.deleteButton}
          onPress={onDelete}
          testID={`button-delete-practitioner-${practitioner.id}`}
        >
          <Feather name="trash-2" size={16} color="#8B3A3A" />
        </Pressable>
      </View>
    </View>
  );
}

export default function AdminPractitionersScreen({
  onAddPractitioner,
  onBackToDashboard,
}: {
  onAddPractitioner: () => void;
  onBackToDashboard: () => void;
}) {
  const { practitionerCategories, deletePractitioner } = useDataContext();
  const allPractitioners = practitionerCategories.flatMap((c) => c.practitioners);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <Pressable style={styles.backButton} onPress={onBackToDashboard} testID="button-back-dashboard">
          <Feather name="arrow-left" size={20} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.sectionTitle}>Practitioners ({allPractitioners.length})</ThemedText>
        <Pressable
          style={styles.addButton}
          onPress={onAddPractitioner}
          testID="button-add-practitioner"
        >
          <Feather name="plus" size={16} color="#FFFFFF" />
          <ThemedText style={styles.addButtonText}>Add Practitioner</ThemedText>
        </Pressable>
      </View>

      {allPractitioners.map((practitioner) => (
        <PractitionerCard
          key={practitioner.id}
          practitioner={practitioner}
          onDelete={() => deletePractitioner(practitioner.id)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: Spacing.lg,
    paddingBottom: Spacing["3xl"],
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.light.cardBackground,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
    flex: 1,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.accent,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: Spacing.xs,
  },
  addButtonText: {
    fontSize: 13,
    fontFamily: "Nunito_700Bold",
    color: "#FFFFFF",
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
    flex: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.light.accent,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  cardInfo: {
    flex: 1,
  },
  practitionerName: {
    fontSize: 15,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: 2,
  },
  practitionerCategory: {
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  practitionerExperience: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  practitionerPrice: {
    fontSize: 13,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
  },
  cardRight: {
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: Spacing.sm,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
  },
  deleteButton: {
    padding: Spacing.xs,
  },
});

import React from "react";
import { View, StyleSheet, ScrollView, Pressable, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import Svg, { Path, Circle, Rect } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";

function LeafIcon({ size = 24, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3C12 3 6 7 6 13C6 17 9 20 12 21C15 20 18 17 18 13C18 7 12 3 12 3Z"
        fill={color}
        opacity={0.7}
      />
      <Path
        d="M12 21V13M12 13C10 11 8 10 6 10M12 13C14 11 16 10 18 10"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function HeartIcon({ size = 24, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 21C12 21 4 15 4 9C4 6 6.5 4 9 4C10.5 4 11.5 4.5 12 5.5C12.5 4.5 13.5 4 15 4C17.5 4 20 6 20 9C20 15 12 21 12 21Z"
        fill={color}
        opacity={0.7}
      />
    </Svg>
  );
}

function MindIcon({ size = 24, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth="1.8" fill="none" />
      <Path
        d="M12 8V12L15 15"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function StarIcon({ size = 24, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2L14.5 9H22L16 14L18 21L12 17L6 21L8 14L2 9H9.5L12 2Z"
        fill={color}
        opacity={0.7}
      />
    </Svg>
  );
}

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
}

function CategoryCard({ icon, title, description, buttonText }: CategoryCardProps) {
  return (
    <View style={styles.categoryCard}>
      <View style={styles.categoryIconContainer}>
        {icon}
      </View>
      <ThemedText style={styles.categoryTitle}>{title}</ThemedText>
      <ThemedText style={styles.categoryDescription}>{description}</ThemedText>
      <Pressable style={styles.categoryButton}>
        <ThemedText style={styles.categoryButtonText}>{buttonText}</ThemedText>
        <Feather name="chevron-right" size={12} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

interface PractitionerCardProps {
  name: string;
  specialty: string;
  rating: string;
}

function PractitionerCard({ name, specialty, rating }: PractitionerCardProps) {
  return (
    <View style={styles.practitionerCard}>
      <View style={styles.practitionerImagePlaceholder}>
        <Feather name="user" size={40} color={Colors.light.divider} />
      </View>
      <View style={styles.practitionerInfo}>
        <ThemedText style={styles.practitionerName}>{name}</ThemedText>
        <ThemedText style={styles.practitionerSpecialty}>{specialty}</ThemedText>
        <View style={styles.ratingContainer}>
          <Feather name="star" size={14} color={Colors.light.accent} />
          <ThemedText style={styles.ratingText}>{rating}</ThemedText>
        </View>
      </View>
    </View>
  );
}

export default function WellnessScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: tabBarHeight + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText style={styles.title}>Wellness</ThemedText>
        <ThemedText style={styles.subtitle}>
          What kind of support feels right for you today?
        </ThemedText>

        <View style={styles.featuredCard}>
          <ThemedText style={styles.featuredQuestion}>Feeling overwhelmed?</ThemedText>
          <ThemedText style={styles.featuredText}>
            Start with something grounding.
          </ThemedText>
          <Pressable style={styles.guideButton}>
            <ThemedText style={styles.guideButtonText}>Guide Me</ThemedText>
            <Feather name="chevron-right" size={14} color="#FFFFFF" />
          </Pressable>
        </View>

        <View style={styles.categoriesGrid}>
          <View style={styles.categoriesRow}>
            <CategoryCard
              icon={<LeafIcon size={32} color={Colors.light.accent} />}
              title="Healings"
              description="Restorative energy-based sessions for grounding and balance."
              buttonText="Explore"
            />
            <CategoryCard
              icon={<HeartIcon size={32} color={Colors.light.accent} />}
              title="Counseling"
              description="Supportive conversations when emotions feel tangled."
              buttonText="Find Help"
            />
          </View>
          <View style={styles.categoriesRow}>
            <CategoryCard
              icon={<MindIcon size={32} color={Colors.light.accent} />}
              title="Therapies"
              description="Holistic body-mind alignment and lifestyle guidance."
              buttonText="View All"
            />
            <CategoryCard
              icon={<StarIcon size={32} color={Colors.light.accent} />}
              title="Guidance"
              description="Insight-focused sessions for perspective and clarity."
              buttonText="Seek Now"
            />
          </View>
        </View>

        <View style={styles.helpSection}>
          <ThemedText style={styles.helpText}>
            You don't have to know exactly what you need.
          </ThemedText>
          <View style={styles.helpButtonsRow}>
            <Pressable style={styles.helpButton}>
              <ThemedText style={styles.helpButtonText}>Talk to an Expert</ThemedText>
              <Feather name="chevron-right" size={14} color={Colors.light.accent} />
            </Pressable>
            <Pressable style={styles.helpButton}>
              <ThemedText style={styles.helpButtonText}>Start Breathwork</ThemedText>
              <Feather name="chevron-right" size={14} color={Colors.light.accent} />
            </Pressable>
          </View>
        </View>

        <View style={styles.recommendedSection}>
          <ThemedText style={styles.sectionTitle}>Recommended for You</ThemedText>
          <View style={styles.practitionersRow}>
            <PractitionerCard
              name="Ms Neelam"
              specialty="Reiki Practitioner"
              rating="4.9"
            />
            <PractitionerCard
              name="Dr. Maya"
              specialty="Holistic Counselor"
              rating="4.8"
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
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.light.accent,
    marginBottom: Spacing.xs,
    fontFamily: "ui-serif",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  featuredCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: Spacing.xl,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featuredQuestion: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 6,
    fontFamily: "ui-serif",
  },
  featuredText: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    marginBottom: 16,
    textAlign: "center",
  },
  guideButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  guideButtonText: {
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "600",
    marginRight: 6,
  },
  categoriesGrid: {
    marginBottom: Spacing.xl,
  },
  categoriesRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  categoryCard: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  categoryIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: Colors.light.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 6,
    textAlign: "center",
  },
  categoryDescription: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: 10,
    lineHeight: 15,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  categoryButtonText: {
    fontSize: 11,
    color: "#FFFFFF",
    fontWeight: "500",
    marginRight: 4,
  },
  helpSection: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  helpText: {
    fontSize: 15,
    color: Colors.light.text,
    textAlign: "center",
    marginBottom: 14,
    fontFamily: "ui-serif",
    fontStyle: "italic",
  },
  helpButtonsRow: {
    flexDirection: "row",
    gap: 12,
  },
  helpButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.light.divider,
  },
  helpButtonText: {
    fontSize: 13,
    color: Colors.light.text,
    fontWeight: "500",
    marginRight: 6,
  },
  recommendedSection: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 14,
    textAlign: "center",
  },
  practitionersRow: {
    flexDirection: "row",
    gap: 12,
  },
  practitionerCard: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  practitionerImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.light.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  practitionerInfo: {
    alignItems: "center",
  },
  practitionerName: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  practitionerSpecialty: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: Colors.light.text,
    fontWeight: "500",
  },
});

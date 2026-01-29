import React from "react";
import { View, StyleSheet, ScrollView, Pressable, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Svg, { Path } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import { getPractitionerById } from "@/data/practitioners";

type RootStackParamList = {
  PractitionerProfile: { practitionerId: string };
  Placeholder: { title: string };
};

type PractitionerProfileRouteProp = RouteProp<RootStackParamList, "PractitionerProfile">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

function StarFilled({ size = 16, color = "#E5A93B" }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M12 2L14.5 9H22L16 14L18 21L12 17L6 21L8 14L2 9H9.5L12 2Z" />
    </Svg>
  );
}

export default function PractitionerProfileScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<PractitionerProfileRouteProp>();
  const { practitionerId } = route.params;

  const practitioner = getPractitionerById(practitionerId);

  if (!practitioner) {
    return (
      <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
        <ThemedText style={styles.errorText}>Practitioner not found</ThemedText>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.headerTitle}>Profile</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileSection}>
          <Image
            source={{ uri: practitioner.photo }}
            style={styles.photo}
            resizeMode="cover"
          />
          <ThemedText style={styles.name}>{practitioner.name}</ThemedText>
          <ThemedText style={styles.category}>{practitioner.category}</ThemedText>

          <View style={styles.ratingRow}>
            <StarFilled size={18} />
            <ThemedText style={styles.rating}>{practitioner.rating.toFixed(1)}</ThemedText>
            <ThemedText style={styles.reviewCount}>({practitioner.reviewCount} reviews)</ThemedText>
          </View>
        </View>

        <View style={styles.card}>
          <ThemedText style={styles.sectionTitle}>About</ThemedText>
          <ThemedText style={styles.bio}>{practitioner.bio}</ThemedText>
        </View>

        <View style={styles.card}>
          <ThemedText style={styles.sectionTitle}>Experience</ThemedText>
          <ThemedText style={styles.experience}>{practitioner.experience}</ThemedText>
        </View>

        <View style={styles.card}>
          <ThemedText style={styles.sectionTitle}>Certifications</ThemedText>
          {practitioner.certifications.map((cert, index) => (
            <View key={index} style={styles.certRow}>
              <View style={styles.certBullet} />
              <ThemedText style={styles.certText}>{cert}</ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Feather name="calendar" size={16} color={Colors.light.textSecondary} />
            <ThemedText style={styles.detailLabel}>Availability:</ThemedText>
            <ThemedText style={styles.detailValue}>{practitioner.availability}</ThemedText>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + Spacing.md }]}>
        <View style={styles.priceContainer}>
          <ThemedText style={styles.priceLabel}>Per Session</ThemedText>
          <ThemedText style={styles.priceValue}>₹{practitioner.pricePerSession}</ThemedText>
        </View>
        <Pressable
          style={styles.bookButton}
          onPress={() => navigation.navigate("Placeholder", { title: "Book Session" })}
        >
          <ThemedText style={styles.bookButtonText}>Book Session</ThemedText>
          <Feather name="chevron-right" size={16} color="#FFFFFF" />
        </Pressable>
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
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
  },
  placeholder: {
    width: 34,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.light.backgroundSecondary,
    marginBottom: Spacing.md,
  },
  name: {
    fontSize: 22,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 4,
  },
  category: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.sm,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginLeft: 6,
  },
  reviewCount: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginLeft: 4,
  },
  card: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: Spacing.sm,
  },
  bio: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 21,
  },
  experience: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 21,
  },
  certRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  certBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.light.accent,
    marginRight: Spacing.sm,
  },
  certText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginLeft: Spacing.sm,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.text,
    marginLeft: 4,
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    backgroundColor: Colors.light.cardBackground,
    borderTopWidth: 1,
    borderTopColor: Colors.light.divider,
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  priceValue: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.light.accent,
  },
  bookButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.sm,
    paddingVertical: 14,
    paddingHorizontal: 24,
    gap: 6,
  },
  bookButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  errorText: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginTop: 100,
  },
});

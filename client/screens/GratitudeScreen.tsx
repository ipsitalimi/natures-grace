import React, { useState } from "react";
import { View, StyleSheet, Pressable, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Svg, { Path } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing } from "@/constants/theme";

type RootStackParamList = {
  AddGratitude: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

function HeartIcon({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 21C12 21 3 13.5 3 8.5C3 5.42 5.42 3 8.5 3C10.24 3 11.91 3.81 12 5.08C12.09 3.81 13.76 3 15.5 3C18.58 3 21 5.42 21 8.5C21 13.5 12 21 12 21Z"
        fill={color}
        opacity={0.2}
      />
      <Path
        d="M12 21C12 21 3 13.5 3 8.5C3 5.42 5.42 3 8.5 3C10.24 3 11.91 3.81 12 5.08C12.09 3.81 13.76 3 15.5 3C18.58 3 21 5.42 21 8.5C21 13.5 12 21 12 21Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const initialGratitudes = [
  { id: "1", text: "The warm sunshine on my morning walk", date: "Today" },
  { id: "2", text: "A good conversation with a friend", date: "Yesterday" },
  { id: "3", text: "Finding peace in a quiet moment", date: "Jan 27" },
  { id: "4", text: "A delicious home-cooked meal", date: "Jan 25" },
  { id: "5", text: "The sound of rain on the window", date: "Jan 23" },
];

interface GratitudeItemProps {
  text: string;
  date: string;
}

function GratitudeItem({ text, date }: GratitudeItemProps) {
  return (
    <View style={styles.gratitudeItem}>
      <View style={styles.heartContainer}>
        <HeartIcon size={18} color={Colors.light.accent} />
      </View>
      <View style={styles.gratitudeContent}>
        <ThemedText style={styles.gratitudeText}>{text}</ThemedText>
        <ThemedText style={styles.gratitudeDate}>{date}</ThemedText>
      </View>
    </View>
  );
}

export default function GratitudeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const [gratitudes] = useState(initialGratitudes);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.headerTitle}>Gratitude Log</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.introCard}>
          <HeartIcon size={24} color={Colors.light.accent} />
          <ThemedText style={styles.introText}>
            Taking time to appreciate the little things can transform your perspective.
          </ThemedText>
        </View>

        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Things you're thankful for</ThemedText>
          <ThemedText style={styles.countBadge}>{gratitudes.length}</ThemedText>
        </View>

        {gratitudes.map((item) => (
          <GratitudeItem key={item.id} text={item.text} date={item.date} />
        ))}

        <Pressable
          style={styles.addButton}
          onPress={() => navigation.navigate("AddGratitude")}
        >
          <Feather name="plus" size={20} color="#FFFFFF" />
          <ThemedText style={styles.addButtonText}>Add Gratitude</ThemedText>
        </Pressable>
      </ScrollView>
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
    width: 36,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  introCard: {
    backgroundColor: `${Colors.light.accent}10`,
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: Spacing.lg,
  },
  introText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.light.text,
    fontStyle: "italic",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
  countBadge: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.accent,
  },
  gratitudeItem: {
    flexDirection: "row",
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  heartContainer: {
    marginRight: 12,
    marginTop: 2,
  },
  gratitudeContent: {
    flex: 1,
  },
  gratitudeText: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.light.text,
    marginBottom: 4,
  },
  gratitudeDate: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: Spacing.md,
    gap: 8,
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});

import React from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import AppHeader from "@/components/AppHeader";

type RootStackParamList = {
  Help: undefined;
  Contact: undefined;
  About: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const supportItems = [
  {
    id: "1",
    icon: "help-circle" as const,
    title: "Help Center",
    description: "Find answers to common questions",
    screen: "Help" as const,
  },
  {
    id: "2",
    icon: "mail" as const,
    title: "Contact Us",
    description: "Reach out to our support team",
    screen: "Contact" as const,
  },
  {
    id: "3",
    icon: "info" as const,
    title: "About Nature's Grace",
    description: "Learn about our mission and values",
    screen: "About" as const,
  },
];

export default function SupportScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <AppHeader showBack title="Support" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        {supportItems.map((item) => (
          <Pressable
            key={item.id}
            style={styles.card}
            onPress={() => navigation.navigate(item.screen)}
            testID={`button-support-${item.id}`}
          >
            <View style={styles.cardIcon}>
              <Feather name={item.icon} size={22} color={Colors.light.accent} />
            </View>
            <View style={styles.cardContent}>
              <ThemedText style={styles.cardTitle}>{item.title}</ThemedText>
              <ThemedText style={styles.cardDescription}>{item.description}</ThemedText>
            </View>
            <Feather name="chevron-right" size={18} color={Colors.light.textSecondary} />
          </Pressable>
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
    flexDirection: "row",
    alignItems: "center",
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${Colors.light.accent}10`,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  cardDescription: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
});

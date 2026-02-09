import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable, Image } from "react-native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CompositeNavigationProp } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import Svg, { Path, Circle, Rect } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import ProfileDrawer from "@/components/ProfileDrawer";

type WellnessStackParamList = {
  CategoryDetail: { categoryId: string };
  Placeholder: { title: string };
};

type MainTabParamList = {
  HomeTab: undefined;
  WellnessTab: undefined;
};

type WellnessNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<WellnessStackParamList>,
  BottomTabNavigationProp<MainTabParamList>
>;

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

function CoinIcon({ size = 24, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" fill="none" />
      <Path
        d="M12 7V17M9 9.5C9 8.5 10 8 12 8C14 8 15 8.8 15 10C15 11.2 14 11.5 12 12C10 12.5 9 13 9 14C9 15.2 10 16 12 16C14 16 15 15.5 15 14.5"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
  onPress: () => void;
}

function CategoryCard({ icon, title, description, buttonText, onPress }: CategoryCardProps) {
  return (
    <View style={styles.categoryCard}>
      <View style={styles.categoryIconContainer}>
        {icon}
      </View>
      <ThemedText style={styles.categoryTitle}>{title}</ThemedText>
      <ThemedText style={styles.categoryDescription}>{description}</ThemedText>
      <Pressable style={styles.categoryButton} onPress={onPress}>
        <ThemedText style={styles.categoryButtonText}>{buttonText}</ThemedText>
        <Feather name="chevron-right" size={12} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

export default function WellnessScreen() {
  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<WellnessNavigationProp>();
  const [drawerVisible, setDrawerVisible] = useState(false);

  const navigateToCategory = (categoryId: string) => {
    navigation.navigate("CategoryDetail", { categoryId });
  };

  const goBackToHome = () => {
    navigation.navigate("HomeTab");
  };

  return (
    <View style={styles.container}>
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <View style={[styles.headerRow, { paddingTop: insets.top + 8 }]}>
        <Pressable style={styles.headerIconButton} onPress={goBackToHome} testID="button-back-home">
          <Feather name="arrow-left" size={22} color={Colors.light.accent} />
        </Pressable>
        <View style={styles.headerCenter} />
        <Pressable style={styles.headerIconButton} onPress={() => navigation.navigate("Notifications" as never)} testID="button-notifications">
          <Feather name="bell" size={22} color={Colors.light.accent} />
        </Pressable>
      </View>
      
      <View style={styles.content}>
        <View style={styles.titleSection}>
          <ThemedText style={styles.title}>Wellness</ThemedText>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: tabBarHeight + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText style={styles.subtitle}>
          What kind of support feels right for you today?
        </ThemedText>

        <ThemedText style={styles.servicesSubtitle}>Explore Our Services</ThemedText>

        <View style={styles.categoriesGrid}>
          <View style={styles.categoriesRow}>
            <CategoryCard
              icon={<StarIcon size={32} color={Colors.light.accent} />}
              title="Spiritual Guidance"
              description="Tarot readings and intuitive insights"
              buttonText="Seek Now"
              onPress={() => navigateToCategory("spiritual-guidance")}
            />
            <CategoryCard
              icon={<HeartIcon size={32} color={Colors.light.accent} />}
              title="Counseling"
              description="Emotional and spiritual support"
              buttonText="Find Help"
              onPress={() => navigateToCategory("counseling")}
            />
          </View>
          <View style={styles.categoriesRow}>
            <CategoryCard
              icon={<MindIcon size={32} color={Colors.light.accent} />}
              title="Therapies"
              description="Naturopathy and holistic treatments"
              buttonText="View All"
              onPress={() => navigateToCategory("therapies")}
            />
            <CategoryCard
              icon={<CoinIcon size={32} color={Colors.light.accent} />}
              title="Financial Guidance"
              description="Mindful money management and planning"
              buttonText="Get Advice"
              onPress={() => navigateToCategory("financial-guidance")}
            />
          </View>
          <View style={styles.categoriesRow}>
            <CategoryCard
              icon={<LeafIcon size={32} color={Colors.light.accent} />}
              title="Healings"
              description="Reiki, Chakra Healing, and energy balancing"
              buttonText="Explore"
              onPress={() => navigateToCategory("healings")}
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
  content: {
    paddingHorizontal: Spacing.lg,
  },
  titleSection: {
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  title: {
    fontSize: 34,
    fontWeight: "600",
    color: Colors.light.accent,
    fontFamily: "ui-serif",
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: 20,
  },
  servicesSubtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    textAlign: "center",
    marginBottom: 14,
  },
  categoriesGrid: {
    marginBottom: 14,
  },
  categoriesRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  categoryCard: {
    flex: 1,
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  categoryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.light.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 4,
    textAlign: "center",
  },
  categoryDescription: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: 8,
    lineHeight: 15,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: 10,
    paddingVertical: 7,
    width: "100%",
    gap: 4,
  },
  categoryButtonText: {
    fontSize: 12,
    color: "#FFFFFF",
    fontWeight: "500",
  },
});

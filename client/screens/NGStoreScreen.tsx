import React from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Svg, { Path, Circle, Rect } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import AppHeader from "@/components/AppHeader";
import { storeCategories, StoreCategory } from "@/data/storeProducts";

type StoreStackParamList = {
  StoreCategoryProducts: { categoryId: string };
};

type NavigationProp = NativeStackNavigationProp<StoreStackParamList>;

function getCategoryIcon(icon: string, size: number, color: string) {
  switch (icon) {
    case "star":
      return <Feather name="star" size={size} color={color} />;
    case "sun":
      return <Feather name="sun" size={size} color={color} />;
    case "heart":
      return <Feather name="heart" size={size} color={color} />;
    case "home":
      return <Feather name="home" size={size} color={color} />;
    case "zap":
      return <Feather name="zap" size={size} color={color} />;
    case "activity":
      return <Feather name="activity" size={size} color={color} />;
    default:
      return <Feather name="circle" size={size} color={color} />;
  }
}

interface CategoryCardProps {
  category: StoreCategory;
  onPress: () => void;
}

function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.categoryCard,
        pressed && styles.categoryCardPressed,
      ]}
      onPress={onPress}
      testID={`card-category-${category.id}`}
    >
      <View style={styles.categoryIconContainer}>
        {getCategoryIcon(category.icon, 26, Colors.light.accent)}
      </View>
      <ThemedText style={styles.categoryName}>{category.name}</ThemedText>
      <ThemedText style={styles.categoryDescription}>
        {category.description}
      </ThemedText>
    </Pressable>
  );
}

export default function NGStoreScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <AppHeader showBack title="NG Store" />

      <View style={styles.titleSection}>
        <ThemedText style={styles.title}>NG Store</ThemedText>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + Spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText style={styles.subtitle}>
          Your Holistic Sanctuary, All in One App
        </ThemedText>
        <ThemedText style={styles.introBody}>
          We believe true health is a harmony of the physical, mental, and
          emotional. Explore our community-vetted products designed to support
          your daily rituals and wellbeing.
        </ThemedText>

        <View style={styles.divider} />

        <View style={styles.categoriesGrid}>
          {storeCategories.map((category, index) => {
            const isLeft = index % 2 === 0;
            const isLast =
              index === storeCategories.length - 1 &&
              storeCategories.length % 2 !== 0;

            return (
              <View
                key={category.id}
                style={[
                  styles.categoryCardWrapper,
                  isLeft ? styles.categoryCardLeft : styles.categoryCardRight,
                  isLast ? styles.categoryCardFull : null,
                ]}
              >
                <CategoryCard
                  category={category}
                  onPress={() =>
                    navigation.navigate("StoreCategoryProducts", {
                      categoryId: category.id,
                    })
                  }
                />
              </View>
            );
          })}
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
  titleSection: {
    alignItems: "center",
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  title: {
    fontSize: 34,
    fontWeight: "600",
    color: Colors.light.accent,
    fontFamily: "ui-serif",
    letterSpacing: 0.5,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  introBody: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: Colors.light.divider,
    alignSelf: "center",
    marginBottom: Spacing.xl,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
  },
  categoryCardWrapper: {
    width: "50%",
    paddingHorizontal: 6,
    marginBottom: 12,
  },
  categoryCardLeft: {},
  categoryCardRight: {},
  categoryCardFull: {
    width: "50%",
  },
  categoryCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    alignItems: "center",
    minHeight: 140,
    justifyContent: "center",
  },
  categoryCardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  categoryIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.light.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.text,
    textAlign: "center",
    marginBottom: 4,
    lineHeight: 17,
  },
  categoryDescription: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    textAlign: "center",
    lineHeight: 15,
  },
});

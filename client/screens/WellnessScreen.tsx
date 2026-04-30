import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView, Pressable, Image, ActivityIndicator, ImageSourcePropType } from "react-native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CompositeNavigationProp } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import ProfileDrawer from "@/components/ProfileDrawer";
import { useDataContext } from "@/context/DataContext";

import healingsIcon from "../../assets/images/icons/healings-icon.png";
import therapiesIcon from "../../assets/images/icons/therapies-icon.png";
import spiritualIcon from "../../assets/images/icons/spiritual-icon.png";
import counselingIcon from "../../assets/images/icons/counseling-icon.png";
import financialIcon from "../../assets/images/icons/financial-icon.png";
import nutritionIcon from "../../assets/images/icons/nutrition-icon.png";

const ICON_MAP: Record<string, ImageSourcePropType> = {
  healings: healingsIcon,
  therapies: therapiesIcon,
  spiritual_guidance: spiritualIcon,
  counseling: counselingIcon,
  financial_guidance: financialIcon,
  "nutrition-diet": nutritionIcon,
  diet_nutrition: nutritionIcon,
  "animal-healing": healingsIcon,
};

const BUTTON_TEXT_MAP: Record<string, string> = {
  healings: "Explore",
  spiritual_guidance: "Seek Now",
  counseling: "Find Help",
  therapies: "View All",
  financial_guidance: "Get Advice",
  "nutrition-diet": "Learn More",
  diet_nutrition: "Learn More",
  "animal-healing": "Explore",
};

interface FirestoreCategory {
  id: string;
  name: string;
  subtitle?: string;
  description?: string;
  order?: number;
}

type WellnessStackParamList = {
  Subcategory: { categoryId: string };
  CategoryDetail: { categoryId: string; subcategoryName: string };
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

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  onPress: () => void;
}

function CategoryCard({ icon, title, subtitle, description, buttonText, onPress }: CategoryCardProps) {
  return (
    <View style={styles.categoryCard}>
      <View style={styles.categoryIconContainer}>
        {icon}
      </View>
      <ThemedText style={styles.categoryTitle}>{title}</ThemedText>
      <ThemedText style={styles.categorySubtitleText}>{subtitle}</ThemedText>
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
  const [firestoreCategories, setFirestoreCategories] = useState<FirestoreCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const { practitionerCategories } = useDataContext();

  useEffect(() => {
    getDocs(collection(db, "categories"))
      .then((snapshot) => {
        const docs: FirestoreCategory[] = [];
        snapshot.forEach((doc) => {
          docs.push({ id: doc.id, ...doc.data() } as FirestoreCategory);
        });
        docs.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        setFirestoreCategories(docs);
      })
      .catch((err) => {
        console.error("[Wellness] Failed to fetch categories:", err?.message || err);
      })
      .finally(() => setLoading(false));
  }, []);

  const categories: FirestoreCategory[] = React.useMemo(() => {
    const firestoreIds = new Set(firestoreCategories.map((c) => c.id));
    const localOnly = practitionerCategories
      .filter((c) => !firestoreIds.has(c.id))
      .map((c) => ({
        id: c.id,
        name: c.name,
        subtitle: c.subtitle,
        description: c.description,
        order: 99,
      }));
    return [...firestoreCategories, ...localOnly];
  }, [firestoreCategories, practitionerCategories]);

  const navigateToCategory = (categoryId: string) => {
    navigation.navigate("Subcategory", { categoryId });
  };

  const goBackToHome = () => {
    navigation.navigate("HomeTab");
  };

  const renderCategoryRows = () => {
    const rows: FirestoreCategory[][] = [];
    for (let i = 0; i < categories.length; i += 2) {
      rows.push(categories.slice(i, i + 2));
    }
    return rows.map((row, rowIndex) => (
      <View key={rowIndex} style={styles.categoriesRow}>
        {row.map((cat) => (
          <CategoryCard
            key={cat.id}
            icon={
              <Image
                source={ICON_MAP[cat.id] || healingsIcon}
                style={styles.categoryIconImage}
                resizeMode="contain"
              />
            }
            title={cat.name}
            subtitle={cat.subtitle || cat.description || ""}
            description={cat.description || ""}
            buttonText={BUTTON_TEXT_MAP[cat.id] || "Explore"}
            onPress={() => navigateToCategory(cat.id)}
          />
        ))}
        {row.length === 1 ? <View style={{ flex: 1 }} /> : null}
      </View>
    ));
  };

  return (
    <View style={styles.container}>
      <ProfileDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <View style={[styles.headerRow, { paddingTop: 8 }]}>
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

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.light.accent} />
          </View>
        ) : (
          <View style={styles.categoriesGrid}>
            {renderCategoryRows()}
          </View>
        )}

        <Pressable
          style={styles.becomePractitionerButton}
          onPress={() => navigation.navigate("PractitionerApplication" as never)}
          testID="button-become-practitioner"
        >
          <Feather name="briefcase" size={16} color={Colors.light.accent} />
          <ThemedText style={styles.becomePractitionerText}>Become a Practitioner</ThemedText>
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
    color: Colors.light.textMuted,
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
  loadingContainer: {
    paddingVertical: 40,
    alignItems: "center",
    justifyContent: "center",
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
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    overflow: "hidden",
  },
  categoryIconImage: {
    width: 58,
    height: 58,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 2,
    textAlign: "center",
  },
  categorySubtitleText: {
    fontSize: 10,
    color: Colors.light.textMuted,
    textAlign: "center",
    marginBottom: 6,
    fontFamily: "Nunito_400Regular",
    lineHeight: 13,
  },
  categoryDescription: {
    fontSize: 11,
    color: Colors.light.textMuted,
    textAlign: "center",
    marginBottom: 8,
    lineHeight: 15,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.button,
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
  becomePractitionerButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    borderWidth: 1,
    borderColor: Colors.light.accent,
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  becomePractitionerText: {
    fontSize: 14,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
  },
});

import React, { useState, useRef } from "react";
import { View, StyleSheet, ScrollView, Pressable, Modal, LayoutChangeEvent } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import AppHeader from "@/components/AppHeader";
import { storeCategories, StoreCategory, StoreProduct } from "@/data/storeProducts";

type StoreParamList = {
  StoreProductDetail: { productId: string };
};

type NavigationProp = NativeStackNavigationProp<StoreParamList>;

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

interface ProductCardProps {
  product: StoreProduct;
  onPress: () => void;
}

function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <View style={styles.productCard} testID={`card-product-${product.id}`}>
      <View style={styles.productImagePlaceholder}>
        <View style={styles.placeholderCircle} />
      </View>
      <View style={styles.productInfo}>
        <ThemedText style={styles.productName}>{product.name}</ThemedText>
        <ThemedText style={styles.productDescription} numberOfLines={2}>
          {product.description}
        </ThemedText>
        <View style={styles.productFooter}>
          <ThemedText style={styles.productPrice}>
            ${product.price.toFixed(2)}
          </ThemedText>
          <Pressable
            style={({ pressed }) => [
              styles.viewButton,
              pressed && styles.viewButtonPressed,
            ]}
            onPress={onPress}
            testID={`button-view-${product.id}`}
          >
            <ThemedText style={styles.viewButtonText}>View</ThemedText>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default function NGStoreScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const scrollRef = useRef<ScrollView>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [sectionOffsets, setSectionOffsets] = useState<Record<string, number>>({});

  const handleSectionLayout = (categoryId: string) => (event: LayoutChangeEvent) => {
    const { y } = event.nativeEvent.layout;
    setSectionOffsets((prev) => ({ ...prev, [categoryId]: y }));
  };

  const scrollToCategory = (categoryId: string) => {
    setMenuVisible(false);
    const offset = sectionOffsets[categoryId];
    if (offset !== undefined && scrollRef.current) {
      scrollRef.current.scrollTo({ y: offset, animated: true });
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader showBack />

      <View style={styles.titleRow}>
        <View style={styles.titleRowSpacer} />
        <ThemedText style={styles.title}>NG Store</ThemedText>
        <View style={styles.titleRowRight}>
          <Pressable
            style={styles.menuButton}
            onPress={() => setMenuVisible(true)}
            testID="button-store-menu"
          >
            <Feather name="menu" size={22} color={Colors.light.accent} />
          </Pressable>
        </View>
      </View>

      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable style={styles.menuOverlay} onPress={() => setMenuVisible(false)}>
          <View style={[styles.menuDropdown, { marginTop: insets.top + 90 }]}>
            <ThemedText style={styles.menuTitle}>Jump to Category</ThemedText>
            {storeCategories.map((category) => (
              <Pressable
                key={category.id}
                style={({ pressed }) => [
                  styles.menuItem,
                  pressed && styles.menuItemPressed,
                ]}
                onPress={() => scrollToCategory(category.id)}
                testID={`menu-item-${category.id}`}
              >
                <View style={styles.menuItemIcon}>
                  {getCategoryIcon(category.icon, 16, Colors.light.accent)}
                </View>
                <ThemedText style={styles.menuItemText}>{category.name}</ThemedText>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>

      <ScrollView
        ref={scrollRef}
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

        {storeCategories.map((category) => (
          <View
            key={category.id}
            style={styles.categorySection}
            onLayout={handleSectionLayout(category.id)}
          >
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                {getCategoryIcon(category.icon, 18, Colors.light.accent)}
              </View>
              <View style={styles.sectionHeaderText}>
                <ThemedText style={styles.sectionTitle}>{category.name}</ThemedText>
                <ThemedText style={styles.sectionDescription}>
                  {category.description}
                </ThemedText>
              </View>
            </View>

            {category.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPress={() =>
                  navigation.navigate("StoreProductDetail", {
                    productId: product.id,
                  })
                }
              />
            ))}
          </View>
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
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  titleRowSpacer: {
    width: 40,
  },
  title: {
    flex: 1,
    fontSize: 34,
    fontWeight: "600",
    color: Colors.light.accent,
    fontFamily: "ui-serif",
    letterSpacing: 0.5,
    textAlign: "center",
  },
  titleRowRight: {
    width: 40,
    alignItems: "flex-end",
  },
  menuButton: {
    padding: 6,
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
    marginBottom: Spacing["2xl"],
  },
  menuOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  menuDropdown: {
    marginHorizontal: Spacing.xl,
    backgroundColor: Colors.light.backgroundDefault,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.textSecondary,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.sm,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.xs,
  },
  menuItemPressed: {
    backgroundColor: Colors.light.backgroundSecondary,
  },
  menuItemIcon: {
    width: 28,
    alignItems: "center",
    marginRight: Spacing.md,
  },
  menuItemText: {
    fontSize: 15,
    color: Colors.light.text,
    flex: 1,
  },
  categorySection: {
    marginBottom: Spacing["2xl"],
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  sectionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  sectionHeaderText: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  sectionDescription: {
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  productCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    overflow: "hidden",
  },
  productImagePlaceholder: {
    height: 140,
    backgroundColor: Colors.light.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.light.accent,
    opacity: 0.08,
  },
  productInfo: {
    padding: Spacing.lg,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    lineHeight: 19,
    marginBottom: Spacing.md,
  },
  productFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  productPrice: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.light.accent,
  },
  viewButton: {
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.xs,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  viewButtonPressed: {
    opacity: 0.85,
  },
  viewButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});

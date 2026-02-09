import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import AppHeader from "@/components/AppHeader";
import { getProductById } from "@/data/storeProducts";

export default function StoreProductDetailScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<{ StoreProductDetail: { productId: string } }>>();
  const { productId } = route.params;
  const product = getProductById(productId);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleAddToCart = () => {
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 2000);
  };

  if (!product) {
    return (
      <View style={styles.container}>
        <AppHeader showBack title="Product" />
        <View style={styles.emptyState}>
          <ThemedText style={styles.emptyText}>Product not found</ThemedText>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader showBack title="Product" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + Spacing["3xl"] },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imagePlaceholder}>
          <View style={styles.imageInnerCircle} />
        </View>

        <View style={styles.detailSection}>
          <ThemedText style={styles.categoryLabel}>{product.category}</ThemedText>
          <ThemedText style={styles.productName}>{product.name}</ThemedText>
          <ThemedText style={styles.productPrice}>
            ${product.price.toFixed(2)}
          </ThemedText>

          <View style={styles.divider} />

          <ThemedText style={styles.sectionTitle}>About this product</ThemedText>
          <ThemedText style={styles.productDescription}>
            {product.description}
          </ThemedText>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + Spacing.md }]}>
        {showConfirmation ? (
          <View style={styles.confirmationBar} testID="text-added-to-cart">
            <ThemedText style={styles.confirmationText}>Added to cart</ThemedText>
          </View>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.addToCartButton,
              pressed && styles.addToCartButtonPressed,
            ]}
            onPress={handleAddToCart}
            testID="button-add-to-cart"
          >
            <ThemedText style={styles.addToCartText}>Add to Cart</ThemedText>
          </Pressable>
        )}
      </View>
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
    paddingTop: 0,
  },
  imagePlaceholder: {
    height: 260,
    backgroundColor: Colors.light.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  imageInnerCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.light.accent,
    opacity: 0.1,
  },
  detailSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: Colors.light.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
  },
  productName: {
    fontSize: 34,
    fontWeight: "600",
    color: Colors.light.accent,
    fontFamily: "ui-serif",
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
  },
  productPrice: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.light.accent,
    marginBottom: Spacing.lg,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.divider,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: Spacing.sm,
  },
  productDescription: {
    fontSize: 15,
    lineHeight: 24,
    color: Colors.light.textSecondary,
  },
  bottomBar: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    backgroundColor: Colors.light.backgroundRoot,
    borderTopWidth: 1,
    borderTopColor: Colors.light.divider,
  },
  addToCartButton: {
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.sm,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  addToCartButtonPressed: {
    opacity: 0.85,
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  confirmationBar: {
    backgroundColor: Colors.light.backgroundSecondary,
    borderRadius: BorderRadius.sm,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmationText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.light.accent,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.xl,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
});

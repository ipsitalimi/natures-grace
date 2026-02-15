import React, { useState } from "react";
import { View, ScrollView, StyleSheet, Pressable, TextInput } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import { adminProducts, type AdminProduct } from "@/data/adminMockData";

function ProductCard({ product, onEdit }: { product: AdminProduct; onEdit: () => void }) {
  return (
    <View style={styles.productCard}>
      <View style={styles.imagePlaceholder}>
        <Feather name="package" size={28} color={Colors.light.textSecondary} />
      </View>
      <ThemedText style={styles.productName} numberOfLines={1}>{product.name}</ThemedText>
      <ThemedText style={styles.productCategory}>{product.category}</ThemedText>
      <ThemedText style={styles.productPrice}>${product.price.toFixed(2)}</ThemedText>
      <ThemedText style={styles.productDescription} numberOfLines={2}>{product.description}</ThemedText>
      <Pressable
        style={styles.editCardButton}
        onPress={onEdit}
        testID={`button-edit-product-${product.id}`}
      >
        <Feather name="edit-2" size={14} color={Colors.light.textSecondary} />
        <ThemedText style={styles.editCardButtonText}>Edit</ThemedText>
      </Pressable>
    </View>
  );
}

export default function AdminStoreScreen() {
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleEditProduct = (product: AdminProduct) => {
    setEditName(product.name);
    setEditDescription(product.description);
    setEditPrice(product.price.toString());
    setEditCategory(product.category);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <ThemedText style={styles.sectionTitle}>Store Management</ThemedText>
        <Pressable style={styles.addButton} testID="button-add-product">
          <Feather name="plus" size={16} color="#FFFFFF" />
          <ThemedText style={styles.addButtonText}>Add Product</ThemedText>
        </Pressable>
      </View>

      <View style={styles.productGrid}>
        {adminProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={() => handleEditProduct(product)}
          />
        ))}
      </View>

      <ThemedText style={styles.subSectionTitle}>Edit Product</ThemedText>
      <View style={styles.formCard}>
        <View style={styles.formImagePlaceholder}>
          <Feather name="image" size={32} color={Colors.light.textSecondary} />
          <ThemedText style={styles.formImageText}>Product Image</ThemedText>
        </View>

        <ThemedText style={styles.inputLabel}>Name</ThemedText>
        <TextInput
          style={styles.input}
          value={editName}
          onChangeText={setEditName}
          placeholder="Product name"
          placeholderTextColor={Colors.light.textSecondary}
          testID="input-product-name"
        />

        <ThemedText style={styles.inputLabel}>Description</ThemedText>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={editDescription}
          onChangeText={setEditDescription}
          placeholder="Product description"
          placeholderTextColor={Colors.light.textSecondary}
          multiline
          numberOfLines={3}
          testID="input-product-description"
        />

        <ThemedText style={styles.inputLabel}>Price</ThemedText>
        <TextInput
          style={styles.input}
          value={editPrice}
          onChangeText={setEditPrice}
          placeholder="0.00"
          placeholderTextColor={Colors.light.textSecondary}
          keyboardType="numeric"
          testID="input-product-price"
        />

        <ThemedText style={styles.inputLabel}>Category</ThemedText>
        <TextInput
          style={styles.input}
          value={editCategory}
          onChangeText={setEditCategory}
          placeholder="Select category"
          placeholderTextColor={Colors.light.textSecondary}
          testID="input-product-category"
        />

        <Pressable style={styles.saveButton} onPress={handleSave} testID="button-save-product">
          <ThemedText style={styles.saveButtonText}>Save Changes</ThemedText>
        </Pressable>

        {saved ? (
          <View style={styles.confirmationBanner}>
            <Feather name="check-circle" size={16} color="#4A5A2B" />
            <ThemedText style={styles.confirmationText}>Changes saved successfully</ThemedText>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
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
  sectionTitle: {
    fontSize: 22,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
  },
  subSectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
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
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  productCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    width: "47%",
    flexGrow: 1,
  },
  imagePlaceholder: {
    height: 80,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: Colors.light.textSecondary,
    backgroundColor: "rgba(27, 46, 20, 0.05)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  productName: {
    fontSize: 14,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: 2,
  },
  productCategory: {
    fontSize: 11,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  productPrice: {
    fontSize: 14,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
    marginBottom: Spacing.xs,
  },
  productDescription: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
    marginBottom: Spacing.sm,
  },
  editCardButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.light.textSecondary,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    alignSelf: "flex-start",
    gap: Spacing.xs,
  },
  editCardButtonText: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
  },
  formCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
  },
  formImagePlaceholder: {
    height: 120,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: Colors.light.textSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  formImageText: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  inputLabel: {
    fontSize: 13,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  input: {
    backgroundColor: Colors.light.backgroundRoot,
    borderRadius: BorderRadius.xs,
    padding: Spacing.md,
    fontSize: 14,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.text,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.divider,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  saveButton: {
    backgroundColor: Colors.light.button,
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.md,
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  saveButtonText: {
    fontSize: 15,
    fontFamily: "Nunito_700Bold",
    color: "#FFFFFF",
  },
  confirmationBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(74, 90, 43, 0.15)",
    borderRadius: BorderRadius.xs,
    padding: Spacing.md,
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
  confirmationText: {
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: "#4A5A2B",
  },
});

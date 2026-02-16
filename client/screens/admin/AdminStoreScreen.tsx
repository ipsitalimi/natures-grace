import React, { useState } from "react";
import { View, ScrollView, StyleSheet, Pressable, TextInput, Modal } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import { useDataContext } from "@/context/DataContext";
import { StoreProduct } from "@/data/storeProducts";

function ProductCard({ product, onEdit, onDelete }: { product: StoreProduct; onEdit: () => void; onDelete: () => void }) {
  return (
    <View style={styles.productCard}>
      <View style={styles.imagePlaceholder}>
        <Feather name="package" size={28} color={Colors.light.textSecondary} />
      </View>
      <ThemedText style={styles.productName} numberOfLines={1}>{product.name}</ThemedText>
      <ThemedText style={styles.productCategory}>{product.category}</ThemedText>
      <ThemedText style={styles.productPrice}>${product.price.toFixed(2)}</ThemedText>
      <ThemedText style={styles.productDescription} numberOfLines={2}>{product.description}</ThemedText>
      <View style={styles.cardActions}>
        <Pressable
          style={styles.editCardButton}
          onPress={onEdit}
          testID={`button-edit-product-${product.id}`}
        >
          <Feather name="edit-2" size={14} color={Colors.light.textSecondary} />
          <ThemedText style={styles.editCardButtonText}>Edit</ThemedText>
        </Pressable>
        <Pressable
          style={styles.deleteCardButton}
          onPress={onDelete}
          testID={`button-delete-product-${product.id}`}
        >
          <Feather name="trash-2" size={14} color="#8B3A3A" />
        </Pressable>
      </View>
    </View>
  );
}

export default function AdminStoreScreen({ onBackToDashboard }: { onBackToDashboard: () => void }) {
  const { storeCategories, addProduct, updateProduct, deleteProduct } = useDataContext();
  const allProducts = storeCategories.flatMap((c) => c.products);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<StoreProduct | null>(null);

  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [saved, setSaved] = useState(false);

  const resetForm = () => {
    setEditName("");
    setEditDescription("");
    setEditPrice("");
    setEditCategory("");
    setEditingProduct(null);
  };

  const handleEditProduct = (product: StoreProduct) => {
    setEditingProduct(product);
    setEditName(product.name);
    setEditDescription(product.description);
    setEditPrice(product.price.toString());
    setEditCategory(product.category);
    setShowAddForm(true);
  };

  const handleAddNew = () => {
    resetForm();
    setShowAddForm(true);
  };

  const handleSave = () => {
    if (!editName.trim()) return;

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: editName.trim(),
        description: editDescription.trim(),
        price: parseFloat(editPrice) || 0,
        category: editCategory.trim() || editingProduct.category,
      });
    } else {
      addProduct({
        name: editName.trim(),
        description: editDescription.trim() || "A wellness product from Nature's Grace.",
        price: parseFloat(editPrice) || 0,
        category: editCategory.trim() || "General",
      });
    }

    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setShowAddForm(false);
      resetForm();
    }, 1500);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <Pressable style={styles.backButton} onPress={onBackToDashboard} testID="button-back-dashboard">
          <Feather name="arrow-left" size={16} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.sectionTitle}>Store ({allProducts.length})</ThemedText>
        <Pressable style={styles.addButton} onPress={handleAddNew} testID="button-add-product">
          <Feather name="plus" size={16} color="#FFFFFF" />
          <ThemedText style={styles.addButtonText}>Add Product</ThemedText>
        </Pressable>
      </View>

      <View style={styles.productGrid}>
        {allProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={() => handleEditProduct(product)}
            onDelete={() => deleteProduct(product.id)}
          />
        ))}
      </View>

      <Modal visible={showAddForm} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <ThemedText style={styles.modalTitle}>
                {editingProduct ? "Edit Product" : "Add Product"}
              </ThemedText>
              <Pressable onPress={() => { setShowAddForm(false); resetForm(); }} testID="button-close-product-form">
                <Feather name="x" size={22} color={Colors.light.text} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <ThemedText style={styles.inputLabel}>Name *</ThemedText>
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
                placeholder="e.g., Mindful Radiance"
                placeholderTextColor={Colors.light.textSecondary}
                testID="input-product-category"
              />

              <Pressable style={styles.saveButton} onPress={handleSave} testID="button-save-product">
                <ThemedText style={styles.saveButtonText}>
                  {editingProduct ? "Save Changes" : "Add Product"}
                </ThemedText>
              </Pressable>

              {saved ? (
                <View style={styles.confirmationBanner}>
                  <Feather name="check-circle" size={16} color="#013220" />
                  <ThemedText style={styles.confirmationText}>
                    {editingProduct ? "Product updated successfully" : "Product added successfully"}
                  </ThemedText>
                </View>
              ) : null}
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  backButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.light.cardBackground,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
    flex: 1,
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
    backgroundColor: "rgba(1, 50, 32, 0.05)",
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
  cardActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  editCardButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.light.textSecondary,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    gap: Spacing.xs,
  },
  editCardButtonText: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
  },
  deleteCardButton: {
    padding: Spacing.xs,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: Colors.light.backgroundRoot,
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
    padding: Spacing.lg,
    maxHeight: "85%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
  },
  inputLabel: {
    fontSize: 13,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  input: {
    backgroundColor: Colors.light.cardBackground,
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
    backgroundColor: "rgba(1, 50, 32, 0.15)",
    borderRadius: BorderRadius.xs,
    padding: Spacing.md,
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
  confirmationText: {
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: "#013220",
  },
});

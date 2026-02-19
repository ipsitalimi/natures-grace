import React, { useEffect, useState } from "react";
import { View, ScrollView, StyleSheet, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { collection, getDocs } from "firebase/firestore";
import { Feather } from "@expo/vector-icons";

import { db } from "@/lib/firebase";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";

interface CategoryDoc {
  id: string;
  [key: string]: any;
}

export default function FirebaseDebugScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [categories, setCategories] = useState<CategoryDoc[]>([]);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    async function fetchCategories() {
      try {
        console.log("[FirebaseDebug] Fetching 'categories' collection...");
        const querySnapshot = await getDocs(collection(db, "categories"));
        const docs: CategoryDoc[] = [];
        querySnapshot.forEach((doc) => {
          docs.push({ id: doc.id, ...doc.data() });
        });
        console.log(`[FirebaseDebug] Fetched ${docs.length} categories`);
        setCategories(docs);
        setStatus("success");
      } catch (err: any) {
        console.error("[FirebaseDebug] Error fetching categories:", err);
        setErrorMsg(err.message || "Unknown error");
        setStatus("error");
      }
    }
    fetchCategories();
  }, []);

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()} testID="button-debug-back">
          <Feather name="arrow-left" size={22} color={Colors.light.accent} />
        </Pressable>
        <ThemedText style={styles.title}>Firebase Debug</ThemedText>
        <View style={styles.backBtn} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]}
      >
        <View style={styles.statusCard}>
          <ThemedText style={styles.label}>Connection Status</ThemedText>
          <ThemedText
            style={[
              styles.statusText,
              status === "success"
                ? styles.statusSuccess
                : status === "error"
                  ? styles.statusError
                  : styles.statusLoading,
            ]}
            testID="text-firebase-status"
          >
            {status === "loading"
              ? "Connecting to Firestore..."
              : status === "success"
                ? "Connected"
                : "Error"}
          </ThemedText>
        </View>

        {status === "error" ? (
          <View style={styles.errorCard}>
            <ThemedText style={styles.errorLabel}>Error Details</ThemedText>
            <ThemedText style={styles.errorText} testID="text-firebase-error">{errorMsg}</ThemedText>
          </View>
        ) : null}

        {status === "success" ? (
          <View style={styles.resultCard}>
            <ThemedText style={styles.label}>
              Categories Collection ({categories.length} documents)
            </ThemedText>
            {categories.length > 0 ? (
              categories.map((cat) => (
                <View key={cat.id} style={styles.docRow} testID={`category-doc-${cat.id}`}>
                  <ThemedText style={styles.docId}>{cat.id}</ThemedText>
                  <ThemedText style={styles.docData} numberOfLines={3}>
                    {JSON.stringify(cat, null, 2)}
                  </ThemedText>
                </View>
              ))
            ) : (
              <ThemedText style={styles.emptyText} testID="text-no-categories">
                No documents found in "categories" collection
              </ThemedText>
            )}
          </View>
        ) : null}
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
    paddingBottom: Spacing.md,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  statusCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: 14,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.text,
    marginBottom: 8,
  },
  statusText: {
    fontSize: 16,
    fontFamily: "Nunito_700Bold",
  },
  statusSuccess: {
    color: "#2E7D32",
  },
  statusError: {
    color: "#C62828",
  },
  statusLoading: {
    color: Colors.light.textMuted,
  },
  errorCard: {
    backgroundColor: "#FFF3F3",
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  errorLabel: {
    fontSize: 14,
    fontFamily: "Nunito_700Bold",
    color: "#C62828",
    marginBottom: 8,
  },
  errorText: {
    fontSize: 13,
    fontFamily: "Nunito_400Regular",
    color: "#C62828",
  },
  resultCard: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  docRow: {
    backgroundColor: Colors.light.backgroundRoot,
    borderRadius: BorderRadius.sm,
    padding: 12,
    marginBottom: 8,
  },
  docId: {
    fontSize: 13,
    fontFamily: "Nunito_700Bold",
    color: Colors.light.accent,
    marginBottom: 4,
  },
  docData: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textSecondary,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: "Nunito_400Regular",
    color: Colors.light.textMuted,
    fontStyle: "italic",
  },
});

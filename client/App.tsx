import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/query-client";

import RootStackNavigator from "@/navigation/RootStackNavigator";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { BookingProvider } from "@/context/BookingContext";
import { DataProvider } from "@/context/DataContext";
import { CartProvider } from "@/context/CartContext";
import { JournalProvider } from "@/context/JournalContext";
import { GratitudeProvider } from "@/context/GratitudeContext";

export default function App() {
  useEffect(() => {
    console.log("[AppFirestoreTest] Starting categories fetch...");
    getDocs(collection(db, "categories"))
      .then((snapshot) => {
        console.log("[AppFirestoreTest] Fetch succeeded");
        console.log(`[AppFirestoreTest] Documents found: ${snapshot.size}`);
        snapshot.forEach((doc) => {
          const data = doc.data();
          console.log(`[AppFirestoreTest] Category: ${data.name || doc.id}`);
        });
      })
      .catch((err) => {
        console.error("[AppFirestoreTest] Fetch failed:", err?.code || "unknown", err?.message || err);
      });
  }, []);
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <DataProvider>
        <CartProvider>
        <JournalProvider>
        <GratitudeProvider>
        <BookingProvider>
          <SafeAreaProvider>
            <GestureHandlerRootView style={styles.root}>
              <KeyboardProvider>
                <NavigationContainer>
                  <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
                    <RootStackNavigator />
                  </SafeAreaView>
                </NavigationContainer>
                <StatusBar style="auto" />
              </KeyboardProvider>
            </GestureHandlerRootView>
          </SafeAreaProvider>
        </BookingProvider>
        </GratitudeProvider>
        </JournalProvider>
        </CartProvider>
        </DataProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

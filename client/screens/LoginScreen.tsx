import React, { useState } from "react";
import { View, StyleSheet, TextInput, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Svg, { Path, Circle } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";

type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
  Main: undefined;
  AdminDashboard: undefined;
  PractitionerMain: undefined;
  SellerMain: undefined;
};

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

function LeafIcon({ size = 48, color = Colors.light.accent }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Path
        d="M24 6C24 6 10 14 10 28C10 35.732 16.268 42 24 42C31.732 42 38 35.732 38 28C38 14 24 6 24 6Z"
        fill={color}
        opacity={0.15}
      />
      <Path
        d="M24 6C24 6 10 14 10 28C10 35.732 16.268 42 24 42C31.732 42 38 35.732 38 28C38 14 24 6 24 6Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M24 18V34"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <Path
        d="M18 24C20 22 22 22 24 24C26 22 28 22 30 24"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const ADMIN_EMAIL = "naturesgrace.reiki@gmail.com";
const ADMIN_PASS = "admins@123";
const PRACTITIONER_EMAIL = "practitioner@naturesgrace.com";
const PRACTITIONER_PASS = "pract@123";
const SELLER_EMAIL = "seller@naturesgrace.com";
const SELLER_PASS = "seller@123";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <View style={[styles.container, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 }]}>
      <View style={styles.topSection}>
        <View style={styles.logoArea}>
          <LeafIcon size={48} />
          <ThemedText style={styles.appTitle}>Nature's Grace</ThemedText>
          <ThemedText style={styles.tagline}>Your calm wellness companion</ThemedText>
        </View>

        <View style={styles.formArea}>
          <View style={styles.inputWrapper}>
            <ThemedText style={styles.inputLabel}>Email</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="your@email.com"
              placeholderTextColor={Colors.light.textSecondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              testID="input-email"
            />
          </View>

          <View style={styles.inputWrapper}>
            <ThemedText style={styles.inputLabel}>Password</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor={Colors.light.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              testID="input-password"
            />
          </View>

          <Pressable
            style={styles.forgotLink}
            onPress={() => navigation.navigate("ForgotPassword")}
            testID="link-forgot-password"
          >
            <ThemedText style={styles.forgotText}>Forgot password?</ThemedText>
          </Pressable>

          {error ? (
            <ThemedText style={styles.errorText}>{error}</ThemedText>
          ) : null}

          <Pressable
            style={styles.primaryButton}
            onPress={() => {
              setError("");
              const trimmedEmail = email.trim().toLowerCase();
              if (trimmedEmail === ADMIN_EMAIL && password === ADMIN_PASS) {
                navigation.reset({ index: 0, routes: [{ name: "AdminDashboard" }] });
              } else if (trimmedEmail === PRACTITIONER_EMAIL && password === PRACTITIONER_PASS) {
                navigation.reset({ index: 0, routes: [{ name: "PractitionerMain" }] });
              } else if (trimmedEmail === SELLER_EMAIL && password === SELLER_PASS) {
                navigation.reset({ index: 0, routes: [{ name: "SellerMain" }] });
              } else {
                navigation.reset({ index: 0, routes: [{ name: "Main" }] });
              }
            }}
            testID="button-login"
          >
            <ThemedText style={styles.primaryButtonText}>Login</ThemedText>
          </Pressable>
        </View>
      </View>

      <View style={styles.bottomSection}>
        <ThemedText style={styles.switchText}>Don't have an account? </ThemedText>
        <Pressable
          onPress={() => navigation.navigate("Signup")}
          testID="link-create-account"
        >
          <ThemedText style={styles.switchLink}>Create account</ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
    paddingHorizontal: Spacing["2xl"],
  },
  topSection: {
    flex: 1,
    justifyContent: "center",
  },
  logoArea: {
    alignItems: "center",
    marginBottom: 40,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.light.accent,
    marginTop: Spacing.md,
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: 15,
    color: Colors.light.textMuted,
    marginTop: 6,
  },
  formArea: {
    gap: 16,
  },
  inputWrapper: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.text,
    marginLeft: 4,
  },
  input: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.light.text,
    borderWidth: 1,
    borderColor: Colors.light.divider,
  },
  forgotLink: {
    alignSelf: "flex-end",
    marginTop: -4,
  },
  forgotText: {
    fontSize: 14,
    color: Colors.light.accent,
    fontWeight: "500",
  },
  errorText: {
    fontSize: 14,
    color: "#C0392B",
    textAlign: "center",
  },
  primaryButton: {
    backgroundColor: Colors.light.button,
    borderRadius: BorderRadius.sm,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  bottomSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: Spacing.lg,
  },
  switchText: {
    fontSize: 15,
    color: Colors.light.textSecondary,
  },
  switchLink: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.light.accent,
  },
});

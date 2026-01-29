import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#3A3A3A",
    textSecondary: "#6B7C61",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9BA6A0",
    tabIconSelected: "#6B7C61",
    link: "#6B7C61",
    primary: "#A8B5A0",
    accent: "#6B7C61",
    backgroundRoot: "#F7F5F2",
    backgroundDefault: "#FDFCFA",
    backgroundSecondary: "#F0EDE8",
    backgroundTertiary: "#E8E5E0",
    cardBackground: "#FDFCFA",
    divider: "#E0DDD8",
  },
  dark: {
    text: "#E8E5E0",
    textSecondary: "#A8B5A0",
    buttonText: "#FFFFFF",
    tabIconDefault: "#6B7C61",
    tabIconSelected: "#A8B5A0",
    link: "#A8B5A0",
    primary: "#A8B5A0",
    accent: "#6B7C61",
    backgroundRoot: "#1A1D1A",
    backgroundDefault: "#232823",
    backgroundSecondary: "#2D322D",
    backgroundTertiary: "#373C37",
    cardBackground: "#232823",
    divider: "#3A3F3A",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
};

export const Shadows = {
  soft: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

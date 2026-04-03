export const theme = {
  colors: {
    background: "#0a0a0f",
    surface: "#12121a",
    surfaceElevated: "#1a1a26",
    glass: "rgba(255,255,255,0.06)",
    glassBorder: "rgba(255,255,255,0.12)",
    glassBorderStrong: "rgba(255,255,255,0.2)",

    primary: "#FF6B35",
    primaryLight: "rgba(255,107,53,0.25)",
    primaryGlow: "rgba(255,107,53,0.12)",

    accent: "#A78BFA",
    accentLight: "rgba(167,139,250,0.2)",

    text: "#FFFFFF",
    textSecondary: "rgba(255,255,255,0.6)",
    textMuted: "rgba(255,255,255,0.35)",
    textDisabled: "rgba(255,255,255,0.2)",

    protein: "#34D399",
    proteinBg: "rgba(52,211,153,0.15)",
    carbs: "#FBBF24",
    carbsBg: "rgba(251,191,36,0.15)",
    fat: "#F87171",
    fatBg: "rgba(248,113,113,0.15)",
    calories: "#FF6B35",
    caloriesBg: "rgba(255,107,53,0.15)",

    success: "#34D399",
    warning: "#FBBF24",
    error: "#F87171",

    separator: "rgba(255,255,255,0.08)",
    overlay: "rgba(0,0,0,0.6)",
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },

  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    pill: 50,
    full: 9999,
  },

  typography: {
    largeTitle: { fontSize: 34, fontWeight: "700" as const, letterSpacing: -0.5 },
    title1: { fontSize: 28, fontWeight: "700" as const, letterSpacing: -0.3 },
    title2: { fontSize: 22, fontWeight: "700" as const, letterSpacing: -0.2 },
    title3: { fontSize: 20, fontWeight: "600" as const },
    headline: { fontSize: 17, fontWeight: "600" as const },
    body: { fontSize: 17, fontWeight: "400" as const },
    callout: { fontSize: 16, fontWeight: "400" as const },
    subhead: { fontSize: 15, fontWeight: "400" as const },
    footnote: { fontSize: 13, fontWeight: "400" as const },
    caption: { fontSize: 12, fontWeight: "400" as const },
    caption2: { fontSize: 11, fontWeight: "400" as const },
  },
};

export type Theme = typeof theme;

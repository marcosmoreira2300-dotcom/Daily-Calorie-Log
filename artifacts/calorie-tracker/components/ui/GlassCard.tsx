import { BlurView } from "expo-blur";
import React from "react";
import { Platform, StyleSheet, View, ViewStyle } from "react-native";

import { theme } from "@/theme";

interface Props {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  intensity?: number;
  noBorder?: boolean;
}

export function GlassCard({ children, style, intensity = 20, noBorder }: Props) {
  if (Platform.OS === "web") {
    return (
      <View
        style={[
          styles.webCard,
          !noBorder && styles.border,
          Array.isArray(style) ? style : style ? [style] : undefined,
        ]}
      >
        {children}
      </View>
    );
  }

  return (
    <BlurView
      intensity={intensity}
      tint="dark"
      style={[
        styles.card,
        !noBorder && styles.border,
        Array.isArray(style) ? style : style ? [style] : undefined,
      ]}
    >
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.radius.xl,
    overflow: "hidden",
  },
  webCard: {
    backgroundColor: "rgba(25, 25, 40, 0.85)",
    borderRadius: theme.radius.xl,
    overflow: "hidden",
  },
  border: {
    borderWidth: 1,
    borderColor: theme.colors.glassBorder,
  },
});

import { BlurView } from "expo-blur";
import React from "react";
import { Platform, StyleSheet, View, ViewStyle } from "react-native";

import { theme } from "@/theme";

interface Props {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  intensity?: number;
}

export function GlassPill({ children, style, intensity = 25 }: Props) {
  if (Platform.OS === "web") {
    return (
      <View
        style={[
          styles.webPill,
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
        styles.pill,
        Array.isArray(style) ? style : style ? [style] : undefined,
      ]}
    >
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderRadius: theme.radius.full,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.glassBorderStrong,
  },
  webPill: {
    backgroundColor: "rgba(30, 30, 50, 0.9)",
    borderRadius: theme.radius.full,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.glassBorderStrong,
  },
});

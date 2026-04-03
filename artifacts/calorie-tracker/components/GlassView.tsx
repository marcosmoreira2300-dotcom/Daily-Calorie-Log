import {
  LiquidGlassContainerView,
  LiquidGlassView,
  isLiquidGlassSupported,
} from "@callstack/liquid-glass";
import { BlurView } from "expo-blur";
import React from "react";
import { Platform, StyleSheet, View, ViewStyle } from "react-native";

import { useColors } from "@/hooks/useColors";

interface GlassViewProps {
  children?: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  interactive?: boolean;
  effect?: "clear" | "regular" | "none";
  tintColor?: string;
  colorScheme?: "light" | "dark" | "system";
  blurIntensity?: number;
  borderRadius?: number;
}

/**
 * Cross-platform liquid glass component.
 * On iOS with liquid glass support → uses native LiquidGlassView.
 * On other platforms → uses BlurView + semi-transparent overlay.
 */
export function GlassView({
  children,
  style,
  interactive = false,
  effect = "regular",
  tintColor,
  colorScheme = "light",
  blurIntensity = 60,
  borderRadius,
}: GlassViewProps) {
  const colors = useColors();
  const flatStyle = StyleSheet.flatten(style) ?? {};
  const br = borderRadius ?? (flatStyle.borderRadius as number | undefined) ?? 0;

  if (Platform.OS === "ios" && isLiquidGlassSupported()) {
    return (
      <LiquidGlassView
        style={style}
        interactive={interactive}
        effect={effect}
        tintColor={tintColor}
        colorScheme={colorScheme}
      >
        {children}
      </LiquidGlassView>
    );
  }

  return (
    <View style={[style, { overflow: "hidden", borderRadius: br }]}>
      <BlurView
        intensity={blurIntensity}
        tint={colorScheme === "dark" ? "dark" : "light"}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: tintColor ?? `${colors.card}cc`,
            borderRadius: br,
          },
        ]}
      />
      {children}
    </View>
  );
}

/**
 * Container that merges multiple LiquidGlassViews into a combined effect.
 * Falls back to a simple View on non-iOS.
 */
export function GlassContainerView({
  children,
  style,
}: {
  children?: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
}) {
  if (Platform.OS === "ios" && isLiquidGlassSupported()) {
    return (
      <LiquidGlassContainerView style={style}>
        {children}
      </LiquidGlassContainerView>
    );
  }
  return <View style={style}>{children}</View>;
}

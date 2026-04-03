import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { GlassView } from "@/components/GlassView";
import { useColors } from "@/hooks/useColors";

interface Props {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  goalCalories: number;
  goalProtein: number;
  goalCarbs: number;
  goalFat: number;
}

export function NutritionBar({
  calories,
  protein,
  carbs,
  fat,
  goalCalories,
  goalProtein,
  goalCarbs,
  goalFat,
}: Props) {
  const colors = useColors();
  const s = styles(colors);

  return (
    <GlassView
      style={s.container}
      borderRadius={50}
      blurIntensity={80}
      effect="regular"
      colorScheme="light"
    >
      <MacroItem
        label="Cals"
        value={calories}
        goal={goalCalories}
        color={colors.calories}
        isCalories
      />
      <Dot />
      <MacroItem label="P" value={protein} goal={goalProtein} color={colors.protein} />
      <Dot />
      <MacroItem label="C" value={carbs} goal={goalCarbs} color={colors.carbs} />
      <Dot />
      <MacroItem label="F" value={fat} goal={goalFat} color={colors.fat} />
    </GlassView>
  );
}

function Dot() {
  return (
    <Text style={{ color: "#c4b9a8", fontSize: 14, marginHorizontal: 6 }}>
      •
    </Text>
  );
}

function MacroItem({
  label,
  value,
  goal,
  color,
  isCalories,
}: {
  label: string;
  value: number;
  goal: number;
  color: string;
  isCalories?: boolean;
}) {
  const rounded = Math.round(value);
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
      {isCalories ? (
        <Text style={{ fontSize: 14, color }}>🔥</Text>
      ) : null}
      <Text
        style={{
          fontSize: 15,
          fontWeight: "700",
          color,
          fontFamily: "Inter_700Bold",
        }}
      >
        {rounded}
      </Text>
      {!isCalories && (
        <Text
          style={{
            fontSize: 12,
            color,
            fontFamily: "Inter_400Regular",
            opacity: 0.8,
          }}
        >
          {label}
        </Text>
      )}
    </View>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 50,
      paddingVertical: 12,
      paddingHorizontal: 20,
      overflow: "hidden",
    },
  });

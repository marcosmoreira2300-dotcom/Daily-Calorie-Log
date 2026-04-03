import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { GlassCard } from "@/components/ui/GlassCard";
import { theme } from "@/theme";
import { NutritionTotals, NutritionGoals } from "@/types";

interface Props {
  totals: NutritionTotals;
  goals: NutritionGoals;
}

function MacroBar({
  label,
  value,
  goal,
  color,
  unit = "g",
}: {
  label: string;
  value: number;
  goal: number;
  color: string;
  unit?: string;
}) {
  const pct = goal > 0 ? Math.min(value / goal, 1) : 0;
  const over = goal > 0 && value > goal;
  return (
    <View style={s.macroItem}>
      <View style={s.macroHeader}>
        <Text style={[s.macroLabel, { color }]}>{label}</Text>
        <Text style={s.macroValue}>
          <Text style={{ color, fontFamily: "Inter_700Bold" }}>
            {Math.round(value)}
          </Text>
          <Text style={s.macroGoal}>
            /{Math.round(goal)}{unit}
          </Text>
        </Text>
      </View>
      <View style={s.barBg}>
        <View
          style={[
            s.barFill,
            {
              width: `${pct * 100}%`,
              backgroundColor: over ? theme.colors.error : color,
            },
          ]}
        />
      </View>
    </View>
  );
}

export function DailySummary({ totals, goals }: Props) {
  const calPct = goals.dailyCalories > 0
    ? Math.min(totals.calories / goals.dailyCalories, 1)
    : 0;
  const remaining = Math.max(goals.dailyCalories - totals.calories, 0);

  return (
    <GlassCard style={s.container}>
      <View style={s.inner}>
        <View style={s.caloriesRow}>
          <View>
            <Text style={s.calNumber}>{Math.round(totals.calories)}</Text>
            <Text style={s.calLabel}>kcal hoje</Text>
          </View>
          <View style={s.calRight}>
            <Text style={s.remainingNum}>{Math.round(remaining)}</Text>
            <Text style={s.remainingLabel}>restantes</Text>
          </View>
        </View>

        <View style={s.calBarBg}>
          <View
            style={[
              s.calBarFill,
              {
                width: `${calPct * 100}%`,
                backgroundColor:
                  calPct >= 1 ? theme.colors.error : theme.colors.primary,
              },
            ]}
          />
        </View>

        <View style={s.macrosGrid}>
          <MacroBar
            label="Proteína"
            value={totals.protein_g}
            goal={goals.dailyProtein}
            color={theme.colors.protein}
          />
          <MacroBar
            label="Carbs"
            value={totals.carbs_g}
            goal={goals.dailyCarbs}
            color={theme.colors.carbs}
          />
          <MacroBar
            label="Gordura"
            value={totals.fat_g}
            goal={goals.dailyFat}
            color={theme.colors.fat}
          />
        </View>
      </View>
    </GlassCard>
  );
}

const s = StyleSheet.create({
  container: {},
  inner: {
    padding: theme.spacing.xl,
    gap: theme.spacing.lg,
  },
  caloriesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  calNumber: {
    fontSize: 42,
    fontWeight: "700",
    color: theme.colors.text,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1,
    lineHeight: 46,
  },
  calLabel: {
    fontSize: 13,
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  calRight: {
    alignItems: "flex-end",
  },
  remainingNum: {
    fontSize: 22,
    fontWeight: "700",
    color: theme.colors.primary,
    fontFamily: "Inter_700Bold",
  },
  remainingLabel: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  calBarBg: {
    height: 6,
    backgroundColor: theme.colors.glass,
    borderRadius: 3,
    overflow: "hidden",
  },
  calBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  macrosGrid: {
    gap: theme.spacing.md,
  },
  macroItem: {
    gap: 6,
  },
  macroHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  macroLabel: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  macroValue: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  macroGoal: {
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  barBg: {
    height: 4,
    backgroundColor: theme.colors.glass,
    borderRadius: 2,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 2,
  },
});

import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { GlassCard } from "@/components/ui/GlassCard";
import { formatTime } from "@/services/dateUtils";
import { theme } from "@/theme";
import { MealEntry } from "@/types";

interface Props {
  entry: MealEntry;
  onRemove: (id: string) => void;
}

export function MealEntryCard({ entry, onRemove }: Props) {
  const [expanded, setExpanded] = useState(false);

  const handleRemove = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert("Remover refeição", "Tem certeza que deseja remover esta entrada?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Remover",
        style: "destructive",
        onPress: () => onRemove(entry.id),
      },
    ]);
  };

  return (
    <GlassCard style={s.card}>
      <Pressable onPress={() => setExpanded((v) => !v)}>
        <View style={s.inner}>
          <View style={s.header}>
            <Text style={s.time}>{formatTime(entry.createdAt)}</Text>
            <View style={s.headerRight}>
              {entry.isProcessing ? (
                <View style={s.processingBadge}>
                  <ActivityIndicator size="small" color={theme.colors.primary} />
                  <Text style={s.processingText}>Analisando...</Text>
                </View>
              ) : entry.parsedResult ? (
                <View style={s.calBadge}>
                  <Text style={s.calBadgeText}>
                    {entry.parsedResult.totals.calories} kcal
                  </Text>
                </View>
              ) : null}
              <Pressable onPress={handleRemove} hitSlop={12} style={s.deleteBtn}>
                <Feather name="x" size={14} color={theme.colors.textMuted} />
              </Pressable>
            </View>
          </View>

          <Text style={s.rawText}>{entry.rawText}</Text>

          {entry.imageUri && (
            <Image
              source={{ uri: entry.imageUri }}
              style={s.image}
              contentFit="cover"
            />
          )}

          {!entry.isProcessing && entry.parsedResult && expanded && (
            <View style={s.itemsList}>
              <View style={s.divider} />
              {entry.parsedResult.items.map((item, i) => (
                <View key={i} style={s.itemRow}>
                  <View style={s.itemLeft}>
                    <View
                      style={[
                        s.confidenceDot,
                        {
                          backgroundColor:
                            item.confidence > 0.7
                              ? theme.colors.protein
                              : theme.colors.warning,
                        },
                      ]}
                    />
                    <View>
                      <Text style={s.itemName}>{item.name}</Text>
                      <Text style={s.itemQty}>{item.quantityText}</Text>
                    </View>
                  </View>
                  <View style={s.itemRight}>
                    <Text style={s.itemCal}>{item.calories} kcal</Text>
                    <Text style={s.itemMacro}>
                      P {item.protein_g}g · C {item.carbs_g}g · G {item.fat_g}g
                    </Text>
                  </View>
                </View>
              ))}

              <View style={s.divider} />
              <View style={s.totalRow}>
                <MacroPill
                  label="P"
                  value={`${entry.parsedResult.totals.protein_g}g`}
                  color={theme.colors.protein}
                  bg={theme.colors.proteinBg}
                />
                <MacroPill
                  label="C"
                  value={`${entry.parsedResult.totals.carbs_g}g`}
                  color={theme.colors.carbs}
                  bg={theme.colors.carbsBg}
                />
                <MacroPill
                  label="G"
                  value={`${entry.parsedResult.totals.fat_g}g`}
                  color={theme.colors.fat}
                  bg={theme.colors.fatBg}
                />
              </View>
            </View>
          )}

          {!entry.isProcessing && entry.parsedResult && (
            <View style={s.expandHint}>
              <Feather
                name={expanded ? "chevron-up" : "chevron-down"}
                size={14}
                color={theme.colors.textMuted}
              />
            </View>
          )}
        </View>
      </Pressable>
    </GlassCard>
  );
}

function MacroPill({
  label,
  value,
  color,
  bg,
}: {
  label: string;
  value: string;
  color: string;
  bg: string;
}) {
  return (
    <View style={[s.pill, { backgroundColor: bg }]}>
      <Text style={[s.pillLabel, { color }]}>{label}</Text>
      <Text style={[s.pillValue, { color }]}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    marginBottom: theme.spacing.md,
  },
  inner: {
    padding: theme.spacing.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  time: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.3,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  },
  processingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: theme.colors.primaryGlow,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.radius.full,
  },
  processingText: {
    fontSize: 12,
    color: theme.colors.primary,
    fontFamily: "Inter_500Medium",
  },
  calBadge: {
    backgroundColor: theme.colors.caloriesBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.radius.full,
  },
  calBadgeText: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.colors.primary,
    fontFamily: "Inter_700Bold",
  },
  deleteBtn: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  rawText: {
    fontSize: 16,
    color: theme.colors.text,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  image: {
    height: 140,
    borderRadius: theme.radius.md,
    marginTop: theme.spacing.md,
  },
  itemsList: {
    marginTop: theme.spacing.md,
    gap: theme.spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.separator,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    flex: 1,
  },
  confidenceDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 5,
  },
  itemName: {
    fontSize: 14,
    color: theme.colors.text,
    fontFamily: "Inter_500Medium",
  },
  itemQty: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  itemRight: {
    alignItems: "flex-end",
  },
  itemCal: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.primary,
    fontFamily: "Inter_600SemiBold",
  },
  itemMacro: {
    fontSize: 11,
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  totalRow: {
    flexDirection: "row",
    gap: 8,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.full,
  },
  pillLabel: {
    fontSize: 11,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  pillValue: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  expandHint: {
    alignItems: "center",
    marginTop: theme.spacing.sm,
  },
});

import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassCard } from "@/components/ui/GlassCard";
import { formatDateFull } from "@/services/dateUtils";
import { getLastNDays } from "@/services/dateUtils";
import { useJournal } from "@/store/journalStore";
import { theme } from "@/theme";

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const { getEntriesByDate, getDailyTotals } = useJournal();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const days = getLastNDays(30);
  const daysWithEntries = days.filter((d) => getEntriesByDate(d).length > 0);

  return (
    <ScrollView
      style={[s.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={[
        s.content,
        { paddingTop: topPad + 16, paddingBottom: bottomPad + 20 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={s.title}>Histórico</Text>

      {daysWithEntries.length === 0 ? (
        <View style={s.empty}>
          <Feather name="calendar" size={32} color={theme.colors.textMuted} />
          <Text style={s.emptyTitle}>Sem histórico ainda</Text>
          <Text style={s.emptyText}>
            Comece a registrar refeições no diário para ver seu histórico aqui.
          </Text>
        </View>
      ) : (
        daysWithEntries.map((dateKey) => {
          const entries = getEntriesByDate(dateKey);
          const totals = getDailyTotals(dateKey);
          return (
            <GlassCard key={dateKey} style={s.dayCard}>
              <View style={s.dayHeader}>
                <Text style={s.dayDate}>{formatDateFull(dateKey)}</Text>
                <View style={s.calBadge}>
                  <Text style={s.calBadgeText}>{Math.round(totals.calories)} kcal</Text>
                </View>
              </View>

              <View style={s.macroRow}>
                <MacroChip label="P" value={`${totals.protein_g}g`} color={theme.colors.protein} bg={theme.colors.proteinBg} />
                <MacroChip label="C" value={`${totals.carbs_g}g`} color={theme.colors.carbs} bg={theme.colors.carbsBg} />
                <MacroChip label="G" value={`${totals.fat_g}g`} color={theme.colors.fat} bg={theme.colors.fatBg} />
              </View>

              <View style={s.divider} />

              {entries.map((entry, i) => (
                <View key={entry.id} style={[s.entryRow, i < entries.length - 1 && s.entryBorder]}>
                  <View style={s.entryLeft}>
                    <Feather name="edit-3" size={12} color={theme.colors.textMuted} style={{ marginTop: 2 }} />
                    <Text style={s.entryText} numberOfLines={2}>{entry.rawText}</Text>
                  </View>
                  {entry.parsedResult && (
                    <Text style={s.entryKcal}>
                      {entry.parsedResult.totals.calories} kcal
                    </Text>
                  )}
                  {entry.isProcessing && (
                    <Text style={s.entryPending}>...</Text>
                  )}
                </View>
              ))}
            </GlassCard>
          );
        })
      )}
    </ScrollView>
  );
}

function MacroChip({ label, value, color, bg }: { label: string; value: string; color: string; bg: string }) {
  return (
    <View style={[s.chip, { backgroundColor: bg }]}>
      <Text style={[s.chipLabel, { color }]}>{label}</Text>
      <Text style={[s.chipValue, { color }]}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  content: {
    paddingHorizontal: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: theme.colors.text,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  empty: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.textSecondary,
    fontFamily: "Inter_600SemiBold",
  },
  emptyText: {
    fontSize: 14,
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    paddingHorizontal: 24,
    lineHeight: 20,
  },
  dayCard: { overflow: "hidden" },
  dayHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  dayDate: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.textSecondary,
    fontFamily: "Inter_600SemiBold",
    textTransform: "capitalize",
    flex: 1,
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
  macroRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.full,
  },
  chipLabel: { fontSize: 11, fontWeight: "700", fontFamily: "Inter_700Bold" },
  chipValue: { fontSize: 12, fontFamily: "Inter_500Medium" },
  divider: {
    height: 1,
    backgroundColor: theme.colors.separator,
    marginHorizontal: theme.spacing.lg,
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 10,
    gap: 12,
  },
  entryBorder: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.separator,
  },
  entryLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    flex: 1,
  },
  entryText: {
    fontSize: 14,
    color: theme.colors.text,
    fontFamily: "Inter_400Regular",
    flex: 1,
    lineHeight: 19,
  },
  entryKcal: {
    fontSize: 13,
    color: theme.colors.textMuted,
    fontFamily: "Inter_500Medium",
  },
  entryPending: {
    fontSize: 13,
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
});

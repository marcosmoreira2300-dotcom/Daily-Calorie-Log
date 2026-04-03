import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useCallback, useRef, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ActionBar } from "@/components/journal/ActionBar";
import { DailySummary } from "@/components/journal/DailySummary";
import { MealEntryCard } from "@/components/journal/MealEntryCard";
import { GlassPill } from "@/components/ui/GlassPill";
import { getDateKey, formatDateLabel, offsetDateKey } from "@/services/dateUtils";
import { parseWithDelay } from "@/services/nutritionParser";
import { useJournal } from "@/store/journalStore";
import { useSettings } from "@/store/settingsStore";
import { theme } from "@/theme";

export default function JournalScreen() {
  const insets = useSafeAreaInsets();
  const { selectedDate, setSelectedDate, addEntry, updateParsedResult, removeEntry, getEntriesByDate, getDailyTotals } = useJournal();
  const { settings } = useSettings();

  const [inputText, setInputText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [voiceToast, setVoiceToast] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const entries = getEntriesByDate(selectedDate);
  const totals = getDailyTotals(selectedDate);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const handleSubmit = useCallback(async () => {
    if (!inputText.trim()) return;
    const text = inputText.trim();
    setInputText("");
    Keyboard.dismiss();
    const id = addEntry(text, selectedDate);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    const result = await parseWithDelay(text);
    updateParsedResult(id, selectedDate, result);
  }, [inputText, selectedDate, addEntry, updateParsedResult]);

  const handleImageSelected = useCallback(async (uri: string) => {
    const text = `[Foto de refeição]`;
    const id = addEntry(text, selectedDate);
    const mockResult = await parseWithDelay(text);
    updateParsedResult(id, selectedDate, { items: [], totals: { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 } });
  }, [selectedDate, addEntry, updateParsedResult]);

  const handleVoice = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setVoiceToast(true);
    setTimeout(() => setVoiceToast(false), 2500);
  };

  const goToPrevDay = () => {
    Haptics.selectionAsync();
    setSelectedDate(offsetDateKey(selectedDate, -1));
  };

  const goToNextDay = () => {
    const today = getDateKey();
    if (selectedDate >= today) return;
    Haptics.selectionAsync();
    setSelectedDate(offsetDateKey(selectedDate, 1));
  };

  const goToToday = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedDate(getDateKey());
  };

  const isToday = selectedDate === getDateKey();

  return (
    <KeyboardAvoidingView
      style={[s.root, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={[s.header, { paddingTop: topPad + 8 }]}>
        <View style={s.headerLeft}>
          <Text style={s.appTitle}>Diário</Text>
        </View>
        <GlassPill>
          <View style={s.datePillInner}>
            <Pressable onPress={goToPrevDay} hitSlop={12} style={s.navBtn}>
              <Feather name="chevron-left" size={16} color={theme.colors.text} />
            </Pressable>
            <Pressable onPress={goToToday}>
              <Text style={s.dateText}>{formatDateLabel(selectedDate)}</Text>
            </Pressable>
            <Pressable onPress={goToNextDay} hitSlop={12} style={s.navBtn} disabled={isToday}>
              <Feather name="chevron-right" size={16} color={isToday ? theme.colors.textDisabled : theme.colors.text} />
            </Pressable>
          </View>
        </GlassPill>
        <View style={s.headerRight} />
      </View>

      {/* Voice toast */}
      {voiceToast && (
        <View style={s.voiceToast}>
          <Feather name="mic" size={14} color={theme.colors.primary} />
          <Text style={s.voiceToastText}>Voz em breve disponível</Text>
        </View>
      )}

      {/* Content */}
      <ScrollView
        ref={scrollRef}
        style={s.scroll}
        contentContainerStyle={s.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <DailySummary totals={totals} goals={settings.goals} />

        {entries.length > 0 && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Refeições</Text>
            {entries.map((entry) => (
              <MealEntryCard
                key={entry.id}
                entry={entry}
                onRemove={(id) => removeEntry(id, selectedDate)}
              />
            ))}
          </View>
        )}

        {entries.length === 0 && (
          <View style={s.emptyState}>
            <Feather name="edit-3" size={28} color={theme.colors.textMuted} />
            <Text style={s.emptyTitle}>Nenhuma refeição hoje</Text>
            <Text style={s.emptyText}>
              Digite o que comeu na barra abaixo para registrar
            </Text>
          </View>
        )}

        <View style={{ height: 140 }} />
      </ScrollView>

      {/* ActionBar */}
      <ActionBar
        isEditing={isEditing}
        inputText={inputText}
        onChangeText={(t) => { setInputText(t); setIsEditing(t.length > 0); }}
        onSubmit={handleSubmit}
        onVoicePress={handleVoice}
        onImageSelected={handleImageSelected}
        totals={totals}
        goals={settings.goals}
      />
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
  },
  headerLeft: { flex: 1 },
  headerRight: { flex: 1 },
  appTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: theme.colors.text,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  datePillInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 8,
  },
  navBtn: { padding: 2 },
  dateText: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.text,
    fontFamily: "Inter_600SemiBold",
    minWidth: 90,
    textAlign: "center",
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.lg,
    gap: theme.spacing.xl,
  },
  section: { gap: theme.spacing.sm },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 4,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 40,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: theme.colors.textSecondary,
    fontFamily: "Inter_600SemiBold",
  },
  emptyText: {
    fontSize: 14,
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    paddingHorizontal: 32,
    lineHeight: 20,
  },
  voiceToast: {
    position: "absolute",
    top: 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: theme.colors.glass,
    borderWidth: 1,
    borderColor: theme.colors.glassBorder,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: theme.radius.full,
    zIndex: 100,
  },
  voiceToastText: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    fontFamily: "Inter_500Medium",
  },
});

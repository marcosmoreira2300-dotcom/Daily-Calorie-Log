import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AddFoodModal } from "@/components/AddFoodModal";
import { EditEntryModal } from "@/components/EditEntryModal";
import { FoodEntryRow } from "@/components/FoodEntryRow";
import { NutritionBar } from "@/components/NutritionBar";
import {
  FoodEntry,
  formatDateLabel,
  getDateKey,
  useCalories,
} from "@/context/CalorieContext";
import { useColors } from "@/hooks/useColors";

const SCREEN_WIDTH = Dimensions.get("window").width;
const TOTAL_DAYS = 61;
const TODAY_INDEX = 30;

export default function MainScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { addEntry, removeEntry, updateEntry, getDayData, getDayTotals } =
    useCalories();

  const [dayOffset, setDayOffset] = useState(0);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editEntry, setEditEntry] = useState<FoodEntry | null>(null);
  const flatListRef = useRef<FlatList>(null);
  const headerPressAnim = useRef(new Animated.Value(1)).current;

  const currentDateKey = getDateKey(dayOffset);
  const dayData = getDayData(currentDateKey);
  const totals = getDayTotals(currentDateKey);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handlePageChange = useCallback(
    (e: { nativeEvent: { contentOffset: { x: number } } }) => {
      const pageIndex = Math.round(
        e.nativeEvent.contentOffset.x / SCREEN_WIDTH
      );
      const newOffset = pageIndex - TODAY_INDEX;
      if (newOffset !== dayOffset) {
        Haptics.selectionAsync();
        setDayOffset(newOffset);
      }
    },
    [dayOffset]
  );

  const goToToday = () => {
    if (dayOffset !== 0) {
      flatListRef.current?.scrollToIndex({ index: TODAY_INDEX, animated: true });
      setDayOffset(0);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const goToPrev = () => {
    const nextOffset = dayOffset - 1;
    flatListRef.current?.scrollToIndex({
      index: TODAY_INDEX + nextOffset,
      animated: true,
    });
    setDayOffset(nextOffset);
    Haptics.selectionAsync();
  };

  const goToNext = () => {
    const nextOffset = dayOffset + 1;
    flatListRef.current?.scrollToIndex({
      index: TODAY_INDEX + nextOffset,
      animated: true,
    });
    setDayOffset(nextOffset);
    Haptics.selectionAsync();
  };

  const s = styles(colors, insets);

  const renderPage = ({ index }: { index: number }) => {
    const offset = index - TODAY_INDEX;
    const dateKey = getDateKey(offset);
    const data = getDayData(dateKey);
    const pageTotals = getDayTotals(dateKey);
    const isToday = offset === 0;

    return (
      <View style={{ width: SCREEN_WIDTH }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[
            s.pageContent,
            { paddingBottom: bottomPad + 100 },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {data.entries.length === 0 ? (
            <View style={s.emptyState}>
              <Feather name="book-open" size={32} color={colors.border} />
              <Text style={s.emptyTitle}>Nothing logged yet</Text>
              <Text style={s.emptyText}>
                {isToday
                  ? "Tap + to add your first meal"
                  : "No entries for this day"}
              </Text>
            </View>
          ) : (
            data.entries.map((entry) => (
              <FoodEntryRow
                key={entry.id}
                entry={entry}
                onDelete={(id) => removeEntry(dateKey, id)}
                onPress={(e) => setEditEntry(e)}
              />
            ))
          )}
        </ScrollView>
      </View>
    );
  };

  return (
    <View style={[s.container, { paddingTop: topPad }]}>
      {/* Header */}
      <View style={s.header}>
        <Pressable onPress={goToToday} hitSlop={8}>
          <View style={s.logoBox}>
            <Text style={s.logoText}>🐧</Text>
          </View>
        </Pressable>

        <Pressable onPress={goToToday} style={s.datePill}>
          <Pressable onPress={goToPrev} hitSlop={12} style={s.navArrow}>
            <Feather name="chevron-left" size={16} color={colors.foreground} />
          </Pressable>
          <Text style={s.dateText}>{formatDateLabel(dayOffset)}</Text>
          <Pressable
            onPress={goToNext}
            hitSlop={12}
            style={s.navArrow}
            disabled={dayOffset >= 1}
          >
            <Feather
              name="chevron-right"
              size={16}
              color={dayOffset >= 1 ? colors.border : colors.foreground}
            />
          </Pressable>
        </Pressable>

        <View style={s.headerRight}>
          {dayOffset !== 0 && (
            <Text style={s.calBadge}>{Math.round(totals.calories)}</Text>
          )}
          {dayOffset === 0 && (
            <Text style={s.calBadgeFlame}>
              🔥 {Math.round(totals.calories)}
            </Text>
          )}
          <Pressable
            onPress={() => router.push("/settings")}
            hitSlop={12}
            style={s.settingsBtn}
          >
            <Feather name="settings" size={18} color={colors.foreground} />
          </Pressable>
        </View>
      </View>

      {/* Notebook lines background with pager */}
      <View style={s.notebookWrapper}>
        <NotebookLines colors={colors} />
        <FlatList
          ref={flatListRef}
          data={Array.from({ length: TOTAL_DAYS }, (_, i) => i)}
          renderItem={renderPage}
          keyExtractor={(i) => String(i)}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={TODAY_INDEX}
          getItemLayout={(_, index) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * index,
            index,
          })}
          onMomentumScrollEnd={handlePageChange}
          windowSize={3}
          maxToRenderPerBatch={3}
          style={{ flex: 1 }}
        />
      </View>

      {/* Bottom bar */}
      <View style={[s.bottomBar, { paddingBottom: bottomPad + 8 }]}>
        <NutritionBar
          calories={totals.calories}
          protein={totals.protein}
          carbs={totals.carbs}
          fat={totals.fat}
          goalCalories={dayData.goals.calories}
          goalProtein={dayData.goals.protein}
          goalCarbs={dayData.goals.carbs}
          goalFat={dayData.goals.fat}
        />
        <Pressable
          style={s.addBtn}
          onPress={() => setShowAddModal(true)}
          hitSlop={4}
        >
          <Feather name="plus" size={24} color={colors.primaryForeground} />
        </Pressable>
      </View>

      <AddFoodModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(entry) => addEntry(currentDateKey, entry)}
      />

      <EditEntryModal
        visible={!!editEntry}
        entry={editEntry}
        onClose={() => setEditEntry(null)}
        onSave={(entry) => updateEntry(currentDateKey, entry)}
        onDelete={(id) => removeEntry(currentDateKey, id)}
      />
    </View>
  );
}

function NotebookLines({ colors }: { colors: ReturnType<typeof useColors> }) {
  const lines = Array.from({ length: 30 }, (_, i) => i);
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {lines.map((i) => (
        <View
          key={i}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 44 + i * 32,
            height: 1,
            backgroundColor: colors.lineColor,
            opacity: 0.6,
          }}
        />
      ))}
      <View
        style={{
          position: "absolute",
          left: 20,
          top: 0,
          bottom: 0,
          width: 1.5,
          backgroundColor: "#e8b4a0",
          opacity: 0.5,
        }}
      />
    </View>
  );
}

const styles = (
  colors: ReturnType<typeof useColors>,
  insets: ReturnType<typeof useSafeAreaInsets>
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      paddingVertical: 10,
      backgroundColor: colors.background,
      zIndex: 10,
    },
    logoBox: {
      width: 36,
      height: 36,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    logoText: {
      fontSize: 22,
    },
    datePill: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      borderRadius: 50,
      paddingVertical: 6,
      paddingHorizontal: 10,
      gap: 6,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 1,
    },
    navArrow: {
      padding: 2,
    },
    dateText: {
      fontSize: 14,
      fontWeight: "600",
      color: colors.foreground,
      fontFamily: "Inter_600SemiBold",
      minWidth: 80,
      textAlign: "center",
    },
    headerRight: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    calBadge: {
      fontSize: 14,
      fontWeight: "700",
      color: colors.mutedForeground,
      fontFamily: "Inter_700Bold",
    },
    calBadgeFlame: {
      fontSize: 14,
      fontWeight: "700",
      color: colors.calories,
      fontFamily: "Inter_700Bold",
    },
    settingsBtn: {
      width: 34,
      height: 34,
      alignItems: "center",
      justifyContent: "center",
    },
    notebookWrapper: {
      flex: 1,
      backgroundColor: colors.paperTexture,
    },
    pageContent: {
      paddingHorizontal: 20,
      paddingTop: 8,
    },
    emptyState: {
      alignItems: "center",
      paddingTop: 80,
      gap: 10,
    },
    emptyTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.mutedForeground,
      fontFamily: "Inter_600SemiBold",
    },
    emptyText: {
      fontSize: 14,
      color: colors.border,
      fontFamily: "Inter_400Regular",
    },
    bottomBar: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingTop: 12,
      gap: 12,
      backgroundColor: colors.background,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    addBtn: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 8,
      elevation: 4,
    },
  });

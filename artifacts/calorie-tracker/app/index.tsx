import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import {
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
import { GlassContainerView, GlassView } from "@/components/GlassView";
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
    if (dayOffset >= 1) return;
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
    const isToday = offset === 0;

    return (
      <View style={{ width: SCREEN_WIDTH }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[
            s.pageContent,
            { paddingBottom: bottomPad + 120 },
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
      {/* Header with glass effect */}
      <GlassContainerView style={s.header}>
        <Pressable
          onPress={() => {
            flatListRef.current?.scrollToIndex({
              index: TODAY_INDEX,
              animated: true,
            });
            setDayOffset(0);
          }}
          hitSlop={8}
        >
          <GlassView
            style={s.logoBox}
            effect="clear"
            interactive
            colorScheme="light"
            borderRadius={10}
          >
            <Text style={s.logoText}>🐧</Text>
          </GlassView>
        </Pressable>

        {/* Date navigation pill */}
        <GlassView
          style={s.datePill}
          effect="regular"
          colorScheme="light"
          borderRadius={50}
          blurIntensity={70}
        >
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
        </GlassView>

        <View style={s.headerRight}>
          <GlassView
            style={s.calBadgePill}
            effect="clear"
            colorScheme="light"
            borderRadius={20}
            blurIntensity={50}
          >
            <Text style={s.calBadgeFlame}>
              🔥 {Math.round(totals.calories)}
            </Text>
          </GlassView>
          <Pressable
            onPress={() => router.push("/settings")}
            hitSlop={12}
          >
            <GlassView
              style={s.settingsGlass}
              effect="clear"
              interactive
              colorScheme="light"
              borderRadius={10}
            >
              <Feather name="settings" size={18} color={colors.foreground} />
            </GlassView>
          </Pressable>
        </View>
      </GlassContainerView>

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

      {/* Bottom bar with glass */}
      <GlassContainerView style={[s.bottomBar, { paddingBottom: bottomPad + 12 }]}>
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
          onPress={() => setShowAddModal(true)}
          hitSlop={4}
        >
          <GlassView
            style={s.addBtn}
            effect="regular"
            interactive
            colorScheme="light"
            tintColor={colors.primary}
            borderRadius={28}
          >
            <Feather name="plus" size={26} color="#fff" />
          </GlassView>
        </Pressable>
      </GlassContainerView>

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
      backgroundColor: `${colors.background}cc`,
      zIndex: 10,
    },
    logoBox: {
      width: 36,
      height: 36,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },
    logoText: {
      fontSize: 22,
    },
    datePill: {
      flexDirection: "row",
      alignItems: "center",
      borderRadius: 50,
      paddingVertical: 7,
      paddingHorizontal: 10,
      gap: 6,
      overflow: "hidden",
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
      gap: 6,
    },
    calBadgePill: {
      borderRadius: 20,
      paddingHorizontal: 10,
      paddingVertical: 6,
      overflow: "hidden",
    },
    calBadgeFlame: {
      fontSize: 13,
      fontWeight: "700",
      color: colors.calories,
      fontFamily: "Inter_700Bold",
    },
    settingsGlass: {
      width: 34,
      height: 34,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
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
      paddingTop: 14,
      gap: 12,
      backgroundColor: `${colors.background}cc`,
      borderTopWidth: 1,
      borderTopColor: `${colors.border}66`,
    },
    addBtn: {
      width: 54,
      height: 54,
      borderRadius: 27,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },
  });

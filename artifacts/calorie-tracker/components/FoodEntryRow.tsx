import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { FoodEntry } from "@/context/CalorieContext";
import { useColors } from "@/hooks/useColors";

interface Props {
  entry: FoodEntry;
  onDelete: (id: string) => void;
  onPress: (entry: FoodEntry) => void;
}

export function FoodEntryRow({ entry, onDelete, onPress }: Props) {
  const colors = useColors();
  const opacity = useRef(new Animated.Value(1)).current;

  const handleDelete = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.timing(opacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => onDelete(entry.id));
  };

  const s = styles(colors);

  const statusIndicator =
    entry.status === "thinking" ? (
      <Text style={s.statusText}>Thinking</Text>
    ) : entry.status === "estimate" ? (
      <View style={s.sourcesBadge}>
        <Feather name="zap" size={10} color={colors.accent} />
        <Text style={[s.sourcesText, { color: colors.accent }]}>
          {entry.calories} cal
        </Text>
      </View>
    ) : (
      <Text style={s.caloriesText}>{entry.calories} cal</Text>
    );

  return (
    <Animated.View style={[s.row, { opacity }]}>
      <View style={s.lineContainer}>
        <View style={s.line} />
      </View>
      <Pressable
        style={s.content}
        onPress={() => onPress(entry)}
        onLongPress={handleDelete}
      >
        <View style={s.nameRow}>
          <Text style={s.name} numberOfLines={3}>
            {entry.name}
          </Text>
          <View style={s.rightSide}>{statusIndicator}</View>
        </View>
        {(entry.protein > 0 || entry.carbs > 0 || entry.fat > 0) && (
          <View style={s.macroRow}>
            {entry.protein > 0 && (
              <MacroPill label="P" value={entry.protein} color={colors.protein} />
            )}
            {entry.carbs > 0 && (
              <MacroPill label="C" value={entry.carbs} color={colors.carbs} />
            )}
            {entry.fat > 0 && (
              <MacroPill label="F" value={entry.fat} color={colors.fat} />
            )}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

function MacroPill({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", marginRight: 10 }}>
      <Text
        style={{
          fontSize: 11,
          fontWeight: "700",
          color,
          fontFamily: "Inter_700Bold",
        }}
      >
        {label}
      </Text>
      <Text
        style={{
          fontSize: 11,
          color,
          marginLeft: 2,
          fontFamily: "Inter_400Regular",
        }}
      >
        {value}g
      </Text>
    </View>
  );
}

const styles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: colors.lineColor,
    },
    lineContainer: {
      width: 1,
      marginRight: 0,
    },
    line: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      width: 0,
    },
    content: {
      flex: 1,
    },
    nameRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    name: {
      flex: 1,
      fontSize: 15,
      color: colors.foreground,
      lineHeight: 20,
      paddingRight: 12,
      fontFamily: "Inter_400Regular",
    },
    rightSide: {
      alignItems: "flex-end",
      minWidth: 70,
    },
    caloriesText: {
      fontSize: 14,
      color: colors.mutedForeground,
      fontFamily: "Inter_400Regular",
    },
    statusText: {
      fontSize: 14,
      color: colors.mutedForeground,
      fontStyle: "italic",
      fontFamily: "Inter_400Regular",
    },
    sourcesBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 3,
    },
    sourcesText: {
      fontSize: 13,
      fontWeight: "600",
      fontFamily: "Inter_600SemiBold",
    },
    macroRow: {
      flexDirection: "row",
      marginTop: 5,
    },
  });

import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import React, { useRef } from "react";
import {
  Animated,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { theme } from "@/theme";
import { NutritionTotals } from "@/types";

interface Props {
  isEditing: boolean;
  inputText: string;
  onChangeText: (t: string) => void;
  onSubmit: () => void;
  onVoicePress: () => void;
  onImageSelected: (uri: string) => void;
  totals: NutritionTotals;
  goals: { dailyCalories: number };
}

export function ActionBar({
  isEditing,
  inputText,
  onChangeText,
  onSubmit,
  onVoicePress,
  onImageSelected,
  totals,
  goals,
}: Props) {
  const insets = useSafeAreaInsets();
  const inputRef = useRef<TextInput>(null);
  const pressScale = useRef(new Animated.Value(1)).current;

  const handleImagePick = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      onImageSelected(result.assets[0].uri);
    }
  };

  const handleSubmitPress = () => {
    if (!inputText.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Animated.sequence([
      Animated.timing(pressScale, { toValue: 0.92, duration: 80, useNativeDriver: true }),
      Animated.timing(pressScale, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start();
    onSubmit();
  };

  const remaining = Math.max(goals.dailyCalories - totals.calories, 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const content = (
    <View style={[s.inner, { paddingBottom: bottomPad + 8 }]}>
      {isEditing ? (
        <View style={s.editingRow}>
          <Pressable style={s.iconBtn} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onVoicePress(); }}>
            <Feather name="mic" size={20} color={theme.colors.textSecondary} />
          </Pressable>
          <Pressable style={s.iconBtn} onPress={handleImagePick}>
            <Feather name="camera" size={20} color={theme.colors.textSecondary} />
          </Pressable>
          <Pressable style={s.iconBtn} onPress={() => Keyboard.dismiss()}>
            <Feather name="chevron-down" size={20} color={theme.colors.textSecondary} />
          </Pressable>
          <View style={s.macroChips}>
            <Text style={[s.chip, { color: theme.colors.primary }]}>
              🔥 {Math.round(totals.calories)}
            </Text>
            <Text style={[s.chip, { color: theme.colors.protein }]}>
              P {totals.protein_g}g
            </Text>
          </View>
        </View>
      ) : null}

      <View style={s.inputRow}>
        <TextInput
          ref={inputRef}
          style={s.input}
          value={inputText}
          onChangeText={onChangeText}
          placeholder="Registre sua refeição..."
          placeholderTextColor={theme.colors.textMuted}
          multiline
          returnKeyType="send"
          onFocus={() => {}}
          onBlur={() => {}}
          blurOnSubmit={false}
        />
        <Animated.View style={{ transform: [{ scale: pressScale }] }}>
          <Pressable
            style={[s.sendBtn, !inputText.trim() && s.sendBtnDisabled]}
            onPress={handleSubmitPress}
            disabled={!inputText.trim()}
          >
            <Feather name="arrow-up" size={18} color={theme.colors.text} />
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );

  if (Platform.OS === "web") {
    return (
      <View style={[s.container, s.webContainer]}>
        {content}
      </View>
    );
  }

  return (
    <BlurView
      intensity={40}
      tint="dark"
      style={s.container}
    >
      <View style={s.border} />
      {content}
    </BlurView>
  );
}

const s = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    overflow: "hidden",
  },
  webContainer: {
    backgroundColor: "rgba(15,15,25,0.95)",
    borderTopWidth: 1,
    borderTopColor: theme.colors.glassBorder,
  },
  border: {
    height: 1,
    backgroundColor: theme.colors.glassBorder,
  },
  inner: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  editingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },
  iconBtn: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.glass,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.glassBorder,
  },
  macroChips: {
    flexDirection: "row",
    gap: theme.spacing.sm,
    marginLeft: "auto",
  },
  chip: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: theme.spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: theme.colors.glass,
    borderRadius: theme.radius.xl,
    borderWidth: 1,
    borderColor: theme.colors.glassBorder,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    fontSize: 16,
    color: theme.colors.text,
    fontFamily: "Inter_400Regular",
    maxHeight: 120,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  sendBtnDisabled: {
    backgroundColor: theme.colors.glass,
    shadowOpacity: 0,
  },
});

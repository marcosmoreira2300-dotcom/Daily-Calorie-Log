import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassView } from "@/components/GlassView";
import { useCalories } from "@/context/CalorieContext";
import { useColors } from "@/hooks/useColors";

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { defaultGoals, updateDefaultGoals } = useCalories();

  const [calories, setCalories] = useState(String(defaultGoals.calories));
  const [protein, setProtein] = useState(String(defaultGoals.protein));
  const [carbs, setCarbs] = useState(String(defaultGoals.carbs));
  const [fat, setFat] = useState(String(defaultGoals.fat));
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    updateDefaultGoals({
      calories: parseFloat(calories) || 2000,
      protein: parseFloat(protein) || 150,
      carbs: parseFloat(carbs) || 200,
      fat: parseFloat(fat) || 65,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const s = styles(colors, insets);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={[s.container]}
      contentContainerStyle={{ paddingTop: topPad + 20, paddingBottom: insets.bottom + 40 }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={s.headerRow}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <GlassView
            style={s.backGlass}
            effect="clear"
            interactive
            borderRadius={10}
            colorScheme="light"
          >
            <Feather name="arrow-left" size={20} color={colors.foreground} />
          </GlassView>
        </Pressable>
        <Text style={s.pageTitle}>Goals</Text>
        <View style={{ width: 36 }} />
      </View>

      <Text style={s.sectionTitle}>Daily Nutrition Goals</Text>
      <Text style={s.sectionSub}>
        Set your daily targets. These apply to all new days.
      </Text>

      <GlassView
        style={s.card}
        effect="regular"
        colorScheme="light"
        borderRadius={16}
        blurIntensity={70}
      >
        <GoalField
          label="Calories"
          unit="kcal"
          value={calories}
          onChange={setCalories}
          color={colors.calories}
          colors={colors}
        />
        <View style={s.divider} />
        <GoalField
          label="Protein"
          unit="g"
          value={protein}
          onChange={setProtein}
          color={colors.protein}
          colors={colors}
        />
        <View style={s.divider} />
        <GoalField
          label="Carbohydrates"
          unit="g"
          value={carbs}
          onChange={setCarbs}
          color={colors.carbs}
          colors={colors}
        />
        <View style={s.divider} />
        <GoalField
          label="Fat"
          unit="g"
          value={fat}
          onChange={setFat}
          color={colors.fat}
          colors={colors}
        />
      </GlassView>

      <Pressable
        style={[s.saveBtn, saved && { backgroundColor: colors.fat }]}
        onPress={handleSave}
      >
        {saved ? (
          <>
            <Feather name="check" size={18} color="#fff" />
            <Text style={s.saveBtnText}>Saved!</Text>
          </>
        ) : (
          <Text style={s.saveBtnText}>Save goals</Text>
        )}
      </Pressable>

      <GlassView
        style={s.infoCard}
        effect="clear"
        colorScheme="light"
        borderRadius={12}
        blurIntensity={50}
      >
        <Feather name="info" size={15} color={colors.mutedForeground} style={{ marginTop: 2 }} />
        <Text style={s.infoText}>
          Long press any food entry to delete it. Tap an entry to edit it.
        </Text>
      </GlassView>
    </ScrollView>
  );
}

function GoalField({
  label,
  unit,
  value,
  onChange,
  color,
  colors,
}: {
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
  color: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: 14 }}>
      <View style={{ width: 4, height: 36, borderRadius: 2, backgroundColor: color, marginRight: 14 }} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 12, color: colors.mutedForeground, fontFamily: "Inter_500Medium", marginBottom: 2 }}>
          {label}
        </Text>
        <TextInput
          value={value}
          onChangeText={onChange}
          keyboardType="numeric"
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: colors.foreground,
            fontFamily: "Inter_700Bold",
            padding: 0,
          }}
        />
      </View>
      <Text style={{ fontSize: 14, color: colors.mutedForeground, fontFamily: "Inter_400Regular" }}>
        {unit}
      </Text>
    </View>
  );
}

const styles = (colors: ReturnType<typeof useColors>, insets: ReturnType<typeof useSafeAreaInsets>) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: 20,
    },
    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 32,
    },
    backGlass: {
      width: 36,
      height: 36,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },
    pageTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.foreground,
      fontFamily: "Inter_700Bold",
    },
    sectionTitle: {
      fontSize: 22,
      fontWeight: "700",
      color: colors.foreground,
      fontFamily: "Inter_700Bold",
      marginBottom: 6,
    },
    sectionSub: {
      fontSize: 14,
      color: colors.mutedForeground,
      fontFamily: "Inter_400Regular",
      marginBottom: 20,
      lineHeight: 20,
    },
    card: {
      borderRadius: 16,
      paddingHorizontal: 18,
      marginBottom: 20,
      overflow: "hidden",
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
    },
    saveBtn: {
      backgroundColor: colors.primary,
      borderRadius: 14,
      paddingVertical: 16,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "center",
      gap: 8,
      marginBottom: 20,
    },
    saveBtnText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "700",
      fontFamily: "Inter_700Bold",
    },
    infoCard: {
      borderRadius: 12,
      padding: 16,
      flexDirection: "row",
      gap: 10,
      alignItems: "flex-start",
      overflow: "hidden",
    },
    infoText: {
      flex: 1,
      fontSize: 13,
      color: colors.mutedForeground,
      fontFamily: "Inter_400Regular",
      lineHeight: 18,
    },
  });

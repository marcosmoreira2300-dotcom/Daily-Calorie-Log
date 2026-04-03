import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Modal,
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
import { useColors } from "@/hooks/useColors";

interface Props {
  visible: boolean;
  onClose: () => void;
  onAdd: (entry: {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    timestamp: number;
    status: "confirmed";
  }) => void;
}

export function AddFoodModal({ visible, onClose, onAdd }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");
  const pressAnim = useRef(new Animated.Value(1)).current;

  const reset = () => {
    setName("");
    setCalories("");
    setProtein("");
    setCarbs("");
    setFat("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleAdd = () => {
    if (!name.trim() || !calories.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onAdd({
      name: name.trim(),
      calories: parseFloat(calories) || 0,
      protein: parseFloat(protein) || 0,
      carbs: parseFloat(carbs) || 0,
      fat: parseFloat(fat) || 0,
      timestamp: Date.now(),
      status: "confirmed",
    });
    reset();
    onClose();
  };

  const animatePress = (toValue: number) => {
    Animated.spring(pressAnim, {
      toValue,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const s = styles(colors, insets);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Pressable style={s.overlay} onPress={handleClose} />
        <GlassView
          style={s.sheet}
          borderRadius={24}
          blurIntensity={90}
          effect="regular"
          colorScheme="light"
        >
          <View style={s.handle} />
          <View style={s.header}>
            <Text style={s.title}>Add food</Text>
            <Pressable onPress={handleClose} hitSlop={12}>
              <Feather name="x" size={22} color={colors.mutedForeground} />
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={s.field}>
              <Text style={s.label}>Food name</Text>
              <TextInput
                style={s.input}
                value={name}
                onChangeText={setName}
                placeholder="e.g. Greek yogurt with honey"
                placeholderTextColor={colors.mutedForeground}
                returnKeyType="next"
                autoFocus
              />
            </View>

            <View style={s.field}>
              <Text style={s.label}>Calories</Text>
              <TextInput
                style={s.input}
                value={calories}
                onChangeText={setCalories}
                placeholder="kcal"
                placeholderTextColor={colors.mutedForeground}
                keyboardType="numeric"
                returnKeyType="next"
              />
            </View>

            <Text style={s.macroLabel}>Macros (optional)</Text>

            <View style={s.macroRow}>
              <View style={[s.field, { flex: 1 }]}>
                <Text style={[s.label, { color: colors.protein }]}>Protein</Text>
                <TextInput
                  style={s.input}
                  value={protein}
                  onChangeText={setProtein}
                  placeholder="g"
                  placeholderTextColor={colors.mutedForeground}
                  keyboardType="numeric"
                />
              </View>
              <View style={{ width: 10 }} />
              <View style={[s.field, { flex: 1 }]}>
                <Text style={[s.label, { color: colors.carbs }]}>Carbs</Text>
                <TextInput
                  style={s.input}
                  value={carbs}
                  onChangeText={setCarbs}
                  placeholder="g"
                  placeholderTextColor={colors.mutedForeground}
                  keyboardType="numeric"
                />
              </View>
              <View style={{ width: 10 }} />
              <View style={[s.field, { flex: 1 }]}>
                <Text style={[s.label, { color: colors.fat }]}>Fat</Text>
                <TextInput
                  style={s.input}
                  value={fat}
                  onChangeText={setFat}
                  placeholder="g"
                  placeholderTextColor={colors.mutedForeground}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <Animated.View style={{ transform: [{ scale: pressAnim }] }}>
              <Pressable
                style={[
                  s.addBtn,
                  { opacity: !name.trim() || !calories.trim() ? 0.4 : 1 },
                ]}
                onPress={handleAdd}
                onPressIn={() => animatePress(0.96)}
                onPressOut={() => animatePress(1)}
                disabled={!name.trim() || !calories.trim()}
              >
                <Text style={s.addBtnText}>Add to log</Text>
              </Pressable>
            </Animated.View>
          </ScrollView>
        </GlassView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = (colors: ReturnType<typeof useColors>, insets: ReturnType<typeof useSafeAreaInsets>) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.3)",
    },
    sheet: {
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingHorizontal: 20,
      paddingBottom: insets.bottom + 16,
      maxHeight: "80%",
      overflow: "hidden",
    },
    handle: {
      width: 36,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border,
      alignSelf: "center",
      marginTop: 10,
      marginBottom: 16,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
    },
    title: {
      fontSize: 20,
      fontWeight: "700",
      color: colors.foreground,
      fontFamily: "Inter_700Bold",
    },
    field: {
      marginBottom: 14,
    },
    label: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.mutedForeground,
      marginBottom: 6,
      textTransform: "uppercase",
      letterSpacing: 0.5,
      fontFamily: "Inter_600SemiBold",
    },
    macroLabel: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.mutedForeground,
      marginBottom: 10,
      textTransform: "uppercase",
      letterSpacing: 0.5,
      fontFamily: "Inter_600SemiBold",
    },
    input: {
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: 10,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 16,
      color: colors.foreground,
      backgroundColor: `${colors.background}99`,
      fontFamily: "Inter_400Regular",
    },
    macroRow: {
      flexDirection: "row",
      marginBottom: 20,
    },
    addBtn: {
      backgroundColor: colors.primary,
      borderRadius: 14,
      paddingVertical: 16,
      alignItems: "center",
      marginTop: 4,
    },
    addBtnText: {
      color: colors.primaryForeground,
      fontSize: 16,
      fontWeight: "700",
      fontFamily: "Inter_700Bold",
    },
  });

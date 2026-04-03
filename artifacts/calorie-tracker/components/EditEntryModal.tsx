import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useState } from "react";
import {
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
import { FoodEntry } from "@/context/CalorieContext";
import { useColors } from "@/hooks/useColors";

interface Props {
  visible: boolean;
  entry: FoodEntry | null;
  onClose: () => void;
  onSave: (entry: FoodEntry) => void;
  onDelete: (id: string) => void;
}

export function EditEntryModal({
  visible,
  entry,
  onClose,
  onSave,
  onDelete,
}: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");

  useEffect(() => {
    if (entry) {
      setName(entry.name);
      setCalories(String(entry.calories));
      setProtein(String(entry.protein));
      setCarbs(String(entry.carbs));
      setFat(String(entry.fat));
    }
  }, [entry]);

  const handleSave = () => {
    if (!entry) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onSave({
      ...entry,
      name: name.trim(),
      calories: parseFloat(calories) || 0,
      protein: parseFloat(protein) || 0,
      carbs: parseFloat(carbs) || 0,
      fat: parseFloat(fat) || 0,
      status: "confirmed",
    });
    onClose();
  };

  const handleDelete = () => {
    if (!entry) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    onDelete(entry.id);
    onClose();
  };

  const s = styles(colors, insets);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Pressable style={s.overlay} onPress={onClose} />
        <GlassView
          style={s.sheet}
          borderRadius={24}
          blurIntensity={90}
          effect="regular"
          colorScheme="light"
        >
          <View style={s.handle} />
          <View style={s.header}>
            <Text style={s.title}>Edit entry</Text>
            <Pressable onPress={onClose} hitSlop={12}>
              <Feather name="x" size={22} color={colors.mutedForeground} />
            </Pressable>
          </View>

          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <View style={s.field}>
              <Text style={s.label}>Food name</Text>
              <TextInput
                style={s.input}
                value={name}
                onChangeText={setName}
                placeholderTextColor={colors.mutedForeground}
                autoFocus
              />
            </View>

            <View style={s.field}>
              <Text style={s.label}>Calories</Text>
              <TextInput
                style={s.input}
                value={calories}
                onChangeText={setCalories}
                keyboardType="numeric"
                placeholderTextColor={colors.mutedForeground}
              />
            </View>

            <View style={s.macroRow}>
              <View style={[s.field, { flex: 1 }]}>
                <Text style={[s.label, { color: colors.protein }]}>Protein</Text>
                <TextInput
                  style={s.input}
                  value={protein}
                  onChangeText={setProtein}
                  keyboardType="numeric"
                  placeholder="g"
                  placeholderTextColor={colors.mutedForeground}
                />
              </View>
              <View style={{ width: 10 }} />
              <View style={[s.field, { flex: 1 }]}>
                <Text style={[s.label, { color: colors.carbs }]}>Carbs</Text>
                <TextInput
                  style={s.input}
                  value={carbs}
                  onChangeText={setCarbs}
                  keyboardType="numeric"
                  placeholder="g"
                  placeholderTextColor={colors.mutedForeground}
                />
              </View>
              <View style={{ width: 10 }} />
              <View style={[s.field, { flex: 1 }]}>
                <Text style={[s.label, { color: colors.fat }]}>Fat</Text>
                <TextInput
                  style={s.input}
                  value={fat}
                  onChangeText={setFat}
                  keyboardType="numeric"
                  placeholder="g"
                  placeholderTextColor={colors.mutedForeground}
                />
              </View>
            </View>

            <Pressable style={s.saveBtn} onPress={handleSave}>
              <Text style={s.saveBtnText}>Save changes</Text>
            </Pressable>

            <Pressable style={s.deleteBtn} onPress={handleDelete}>
              <Feather name="trash-2" size={16} color={colors.destructive} />
              <Text style={s.deleteBtnText}>Delete entry</Text>
            </Pressable>
          </ScrollView>
        </GlassView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = (colors: ReturnType<typeof useColors>, insets: ReturnType<typeof useSafeAreaInsets>) =>
  StyleSheet.create({
    overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)" },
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
    field: { marginBottom: 14 },
    label: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.mutedForeground,
      marginBottom: 6,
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
    macroRow: { flexDirection: "row", marginBottom: 20 },
    saveBtn: {
      backgroundColor: colors.primary,
      borderRadius: 14,
      paddingVertical: 16,
      alignItems: "center",
      marginBottom: 10,
    },
    saveBtnText: {
      color: colors.primaryForeground,
      fontSize: 16,
      fontWeight: "700",
      fontFamily: "Inter_700Bold",
    },
    deleteBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      paddingVertical: 12,
    },
    deleteBtnText: {
      color: colors.destructive,
      fontSize: 15,
      fontFamily: "Inter_500Medium",
    },
  });

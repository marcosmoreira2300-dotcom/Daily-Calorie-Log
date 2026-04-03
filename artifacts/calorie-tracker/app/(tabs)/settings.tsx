import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassCard } from "@/components/ui/GlassCard";
import { useJournal } from "@/store/journalStore";
import { useSettings } from "@/store/settingsStore";
import { theme } from "@/theme";
import { NutritionGoals } from "@/types";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { settings, updateGoals, clearAllData } = useSettings();
  const { isHydrated } = useJournal();

  const [calories, setCalories] = useState(String(settings.goals.dailyCalories));
  const [protein, setProtein] = useState(String(settings.goals.dailyProtein));
  const [carbs, setCarbs] = useState(String(settings.goals.dailyCarbs));
  const [fat, setFat] = useState(String(settings.goals.dailyFat));
  const [saved, setSaved] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleSave = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    updateGoals({
      dailyCalories: parseFloat(calories) || 2000,
      dailyProtein: parseFloat(protein) || 150,
      dailyCarbs: parseFloat(carbs) || 200,
      dailyFat: parseFloat(fat) || 65,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClearData = () => {
    Alert.alert(
      "Limpar todos os dados",
      "Isso removerá permanentemente todas as refeições e configurações. Continuar?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Limpar tudo",
          style: "destructive",
          onPress: async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            await clearAllData();
            setCalories("2000");
            setProtein("150");
            setCarbs("200");
            setFat("65");
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[s.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 16, paddingBottom: bottomPad + 40 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={s.inner}>
        <Text style={s.title}>Configurações</Text>

        {/* Goals section */}
        <Section title="Metas Diárias" icon="target">
          <GoalRow
            label="Calorias"
            unit="kcal"
            value={calories}
            onChange={setCalories}
            color={theme.colors.primary}
          />
          <Divider />
          <GoalRow
            label="Proteína"
            unit="g"
            value={protein}
            onChange={setProtein}
            color={theme.colors.protein}
          />
          <Divider />
          <GoalRow
            label="Carboidratos"
            unit="g"
            value={carbs}
            onChange={setCarbs}
            color={theme.colors.carbs}
          />
          <Divider />
          <GoalRow
            label="Gordura"
            unit="g"
            value={fat}
            onChange={setFat}
            color={theme.colors.fat}
          />

          <Pressable
            style={[s.saveBtn, saved && s.savedBtn]}
            onPress={handleSave}
          >
            {saved ? (
              <>
                <Feather name="check" size={16} color={theme.colors.text} />
                <Text style={s.saveBtnText}>Salvo!</Text>
              </>
            ) : (
              <Text style={s.saveBtnText}>Salvar metas</Text>
            )}
          </Pressable>
        </Section>

        {/* Parser info */}
        <Section title="Análise de Refeições" icon="cpu">
          <InfoRow
            icon="zap"
            label="Parser de texto"
            subtitle="Identifica alimentos em português com base local"
            badge="Ativo"
            badgeColor={theme.colors.protein}
          />
          <Divider />
          <InfoRow
            icon="mic"
            label="Entrada por voz"
            subtitle="Registre refeições falando"
            badge="Em breve"
            badgeColor={theme.colors.textMuted}
          />
          <Divider />
          <InfoRow
            icon="camera"
            label="Análise por foto"
            subtitle="Identifique alimentos por imagem"
            badge="Em breve"
            badgeColor={theme.colors.textMuted}
          />
        </Section>

        {/* Data section */}
        <Section title="Dados e Privacidade" icon="shield">
          <InfoRow
            icon="hard-drive"
            label="Armazenamento local"
            subtitle="Todos os dados ficam no seu dispositivo"
            badge="100% privado"
            badgeColor={theme.colors.protein}
          />
          <Divider />
          <Pressable style={s.dangerRow} onPress={handleClearData}>
            <Feather name="trash-2" size={16} color={theme.colors.error} />
            <View style={{ flex: 1 }}>
              <Text style={[s.dangerLabel]}>Limpar todos os dados</Text>
              <Text style={s.dangerSub}>Remove refeições e configurações permanentemente</Text>
            </View>
          </Pressable>
        </Section>

        <View style={s.footer}>
          <Text style={s.footerText}>NutriDiário · v1.0</Text>
          <Text style={s.footerSub}>
            Plug de IA: substitua nutritionParser.ts por chamada à API de sua escolha
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <View>
      <View style={s.sectionHeader}>
        <Feather name={icon as any} size={14} color={theme.colors.textMuted} />
        <Text style={s.sectionTitle}>{title}</Text>
      </View>
      <GlassCard style={s.sectionCard}>
        <View style={s.sectionInner}>{children}</View>
      </GlassCard>
    </View>
  );
}

function GoalRow({ label, unit, value, onChange, color }: {
  label: string; unit: string; value: string; onChange: (v: string) => void; color: string;
}) {
  return (
    <View style={s.goalRow}>
      <View style={[s.colorBar, { backgroundColor: color }]} />
      <View style={{ flex: 1 }}>
        <Text style={s.goalLabel}>{label}</Text>
        <TextInput
          value={value}
          onChangeText={onChange}
          keyboardType="numeric"
          style={[s.goalInput, { color }]}
        />
      </View>
      <Text style={s.goalUnit}>{unit}</Text>
    </View>
  );
}

function InfoRow({ icon, label, subtitle, badge, badgeColor }: {
  icon: string; label: string; subtitle: string; badge: string; badgeColor: string;
}) {
  return (
    <View style={s.infoRow}>
      <View style={s.infoIcon}>
        <Feather name={icon as any} size={15} color={theme.colors.textSecondary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.infoLabel}>{label}</Text>
        <Text style={s.infoSub}>{subtitle}</Text>
      </View>
      <View style={[s.badge, { borderColor: badgeColor }]}>
        <Text style={[s.badgeText, { color: badgeColor }]}>{badge}</Text>
      </View>
    </View>
  );
}

function Divider() {
  return <View style={{ height: 1, backgroundColor: theme.colors.separator }} />;
}

const s = StyleSheet.create({
  container: { flex: 1 },
  inner: {
    paddingHorizontal: theme.spacing.xl,
    gap: theme.spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: theme.colors.text,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
    paddingLeft: 2,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
    fontFamily: "Inter_600SemiBold",
  },
  sectionCard: {},
  sectionInner: {
    gap: 0,
    overflow: "hidden",
  },
  goalRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  colorBar: {
    width: 3,
    height: 36,
    borderRadius: 2,
  },
  goalLabel: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontFamily: "Inter_500Medium",
    marginBottom: 2,
  },
  goalInput: {
    fontSize: 22,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
    padding: 0,
  },
  goalUnit: {
    fontSize: 14,
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  saveBtn: {
    backgroundColor: theme.colors.primary,
    marginHorizontal: theme.spacing.lg,
    marginVertical: theme.spacing.md,
    borderRadius: theme.radius.lg,
    paddingVertical: 14,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  savedBtn: {
    backgroundColor: theme.colors.protein,
  },
  saveBtnText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.glass,
    alignItems: "center",
    justifyContent: "center",
  },
  infoLabel: {
    fontSize: 15,
    color: theme.colors.text,
    fontFamily: "Inter_500Medium",
  },
  infoSub: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.radius.full,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
    fontFamily: "Inter_600SemiBold",
  },
  dangerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  dangerLabel: {
    fontSize: 15,
    color: theme.colors.error,
    fontFamily: "Inter_500Medium",
  },
  dangerSub: {
    fontSize: 12,
    color: theme.colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  footer: {
    alignItems: "center",
    paddingTop: 12,
    gap: 6,
  },
  footerText: {
    fontSize: 13,
    color: theme.colors.textMuted,
    fontFamily: "Inter_500Medium",
  },
  footerSub: {
    fontSize: 11,
    color: theme.colors.textDisabled,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    paddingHorizontal: 24,
    lineHeight: 16,
  },
});

import { createContext, useContext } from "react";
import { AppSettings, NutritionGoals } from "@/types";

export interface SettingsState {
  settings: AppSettings;
  updateGoals: (goals: NutritionGoals) => void;
  clearAllData: () => void;
  isHydrated: boolean;
}

export const SettingsContext = createContext<SettingsState | null>(null);

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings requires SettingsProvider");
  return ctx;
}

import React, { useState, useCallback, useEffect } from "react";
import { SettingsContext } from "./settingsStore";
import { AppSettings, NutritionGoals } from "@/types";
import { storage } from "@/services/storage";

const DEFAULT_SETTINGS: AppSettings = {
  goals: {
    dailyCalories: 2000,
    dailyProtein: 150,
    dailyCarbs: 200,
    dailyFat: 65,
  },
  theme: "dark",
  language: "pt",
};

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    storage.getSettings().then((saved) => {
      if (saved) setSettings(saved);
      setIsHydrated(true);
    });
  }, []);

  const updateGoals = useCallback((goals: NutritionGoals) => {
    setSettings((prev) => {
      const updated = { ...prev, goals };
      storage.saveSettings(updated);
      return updated;
    });
  }, []);

  const clearAllData = useCallback(async () => {
    await storage.clearAll();
    setSettings(DEFAULT_SETTINGS);
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, updateGoals, clearAllData, isHydrated }}>
      {children}
    </SettingsContext.Provider>
  );
}

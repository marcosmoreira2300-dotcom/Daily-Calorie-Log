import AsyncStorage from "@react-native-async-storage/async-storage";
import { MealEntry, AppSettings } from "@/types";

const KEYS = {
  ENTRIES: "@nf_entries_v1",
  SETTINGS: "@nf_settings_v1",
  SELECTED_DATE: "@nf_selected_date_v1",
};

export const storage = {
  async getEntries(): Promise<Record<string, MealEntry[]>> {
    try {
      const raw = await AsyncStorage.getItem(KEYS.ENTRIES);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  },

  async saveEntries(entries: Record<string, MealEntry[]>): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.ENTRIES, JSON.stringify(entries));
    } catch {}
  },

  async getSettings(): Promise<AppSettings | null> {
    try {
      const raw = await AsyncStorage.getItem(KEYS.SETTINGS);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  async saveSettings(settings: AppSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    } catch {}
  },

  async getSelectedDate(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(KEYS.SELECTED_DATE);
    } catch {
      return null;
    }
  },

  async saveSelectedDate(date: string): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.SELECTED_DATE, date);
    } catch {}
  },

  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(Object.values(KEYS));
    } catch {}
  },
};

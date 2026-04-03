import { createContext, useContext } from "react";
import { MealEntry, ParsedResult, NutritionTotals } from "@/types";

export interface JournalState {
  entries: Record<string, MealEntry[]>;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  addEntry: (rawText: string, date?: string) => string;
  updateParsedResult: (id: string, date: string, result: ParsedResult) => void;
  removeEntry: (id: string, date: string) => void;
  getEntriesByDate: (date: string) => MealEntry[];
  getDailyTotals: (date: string) => NutritionTotals;
  isHydrated: boolean;
}

export const JournalContext = createContext<JournalState | null>(null);

export function useJournal() {
  const ctx = useContext(JournalContext);
  if (!ctx) throw new Error("useJournal requires JournalProvider");
  return ctx;
}

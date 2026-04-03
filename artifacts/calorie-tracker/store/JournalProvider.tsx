import React, { useState, useCallback, useEffect } from "react";
import { JournalContext } from "./journalStore";
import { MealEntry, ParsedResult, NutritionTotals } from "@/types";
import { storage } from "@/services/storage";
import { getDateKey } from "@/services/dateUtils";

function genId() {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

export function JournalProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<Record<string, MealEntry[]>>({});
  const [selectedDate, setSelectedDateState] = useState(getDateKey());
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    Promise.all([storage.getEntries(), storage.getSelectedDate()]).then(
      ([savedEntries, savedDate]) => {
        if (savedEntries) setEntries(savedEntries);
        if (savedDate) setSelectedDateState(savedDate);
        setIsHydrated(true);
      }
    );
  }, []);

  const setSelectedDate = useCallback((date: string) => {
    setSelectedDateState(date);
    storage.saveSelectedDate(date);
  }, []);

  const addEntry = useCallback(
    (rawText: string, date?: string): string => {
      const id = genId();
      const targetDate = date ?? selectedDate;
      const newEntry: MealEntry = {
        id,
        date: targetDate,
        createdAt: new Date().toISOString(),
        rawText,
        isProcessing: true,
      };
      setEntries((prev) => {
        const dayEntries = prev[targetDate] ?? [];
        const updated = { ...prev, [targetDate]: [...dayEntries, newEntry] };
        storage.saveEntries(updated);
        return updated;
      });
      return id;
    },
    [selectedDate]
  );

  const updateParsedResult = useCallback(
    (id: string, date: string, result: ParsedResult) => {
      setEntries((prev) => {
        const dayEntries = prev[date] ?? [];
        const updated = {
          ...prev,
          [date]: dayEntries.map((e) =>
            e.id === id ? { ...e, parsedResult: result, isProcessing: false } : e
          ),
        };
        storage.saveEntries(updated);
        return updated;
      });
    },
    []
  );

  const removeEntry = useCallback((id: string, date: string) => {
    setEntries((prev) => {
      const dayEntries = prev[date] ?? [];
      const updated = { ...prev, [date]: dayEntries.filter((e) => e.id !== id) };
      storage.saveEntries(updated);
      return updated;
    });
  }, []);

  const getEntriesByDate = useCallback(
    (date: string): MealEntry[] => entries[date] ?? [],
    [entries]
  );

  const getDailyTotals = useCallback(
    (date: string): NutritionTotals => {
      const dayEntries = entries[date] ?? [];
      return dayEntries.reduce(
        (acc, e) => {
          if (!e.parsedResult) return acc;
          return {
            calories: acc.calories + e.parsedResult.totals.calories,
            protein_g: Math.round((acc.protein_g + e.parsedResult.totals.protein_g) * 10) / 10,
            carbs_g: Math.round((acc.carbs_g + e.parsedResult.totals.carbs_g) * 10) / 10,
            fat_g: Math.round((acc.fat_g + e.parsedResult.totals.fat_g) * 10) / 10,
          };
        },
        { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 }
      );
    },
    [entries]
  );

  return (
    <JournalContext.Provider
      value={{
        entries,
        selectedDate,
        setSelectedDate,
        addEntry,
        updateParsedResult,
        removeEntry,
        getEntriesByDate,
        getDailyTotals,
        isHydrated,
      }}
    >
      {children}
    </JournalContext.Provider>
  );
}

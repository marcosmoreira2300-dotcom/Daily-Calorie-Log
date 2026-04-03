import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  timestamp: number;
  dateKey: string;
  status?: "confirmed" | "thinking" | "estimate";
}

export interface DayGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface DayData {
  entries: FoodEntry[];
  goals: DayGoals;
}

interface CalorieContextType {
  currentDateIndex: number;
  setCurrentDateIndex: (idx: number) => void;
  getDayData: (dateKey: string) => DayData;
  addEntry: (dateKey: string, entry: Omit<FoodEntry, "id" | "dateKey">) => void;
  removeEntry: (dateKey: string, entryId: string) => void;
  updateEntry: (dateKey: string, entry: FoodEntry) => void;
  updateGoals: (dateKey: string, goals: DayGoals) => void;
  getDayTotals: (dateKey: string) => {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  defaultGoals: DayGoals;
  updateDefaultGoals: (goals: DayGoals) => void;
  allDays: { [dateKey: string]: DayData };
}

const DEFAULT_GOALS: DayGoals = {
  calories: 2000,
  protein: 150,
  carbs: 200,
  fat: 65,
};

const CalorieContext = createContext<CalorieContextType | null>(null);

const STORAGE_KEY = "@calorie_tracker_v2";
const GOALS_KEY = "@calorie_goals_v2";

export function CalorieProvider({ children }: { children: React.ReactNode }) {
  const [allDays, setAllDays] = useState<{ [dateKey: string]: DayData }>({});
  const [defaultGoals, setDefaultGoals] = useState<DayGoals>(DEFAULT_GOALS);
  const [currentDateIndex, setCurrentDateIndex] = useState(0);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        try {
          setAllDays(JSON.parse(raw));
        } catch {}
      }
    });
    AsyncStorage.getItem(GOALS_KEY).then((raw) => {
      if (raw) {
        try {
          setDefaultGoals(JSON.parse(raw));
        } catch {}
      }
    });
  }, []);

  const persist = useCallback((data: { [dateKey: string]: DayData }) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, []);

  const getDayData = useCallback(
    (dateKey: string): DayData => {
      return (
        allDays[dateKey] ?? {
          entries: [],
          goals: defaultGoals,
        }
      );
    },
    [allDays, defaultGoals]
  );

  const addEntry = useCallback(
    (dateKey: string, entry: Omit<FoodEntry, "id" | "dateKey">) => {
      const newEntry: FoodEntry = {
        ...entry,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        dateKey,
      };
      setAllDays((prev) => {
        const day = prev[dateKey] ?? { entries: [], goals: defaultGoals };
        const updated = {
          ...prev,
          [dateKey]: {
            ...day,
            entries: [...day.entries, newEntry],
          },
        };
        persist(updated);
        return updated;
      });
    },
    [defaultGoals, persist]
  );

  const removeEntry = useCallback(
    (dateKey: string, entryId: string) => {
      setAllDays((prev) => {
        const day = prev[dateKey];
        if (!day) return prev;
        const updated = {
          ...prev,
          [dateKey]: {
            ...day,
            entries: day.entries.filter((e) => e.id !== entryId),
          },
        };
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const updateEntry = useCallback(
    (dateKey: string, entry: FoodEntry) => {
      setAllDays((prev) => {
        const day = prev[dateKey];
        if (!day) return prev;
        const updated = {
          ...prev,
          [dateKey]: {
            ...day,
            entries: day.entries.map((e) => (e.id === entry.id ? entry : e)),
          },
        };
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const updateGoals = useCallback(
    (dateKey: string, goals: DayGoals) => {
      setAllDays((prev) => {
        const day = prev[dateKey] ?? { entries: [], goals };
        const updated = {
          ...prev,
          [dateKey]: { ...day, goals },
        };
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const updateDefaultGoals = useCallback(
    (goals: DayGoals) => {
      setDefaultGoals(goals);
      AsyncStorage.setItem(GOALS_KEY, JSON.stringify(goals));
    },
    []
  );

  const getDayTotals = useCallback(
    (dateKey: string) => {
      const day = getDayData(dateKey);
      return day.entries.reduce(
        (acc, e) => ({
          calories: acc.calories + (e.calories || 0),
          protein: acc.protein + (e.protein || 0),
          carbs: acc.carbs + (e.carbs || 0),
          fat: acc.fat + (e.fat || 0),
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 }
      );
    },
    [getDayData]
  );

  return (
    <CalorieContext.Provider
      value={{
        currentDateIndex,
        setCurrentDateIndex,
        getDayData,
        addEntry,
        removeEntry,
        updateEntry,
        updateGoals,
        getDayTotals,
        defaultGoals,
        updateDefaultGoals,
        allDays,
      }}
    >
      {children}
    </CalorieContext.Provider>
  );
}

export function useCalories() {
  const ctx = useContext(CalorieContext);
  if (!ctx) throw new Error("useCalories must be used inside CalorieProvider");
  return ctx;
}

export function getDateKey(offset: number = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split("T")[0];
}

export function formatDateLabel(offset: number): string {
  if (offset === 0) return "Today";
  if (offset === -1) return "Yesterday";
  if (offset === 1) return "Tomorrow";
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

import { ParsedItem, ParsedResult, NutritionTotals } from "@/types";
import { FOOD_DATABASE, findFoodByName } from "./mockFoodDatabase";

const QUANTITY_WORDS: Record<string, number> = {
  "um": 1, "uma": 1, "1": 1,
  "dois": 2, "duas": 2, "2": 2,
  "três": 3, "tres": 3, "3": 3,
  "quatro": 4, "4": 4,
  "cinco": 5, "5": 5,
  "meia": 0.5, "meio": 0.5,
};

function extractQuantityAndGrams(text: string): { quantity: number; grams: number | null; cleanText: string } {
  let quantity = 1;
  let grams: number | null = null;
  let cleanText = text.trim();

  const gramsMatch = cleanText.match(/(\d+(?:[.,]\d+)?)\s*g(?:ramas?)?\b/i);
  if (gramsMatch) {
    grams = parseFloat(gramsMatch[1].replace(",", "."));
    cleanText = cleanText.replace(gramsMatch[0], "").trim();
  }

  const mlMatch = cleanText.match(/(\d+(?:[.,]\d+)?)\s*ml\b/i);
  if (mlMatch) {
    grams = parseFloat(mlMatch[1].replace(",", "."));
    cleanText = cleanText.replace(mlMatch[0], "").trim();
  }

  const numberMatch = cleanText.match(/^(\d+(?:[.,]\d+)?)\s+/);
  if (numberMatch && !grams) {
    quantity = parseFloat(numberMatch[1].replace(",", "."));
    cleanText = cleanText.replace(numberMatch[0], "").trim();
  }

  for (const [word, val] of Object.entries(QUANTITY_WORDS)) {
    const regex = new RegExp(`^${word}\\s+`, "i");
    if (regex.test(cleanText)) {
      quantity = val;
      cleanText = cleanText.replace(regex, "").trim();
      break;
    }
  }

  return { quantity, grams, cleanText };
}

function splitIntoSegments(raw: string): string[] {
  return raw
    .toLowerCase()
    .split(/,|;|\be\b|\bcom\b|\bde\b(?!\s+\d)/g)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function calcNutrition(food: ReturnType<typeof findFoodByName>, grams: number) {
  if (!food) return { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 };
  const ratio = grams / 100;
  return {
    calories: Math.round(food.caloriesPer100g * ratio),
    protein_g: Math.round(food.protein_gPer100g * ratio * 10) / 10,
    carbs_g: Math.round(food.carbs_gPer100g * ratio * 10) / 10,
    fat_g: Math.round(food.fat_gPer100g * ratio * 10) / 10,
  };
}

export function parseNaturalText(rawText: string): ParsedResult {
  const segments = splitIntoSegments(rawText);
  const items: ParsedItem[] = [];

  for (const segment of segments) {
    const { quantity, grams, cleanText } = extractQuantityAndGrams(segment);
    const food = findFoodByName(cleanText);

    if (food) {
      const actualGrams = grams ?? food.defaultGrams * quantity;
      const nutrition = calcNutrition(food, actualGrams);
      items.push({
        name: food.name,
        quantityText: grams
          ? `${grams}g`
          : quantity !== 1
          ? `${quantity}x`
          : "1 porção",
        grams: actualGrams,
        ...nutrition,
        confidence: 0.85,
      });
    } else if (cleanText.length > 2) {
      items.push({
        name: cleanText.charAt(0).toUpperCase() + cleanText.slice(1),
        quantityText: grams ? `${grams}g` : quantity !== 1 ? `${quantity}x` : "1x",
        grams: grams ?? 100,
        calories: 0,
        protein_g: 0,
        carbs_g: 0,
        fat_g: 0,
        confidence: 0.2,
      });
    }
  }

  const totals: NutritionTotals = items.reduce(
    (acc, item) => ({
      calories: acc.calories + item.calories,
      protein_g: Math.round((acc.protein_g + item.protein_g) * 10) / 10,
      carbs_g: Math.round((acc.carbs_g + item.carbs_g) * 10) / 10,
      fat_g: Math.round((acc.fat_g + item.fat_g) * 10) / 10,
    }),
    { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 }
  );

  return { items, totals };
}

export async function parseWithDelay(rawText: string): Promise<ParsedResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(parseNaturalText(rawText));
    }, 800 + Math.random() * 600);
  });
}

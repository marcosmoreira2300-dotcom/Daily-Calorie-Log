export interface FoodItem {
  name: string;
  aliases: string[];
  caloriesPer100g: number;
  protein_gPer100g: number;
  carbs_gPer100g: number;
  fat_gPer100g: number;
  defaultGrams: number;
}

export const FOOD_DATABASE: FoodItem[] = [
  {
    name: "Arroz branco cozido",
    aliases: ["arroz", "arroz branco", "arroz cozido"],
    caloriesPer100g: 130,
    protein_gPer100g: 2.7,
    carbs_gPer100g: 28.1,
    fat_gPer100g: 0.3,
    defaultGrams: 150,
  },
  {
    name: "Feijão preto cozido",
    aliases: ["feijão", "feijao", "feijão preto", "feijao preto", "feijão cozido"],
    caloriesPer100g: 77,
    protein_gPer100g: 4.5,
    carbs_gPer100g: 14.0,
    fat_gPer100g: 0.5,
    defaultGrams: 100,
  },
  {
    name: "Ovo inteiro",
    aliases: ["ovo", "ovos", "ovo cozido", "ovo frito", "ovo mexido"],
    caloriesPer100g: 143,
    protein_gPer100g: 13.0,
    carbs_gPer100g: 1.1,
    fat_gPer100g: 9.5,
    defaultGrams: 60,
  },
  {
    name: "Frango grelhado",
    aliases: ["frango", "frango grelhado", "peito de frango", "frango assado", "frango cozido"],
    caloriesPer100g: 165,
    protein_gPer100g: 31.0,
    carbs_gPer100g: 0.0,
    fat_gPer100g: 3.6,
    defaultGrams: 150,
  },
  {
    name: "Banana",
    aliases: ["banana", "bananas"],
    caloriesPer100g: 89,
    protein_gPer100g: 1.1,
    carbs_gPer100g: 22.8,
    fat_gPer100g: 0.3,
    defaultGrams: 120,
  },
  {
    name: "Pão francês",
    aliases: ["pão", "pao", "pão francês", "pao frances", "pãozinho", "paozinho"],
    caloriesPer100g: 300,
    protein_gPer100g: 9.4,
    carbs_gPer100g: 58.0,
    fat_gPer100g: 3.1,
    defaultGrams: 50,
  },
  {
    name: "Café sem açúcar",
    aliases: ["café", "cafe", "café preto", "cafezinho"],
    caloriesPer100g: 2,
    protein_gPer100g: 0.1,
    carbs_gPer100g: 0.0,
    fat_gPer100g: 0.0,
    defaultGrams: 200,
  },
  {
    name: "Leite integral",
    aliases: ["leite", "leite integral", "leite desnatado"],
    caloriesPer100g: 61,
    protein_gPer100g: 3.2,
    carbs_gPer100g: 4.8,
    fat_gPer100g: 3.3,
    defaultGrams: 200,
  },
  {
    name: "Carne bovina grelhada",
    aliases: ["carne", "bife", "carne bovina", "carne vermelha", "alcatra", "filé"],
    caloriesPer100g: 219,
    protein_gPer100g: 26.0,
    carbs_gPer100g: 0.0,
    fat_gPer100g: 12.7,
    defaultGrams: 150,
  },
  {
    name: "Batata frita",
    aliases: ["batata frita", "batata", "batatas fritas", "fritas"],
    caloriesPer100g: 312,
    protein_gPer100g: 3.4,
    carbs_gPer100g: 41.4,
    fat_gPer100g: 15.0,
    defaultGrams: 150,
  },
  {
    name: "Macarrão cozido",
    aliases: ["macarrão", "macarrao", "massa", "espaguete", "pasta"],
    caloriesPer100g: 131,
    protein_gPer100g: 4.5,
    carbs_gPer100g: 26.1,
    fat_gPer100g: 0.9,
    defaultGrams: 150,
  },
  {
    name: "Iogurte natural",
    aliases: ["iogurte", "yogurte", "iogurte natural"],
    caloriesPer100g: 61,
    protein_gPer100g: 3.5,
    carbs_gPer100g: 6.8,
    fat_gPer100g: 1.7,
    defaultGrams: 170,
  },
  {
    name: "Queijo mussarela",
    aliases: ["queijo", "mussarela", "mozzarela"],
    caloriesPer100g: 280,
    protein_gPer100g: 28.0,
    carbs_gPer100g: 2.2,
    fat_gPer100g: 17.0,
    defaultGrams: 30,
  },
  {
    name: "Laranja",
    aliases: ["laranja", "laranjas"],
    caloriesPer100g: 47,
    protein_gPer100g: 0.9,
    carbs_gPer100g: 11.7,
    fat_gPer100g: 0.1,
    defaultGrams: 150,
  },
  {
    name: "Maçã",
    aliases: ["maçã", "maca", "maçãs"],
    caloriesPer100g: 52,
    protein_gPer100g: 0.3,
    carbs_gPer100g: 13.8,
    fat_gPer100g: 0.2,
    defaultGrams: 150,
  },
  {
    name: "Salada verde",
    aliases: ["salada", "alface", "folhas verdes"],
    caloriesPer100g: 15,
    protein_gPer100g: 1.4,
    carbs_gPer100g: 2.0,
    fat_gPer100g: 0.2,
    defaultGrams: 80,
  },
  {
    name: "Aveia",
    aliases: ["aveia", "flocos de aveia"],
    caloriesPer100g: 389,
    protein_gPer100g: 16.9,
    carbs_gPer100g: 66.3,
    fat_gPer100g: 6.9,
    defaultGrams: 40,
  },
  {
    name: "Whey protein",
    aliases: ["whey", "proteína", "proteina", "shake de proteína"],
    caloriesPer100g: 380,
    protein_gPer100g: 75.0,
    carbs_gPer100g: 10.0,
    fat_gPer100g: 5.0,
    defaultGrams: 30,
  },
  {
    name: "Azeite de oliva",
    aliases: ["azeite", "azeite de oliva", "óleo de oliva"],
    caloriesPer100g: 884,
    protein_gPer100g: 0.0,
    carbs_gPer100g: 0.0,
    fat_gPer100g: 100.0,
    defaultGrams: 10,
  },
  {
    name: "Batata doce cozida",
    aliases: ["batata doce", "inhame"],
    caloriesPer100g: 86,
    protein_gPer100g: 1.6,
    carbs_gPer100g: 20.1,
    fat_gPer100g: 0.1,
    defaultGrams: 150,
  },
];

export function findFoodByName(query: string): FoodItem | null {
  const q = query.toLowerCase().trim();
  for (const food of FOOD_DATABASE) {
    for (const alias of food.aliases) {
      if (q.includes(alias) || alias.includes(q)) {
        return food;
      }
    }
  }
  return null;
}

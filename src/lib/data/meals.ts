/**
 * Sağlıklı öğünler — yemek kartlarını buradan düzenleyin.
 * Fotoğraf: public/ klasörüne at → image: "/dosya.jpg"
 */

export type MealCategory = "kahvalti" | "ogle" | "aksam" | "ara";

export interface Meal {
  id: number;
  name: string;
  category: MealCategory;
  calories: number;
  description: string;
  image: string;
}

export const mealCategories = [
  { id: "kahvalti" as const, label: "Kahvaltı" },
  { id: "ogle" as const, label: "Öğle Yemeği" },
  { id: "aksam" as const, label: "Akşam Yemeği" },
  { id: "ara" as const, label: "Ara Öğün" },
];

export const meals: Meal[] = [
  {
    id: 1,
    name: "Avokado & Yumurta Tost",
    category: "kahvalti",
    calories: 320,
    description: "Tam tahıllı ekmek, avokado, haşlanmış yumurta",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80",
  },
  {
    id: 2,
    name: "Yulaf Lapası & Meyve",
    category: "kahvalti",
    calories: 280,
    description: "Yulaf, badem sütü, çilek ve bal",
    image: "/yulaf.jpg",
  },
  {
    id: 3,
    name: "Izgara Tavuk Salata",
    category: "ogle",
    calories: 380,
    description: "Marul, domates, ızgara tavuk, zeytinyağı",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
  },
  {
    id: 4,
    name: "Quinoa Bowl",
    category: "ogle",
    calories: 420,
    description: "Quinoa, avokado, nohut, sebzeler",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
  },
  {
    id: 5,
    name: "Fırında Somon",
    category: "aksam",
    calories: 450,
    description: "Somond fileto, brokoli, tatlı patates",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
  },
  {
    id: 6,
    name: "Sebze Güveç",
    category: "aksam",
    calories: 290,
    description: "Mevsim sebzeleri, zeytinyağı, baharatlar",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
  },
  {
    id: 7,
    name: "Badem & Kuru Meyve",
    category: "ara",
    calories: 180,
    description: "Çiğ badem, kuru kayısı, ceviz",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80",
  },
  {
    id: 8,
    name: "Smoothie Bowl",
    category: "ara",
    calories: 220,
    description: "Muz, yaban mersini, chia tohumu",
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&q=80",
  },
];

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

export const services = [
  {
    id: 1,
    title: "Kilo Verme",
    description: "Bilimsel temelli, sürdürülebilir kilo verme programları ile hedeflerinize ulaşın.",
    icon: "scale",
  },
  {
    id: 2,
    title: "Kilo Alma",
    description: "Sağlıklı kilo alımı için kişiye özel beslenme planları.",
    icon: "trending-up",
  },
  {
    id: 3,
    title: "Sporcu Beslenmesi",
    description: "Performansınızı artıracak profesyonel sporcu beslenme danışmanlığı.",
    icon: "dumbbell",
  },
  {
    id: 4,
    title: "Kurumsal Danışmanlık",
    description: "Şirketiniz için kurumsal beslenme ve wellness programları.",
    icon: "building",
  },
  {
    id: 5,
    title: "Gebelik Beslenmesi",
    description: "Anne ve bebek sağlığı için özel gebelik beslenme programları.",
    icon: "heart",
  },
  {
    id: 6,
    title: "Online Diyet Programı",
    description: "Evden takip edebileceğiniz online diyet ve danışmanlık hizmeti.",
    icon: "monitor",
  },
];

export const stats = [
  { label: "Danışan Sayısı", value: 2500, suffix: "+" },
  { label: "Yıllık Deneyim", value: 12, suffix: "" },
  { label: "Başarı Oranı", value: 98, suffix: "%" },
];

export const credentials = [
  { title: "Eğitim", items: ["Hacettepe Üniversitesi Beslenme ve Diyetetik", "Yüksek Lisans - Klinik Beslenme"] },
  { title: "Uzmanlık Alanları", items: ["Kilo Yönetimi", "Sporcu Beslenmesi", "Gebelik Beslenmesi", "Metabolik Hastalıklar"] },
  { title: "Sertifikalar", items: ["Türkiye Diyetisyenler Derneği Üyesi", "Sporcu Beslenmesi Sertifikası", "Online Danışmanlık Sertifikası"] },
];

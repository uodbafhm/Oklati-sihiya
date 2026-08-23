export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface IngredientGrams {
  name: string;
  nameAr: string;
  grams: number; // base grams per person
  unit: string; // 'غرام' | 'حبة' | 'مل' | 'ملعقة' | 'كأس'
  note?: string;
  pricePerPortion?: number;
}

export interface MealItem {
  id?: string;
  name: string;
  nameFr?: string;
  emoji: string;
  color: string;
  detail: string;
  category?: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'any';
  prepTime?: string;
  calories?: number;
  protein?: string;
  proteinGrams?: number;
  carbsGrams?: number;
  fatGrams?: number;
  fiberGrams?: number;
  estimatedPriceMAD?: number;
  ingredientsWithGrams?: IngredientGrams[];
  ingredients?: string[];
  steps?: string[];
  benefits?: string[];
  isCustom?: boolean;
}

export interface DayPlanSlot {
  dayIndex: number; // 0, 1, 2...
  dayNameAr: string; // e.g. "الاثنين" or "اليوم 1"
  dayNameFr?: string;
  breakfast: MealItem;
  lunch: MealItem;
  dinner: MealItem;
  notes?: string;
}

export interface CustomMealPlan {
  id: string;
  title: string;
  description?: string;
  durationDays: number; // e.g. 7, 14, 30
  createdAt: string;
  isCompleted?: boolean;
  completedAt?: string;
  days: DayPlanSlot[];
}

export interface DayMeals {
  id: DayOfWeek;
  day: string;
  dayAr: string;
  dayFr: string;
  breakfast: MealItem;
  lunch: MealItem;
  dinner: MealItem;
}

export interface GroceryItem {
  id: string;
  name: string;
  nameAr: string;
  baseQty: number; // For 1 person in grams or count or liters
  unit: string;
  unitAr: string;
  pricePerUnit: number; // in MAD
  isCustom?: boolean;
}

export interface GroceryCategory {
  id: string;
  title: string;
  titleAr: string;
  icon: string;
  color: string;
  bgColor: string;
  items: GroceryItem[];
}

export interface TipItem {
  id: number;
  icon: string;
  title: string;
  titleFr?: string;
  description: string;
  tag: 'توفير' | 'صحة' | 'تغذية' | 'عملي';
  tagColor: string;
}

export type ActivityType = 'walk' | 'rope' | 'cardio' | 'walk_outside' | 'light_walk' | 'rest' | 'rest_sunday';

export interface UserSupplement {
  id: string;
  name: string;
  brand?: string;
  dosage: string; // e.g. "حبة واحدة (1 comprimé)"
  time: 'morning' | 'afternoon' | 'evening' | 'bedtime' | 'with_meal';
  timeLabelAr: string; // e.g. "الليل 🌙 21:00"
  timeString?: string;
  purpose?: string;
  isActive: boolean; // currently taking or paused
  isCustom?: boolean;
}

export interface DailyHabitChecklist {
  meals: {
    breakfast: boolean;
    lunch: boolean;
    dinner: boolean;
  };
  waterGlasses: number; // 0 to 8
  supplements?: {
    morning?: boolean; // legacy
    evening?: boolean; // legacy
  };
  supplementsTaken?: Record<string, boolean>; // map supplement id -> boolean
  activity: ActivityType | null;
  habits: {
    reading: boolean;
    newPlace: boolean;
    solvedProblem: boolean;
    mainGoal: boolean;
    coldMessage: boolean;
  };
  notes?: string;
}

export interface DayHistoryRecord {
  date: string; // YYYY-MM-DD
  dayNameAr: string;
  score: number; // 0 to 100%
  completedItems: number;
  totalItems: number;
  data: DailyHabitChecklist;
  savedAt: string;
}

export interface AppSettings {
  householdSize: number; // 1 to 8
  budgetPerPerson: number; // default 15 MAD
  notifications: boolean;
  darkMode: boolean;
  language: 'ar' | 'fr' | 'darija';
  supplements?: UserSupplement[];
}


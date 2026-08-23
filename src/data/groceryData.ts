import { GroceryCategory } from '../types';

export const GROCERY_CATEGORIES: GroceryCategory[] = [
  {
    id: 'legumes',
    title: 'Légumineuses & Céréales',
    titleAr: 'القطاني والحبوب',
    icon: '🫘',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200',
    items: [
      {
        id: 'foul',
        name: 'Foul sec (Bissara)',
        nameAr: 'فول يابس (بصارة)',
        baseQty: 380, // g per person/week
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.018 // 18 DH/kg -> 0.018/g
      },
      {
        id: 'lentils',
        name: 'Lentilles brunes',
        nameAr: 'عدس بلدي',
        baseQty: 260,
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.018
      },
      {
        id: 'loubia',
        name: 'Haricots blancs (Loubia)',
        nameAr: 'لوبيا بيضاء',
        baseQty: 260,
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.020
      },
      {
        id: 'belboula',
        name: 'Orge moulu (Belboula)',
        nameAr: 'بلبولة الشعير',
        baseQty: 260,
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.014
      },
      {
        id: 'flour',
        name: 'Farine complète (Pain)',
        nameAr: 'دقيق القمح الكامل للخبز',
        baseQty: 600,
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.009
      }
    ]
  },
  {
    id: 'vegetables',
    title: 'Légumes Frais & Herbes',
    titleAr: 'الخضر الطازجة والأعشاب',
    icon: '🥦',
    color: 'text-teal-700',
    bgColor: 'bg-teal-50 border-teal-200',
    items: [
      {
        id: 'potatoes',
        name: 'Pommes de terre',
        nameAr: 'بطاطس طرية',
        baseQty: 1000,
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.0045 // 4.5 DH/kg
      },
      {
        id: 'onions',
        name: 'Oignons',
        nameAr: 'بصل أحمر/أبيض',
        baseQty: 900,
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.005 // 5 DH/kg
      },
      {
        id: 'tomatoes',
        name: 'Tomates fraîches',
        nameAr: 'طماطم حمراء طازجة',
        baseQty: 800,
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.006 // 6 DH/kg
      },
      {
        id: 'mixed_veg',
        name: 'Légumes mélangés (Carottes, Courgettes, Épinards)',
        nameAr: 'خضر مشكلة (خيزو، قرعة، سبانخ، كرنب)',
        baseQty: 850,
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.0055
      },
      {
        id: 'garlic',
        name: 'Ail rouge',
        nameAr: 'ثوم أحمر بلدي',
        baseQty: 50,
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.035
      },
      {
        id: 'herbs',
        name: 'Coriandre + Persil + Céleri',
        nameAr: 'ربطة قزبر، معدنوس، كرفس',
        baseQty: 1.5,
        unit: 'ربطات',
        unitAr: 'ربطة',
        pricePerUnit: 2.0
      }
    ]
  },
  {
    id: 'fish',
    title: 'Sardines & Poissons',
    titleAr: 'السردين والأسماك الطازجة',
    icon: '🐟',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50 border-blue-200',
    items: [
      {
        id: 'sardines',
        name: 'Sardines fraîches du port',
        nameAr: 'سردين طازج (كواير ومشوي)',
        baseQty: 600,
        unit: 'غرام',
        unitAr: 'غرام',
        pricePerUnit: 0.020 // 20 DH/kg
      }
    ]
  },
  {
    id: 'dairy_eggs',
    title: 'Œufs, Lait & Essentiels',
    titleAr: 'البيض واللبن والأساسيات',
    icon: '🥚',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200',
    items: [
      {
        id: 'eggs',
        name: 'Œufs frais',
        nameAr: 'بيض طازج',
        baseQty: 8,
        unit: 'حبات',
        unitAr: 'حبة',
        pricePerUnit: 1.30
      },
      {
        id: 'lben_milk',
        name: 'Lben & Lait frais',
        nameAr: 'لبن مغربي وحليب طازج',
        baseQty: 1.25,
        unit: 'لتر',
        unitAr: 'لتر',
        pricePerUnit: 7.50
      },
      {
        id: 'olive_oil',
        name: 'Huile d\'olive vierge',
        nameAr: 'زيت زيتون بكر ممتاز',
        baseQty: 150,
        unit: 'مللتر',
        unitAr: 'مل',
        pricePerUnit: 0.085
      },
      {
        id: 'spices_tea',
        name: 'Épices (Cumin, Paprika, Sel) & Thé/Menthe',
        nameAr: 'توابل (كمون، تحميرة، ملح) وأتاي ونعناع',
        baseQty: 1,
        unit: 'حصة',
        unitAr: 'حصة',
        pricePerUnit: 5.0
      }
    ]
  }
];

export const DAILY_BUDGET_PER_PERSON = 15; // 15 MAD per person per day
export const WEEKLY_BUDGET_PER_PERSON = 105; // 105 MAD per person per week
export const MONTHLY_BUDGET_PER_PERSON = 450; // 450 MAD per person per month

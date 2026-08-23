import { CustomMealPlan, DayPlanSlot, MealItem } from '../types';
import { RECIPES_MAP, RECIPES_LIBRARY } from './recipesLibrary';

export const DAYS_ARABIC = [
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
  'الأحد'
];

export const DAYS_FRENCH = [
  'Lundi',
  'Mardi',
  'Mercredi',
  'Jeudi',
  'Vendredi',
  'Samedi',
  'Dimanche'
];

export const DEFAULT_DARWICH_PLAN: CustomMealPlan = {
  id: 'plan_darwich_default_7d',
  title: 'خطة طعام الدرويش المتنوعة (7 أيام)',
  description: 'خطة أسبوعية متوازنة مع فطور متناوب (مرة بيصارة 🫘 ومرة خبز كامل 🥖) وغداء وعشاء متنوع (~15 درهم/يوم)',
  durationDays: 7,
  createdAt: new Date().toISOString(),
  isCompleted: false,
  days: [
    {
      dayIndex: 0,
      dayNameAr: 'الاثنين',
      dayNameFr: 'Lundi',
      breakfast: RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0],
      lunch: RECIPES_MAP['lc_lentils_celery'] || RECIPES_LIBRARY[6],
      dinner: RECIPES_MAP['dn_tomato_eggs'] || RECIPES_LIBRARY[15]
    },
    {
      dayIndex: 1,
      dayNameAr: 'الثلاثاء',
      dayNameFr: 'Mardi',
      breakfast: RECIPES_MAP['bf_bissara_classic'] || RECIPES_LIBRARY[1],
      lunch: RECIPES_MAP['lc_loubia_classic'] || RECIPES_LIBRARY[7],
      dinner: RECIPES_MAP['dn_eggs_lben_bread'] || RECIPES_LIBRARY[16]
    },
    {
      dayIndex: 2,
      dayNameAr: 'الأربعاء',
      dayNameFr: 'Mercredi',
      breakfast: RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0],
      lunch: RECIPES_MAP['lc_sardine_balls'] || RECIPES_LIBRARY[8],
      dinner: RECIPES_MAP['dn_veg_veloute'] || RECIPES_LIBRARY[17]
    },
    {
      dayIndex: 3,
      dayNameAr: 'الخميس',
      dayNameFr: 'Jeudi',
      breakfast: RECIPES_MAP['bf_bissara_classic'] || RECIPES_LIBRARY[1],
      lunch: RECIPES_MAP['lc_lentils_spinach'] || RECIPES_LIBRARY[12],
      dinner: RECIPES_MAP['dn_tomato_eggs'] || RECIPES_LIBRARY[15]
    },
    {
      dayIndex: 4,
      dayNameAr: 'الجمعة',
      dayNameFr: 'Vendredi',
      breakfast: RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0],
      lunch: RECIPES_MAP['lc_sardine_grilled'] || RECIPES_LIBRARY[9],
      dinner: RECIPES_MAP['dn_belboula_evening'] || RECIPES_LIBRARY[18]
    },
    {
      dayIndex: 5,
      dayNameAr: 'السبت',
      dayNameFr: 'Samedi',
      breakfast: RECIPES_MAP['bf_bissara_classic'] || RECIPES_LIBRARY[1],
      lunch: RECIPES_MAP['lc_chickpea_tagine'] || RECIPES_LIBRARY[10],
      dinner: RECIPES_MAP['dn_eggs_lben_bread'] || RECIPES_LIBRARY[16]
    },
    {
      dayIndex: 6,
      dayNameAr: 'الأحد',
      dayNameFr: 'Dimanche',
      breakfast: RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0],
      lunch: RECIPES_MAP['lc_yellow_rice_veg'] || RECIPES_LIBRARY[11],
      dinner: RECIPES_MAP['dn_vermicelli_milk'] || RECIPES_LIBRARY[19]
    }
  ]
};

export const PRESET_TEMPLATES: {
  id: string;
  name: string;
  description: string;
  durationDays: number;
  generate: () => DayPlanSlot[];
}[] = [
  {
    id: 'tpl_alternating_bissara_bread',
    name: 'خطة الفطور المتناوب: يوم بيصارة 🫘 ويوم خبز وفرماج 🥖',
    description: 'تناوب يومي مثالي للفطور: يوم بيصارة فول بزيت الزيتون، ويوم فطور الخبز الكامل والفرماج والبيض.',
    durationDays: 7,
    generate: () => DEFAULT_DARWICH_PLAN.days
  },
  {
    id: 'tpl_standard_darwich',
    name: 'خطة أسبوع الدرويش المتنوعة (7 أيام)',
    description: 'أفضل توازن بين القطاني، السردين، البيض، الحبوب الكاملة والحسوات الدافئة مع فطور متناوب.',
    durationDays: 7,
    generate: () => DEFAULT_DARWICH_PLAN.days
  },
  {
    id: 'tpl_fixed_breakfast',
    name: 'خطة الفطور الاقتصادي الموحد (خبز + فرماجة + بيضة + أتاي)',
    description: 'الفطور ثابت كل يوم كما طلبت، مع تنويع كامل في وجبات الغداء والعشاء.',
    durationDays: 7,
    generate: () => {
      const bFast = RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0];
      const lunches = [
        RECIPES_MAP['lc_lentils_celery'] || RECIPES_LIBRARY[6],
        RECIPES_MAP['lc_sardine_balls'] || RECIPES_LIBRARY[8],
        RECIPES_MAP['lc_loubia_classic'] || RECIPES_LIBRARY[7],
        RECIPES_MAP['lc_sardine_grilled'] || RECIPES_LIBRARY[9],
        RECIPES_MAP['lc_chickpea_tagine'] || RECIPES_LIBRARY[10],
        RECIPES_MAP['lc_lentils_spinach'] || RECIPES_LIBRARY[12],
        RECIPES_MAP['lc_yellow_rice_veg'] || RECIPES_LIBRARY[11]
      ];
      const dinners = [
        RECIPES_MAP['dn_tomato_eggs'] || RECIPES_LIBRARY[15],
        RECIPES_MAP['dn_eggs_lben_bread'] || RECIPES_LIBRARY[16],
        RECIPES_MAP['dn_veg_veloute'] || RECIPES_LIBRARY[17],
        RECIPES_MAP['dn_belboula_evening'] || RECIPES_LIBRARY[18],
        RECIPES_MAP['dn_tomato_eggs'] || RECIPES_LIBRARY[15],
        RECIPES_MAP['dn_vermicelli_milk'] || RECIPES_LIBRARY[19],
        RECIPES_MAP['dn_green_salad_cheese'] || RECIPES_LIBRARY[20]
      ];

      return DAYS_ARABIC.map((dayAr, idx) => ({
        dayIndex: idx,
        dayNameAr: dayAr,
        dayNameFr: DAYS_FRENCH[idx],
        breakfast: { ...bFast },
        lunch: { ...lunches[idx % lunches.length] },
        dinner: { ...dinners[idx % dinners.length] }
      }));
    }
  },
  {
    id: 'tpl_savings_max',
    name: 'خطة التوفير القصوى (12 درهم/يوم)',
    description: 'أرخص وجبات غنية بالبروتين والطاقة (عدس، لوبيا، بيصارة، بيض، حسوة).',
    durationDays: 7,
    generate: () => {
      const bFasts = [
        RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0],
        RECIPES_MAP['bf_bissara_classic'] || RECIPES_LIBRARY[1],
        RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0],
        RECIPES_MAP['bf_bissara_classic'] || RECIPES_LIBRARY[1],
        RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0],
        RECIPES_MAP['bf_bissara_classic'] || RECIPES_LIBRARY[1],
        RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0]
      ];
      const lunches = [
        RECIPES_MAP['lc_lentils_celery'] || RECIPES_LIBRARY[6],
        RECIPES_MAP['lc_loubia_classic'] || RECIPES_LIBRARY[7],
        RECIPES_MAP['lc_sardine_grilled'] || RECIPES_LIBRARY[9],
        RECIPES_MAP['lc_lentils_spinach'] || RECIPES_LIBRARY[12],
        RECIPES_MAP['lc_chickpea_tagine'] || RECIPES_LIBRARY[10],
        RECIPES_MAP['lc_loubia_classic'] || RECIPES_LIBRARY[7],
        RECIPES_MAP['lc_sardine_balls'] || RECIPES_LIBRARY[8]
      ];
      const dinners = [
        RECIPES_MAP['dn_tomato_eggs'] || RECIPES_LIBRARY[15],
        RECIPES_MAP['dn_eggs_lben_bread'] || RECIPES_LIBRARY[16],
        RECIPES_MAP['dn_belboula_evening'] || RECIPES_LIBRARY[18],
        RECIPES_MAP['dn_veg_veloute'] || RECIPES_LIBRARY[17],
        RECIPES_MAP['dn_eggs_lben_bread'] || RECIPES_LIBRARY[16],
        RECIPES_MAP['dn_tomato_eggs'] || RECIPES_LIBRARY[15],
        RECIPES_MAP['dn_vermicelli_milk'] || RECIPES_LIBRARY[19]
      ];

      return DAYS_ARABIC.map((dayAr, idx) => ({
        dayIndex: idx,
        dayNameAr: dayAr,
        dayNameFr: DAYS_FRENCH[idx],
        breakfast: { ...bFasts[idx] },
        lunch: { ...lunches[idx] },
        dinner: { ...dinners[idx] }
      }));
    }
  },
  {
    id: 'tpl_short_3days',
    name: 'خطة قصيرة سريعة (3 أيام)',
    description: 'جدول مصغر لمدة 3 أيام لتجربة الوجبات وتدويرها بسهولة.',
    durationDays: 3,
    generate: () => [
      {
        dayIndex: 0,
        dayNameAr: 'اليوم الأول',
        breakfast: RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0],
        lunch: RECIPES_MAP['lc_lentils_celery'] || RECIPES_LIBRARY[6],
        dinner: RECIPES_MAP['dn_tomato_eggs'] || RECIPES_LIBRARY[15]
      },
      {
        dayIndex: 1,
        dayNameAr: 'اليوم الثاني',
        breakfast: RECIPES_MAP['bf_belboula_milk'] || RECIPES_LIBRARY[2],
        lunch: RECIPES_MAP['lc_sardine_balls'] || RECIPES_LIBRARY[8],
        dinner: RECIPES_MAP['dn_eggs_lben_bread'] || RECIPES_LIBRARY[16]
      },
      {
        dayIndex: 2,
        dayNameAr: 'اليوم الثالث',
        breakfast: RECIPES_MAP['bf_bissara_classic'] || RECIPES_LIBRARY[1],
        lunch: RECIPES_MAP['lc_loubia_classic'] || RECIPES_LIBRARY[7],
        dinner: RECIPES_MAP['dn_veg_veloute'] || RECIPES_LIBRARY[17]
      }
    ]
  }
];

export function createEmptyPlan(title: string, durationDays: number, description?: string): CustomMealPlan {
  const days: DayPlanSlot[] = [];
  const defaultBfast = RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0];
  const defaultLunch = RECIPES_MAP['lc_lentils_celery'] || RECIPES_LIBRARY[6];
  const defaultDinner = RECIPES_MAP['dn_tomato_eggs'] || RECIPES_LIBRARY[15];

  for (let i = 0; i < durationDays; i++) {
    const dayLabel = durationDays === 7 && i < 7 
      ? DAYS_ARABIC[i] 
      : `اليوم ${i + 1}`;
    const dayFr = durationDays === 7 && i < 7 ? DAYS_FRENCH[i] : `Jour ${i + 1}`;

    days.push({
      dayIndex: i,
      dayNameAr: dayLabel,
      dayNameFr: dayFr,
      breakfast: { ...defaultBfast },
      lunch: { ...defaultLunch },
      dinner: { ...defaultDinner }
    });
  }

  return {
    id: `plan_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    title: title || `خطة طعام جديدة (${durationDays} أيام)`,
    description: description || 'خطة طعام صحية مخصصة وموزونة بالغرامات',
    durationDays,
    createdAt: new Date().toISOString(),
    isCompleted: false,
    days
  };
}

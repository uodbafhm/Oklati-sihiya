import { UserSupplement } from '../types';

export const DEFAULT_USER_SUPPLEMENTS: UserSupplement[] = [
  {
    id: 'mivolis_mg_ca_d3',
    name: 'Mivolis (Magnesium + Calcium + D3)',
    brand: 'Mivolis (dm)',
    dosage: 'حبة واحدة بعد العشاء (1 comprimé)',
    time: 'evening',
    timeLabelAr: 'الليل 🌙 21:00',
    timeString: '21:00',
    purpose: 'ماغنيسيوم وكالسيوم وفيتامين D3 لتهدئة الأعصاب، استشفاء العضلات، ومساعدة النوم العميق والاسترخاء.',
    isActive: true, // Currently taking: 1 pill of Mivolis until finished
    isCustom: false
  },
  {
    id: 'mivolis_a_z',
    name: 'Mivolis / Doppelherz A-Z (Multivitamins)',
    brand: 'Mivolis / Doppelherz A-Z',
    dosage: 'حبة واحدة صباحاً مع الفطور (1 comprimé)',
    time: 'morning',
    timeLabelAr: 'الصباح 🌅 07:30',
    timeString: '07:30',
    purpose: 'فيتامينات متعددة ومعادن شاملة (B-Complex, C, E, Zinc) لمنح النشاط الذهني والبدني طوال اليوم.',
    isActive: false, // Inactive until Mivolis Mg+Ca+D3 is finished
    isCustom: false
  },
  {
    id: 'omega_3_fish_oil',
    name: 'Omega 3 (زيت السمك النقي)',
    brand: 'Mivolis / Doppelherz',
    dosage: 'كبسولة واحدة مع وجبة الغداء',
    time: 'afternoon',
    timeLabelAr: 'الغداء 🍲 13:30',
    timeString: '13:30',
    purpose: 'أحماض دهنية أوميغا 3 لصحة القلب، الذاكرة، نضارة البشرة، وليونة المفاصل.',
    isActive: false,
    isCustom: false
  },
  {
    id: 'vitamin_c_zinc',
    name: 'فيتامين C + الزنك (Vitamine C + Zinc)',
    brand: 'Mivolis',
    dosage: 'قرص فوار أو حبة واحدة مع الفطور',
    time: 'morning',
    timeLabelAr: 'الصباح 🌅 08:00',
    timeString: '08:00',
    purpose: 'لتقوية الجهاز المناعي وتعزيز امتصاص الحديد من القطاني ومقاومة التعب والإرهاق.',
    isActive: false,
    isCustom: false
  },
  {
    id: 'spiruline_maroc',
    name: 'سبيرولينا طبيعية (Spiruline)',
    brand: 'طبيعي / Coopérative',
    dosage: 'حبتان أو غرام واحد صباحاً',
    time: 'morning',
    timeLabelAr: 'الصباح 🌅 07:30',
    timeString: '07:30',
    purpose: 'طحالب غنية بالبروتين النباتي والحديد الطبيعي ومضادات الأكسدة.',
    isActive: false,
    isCustom: false
  }
];

export const TIME_SLOT_OPTIONS = [
  { id: 'morning', labelAr: 'الصباح 🌅 07:30', defaultTime: '07:30' },
  { id: 'afternoon', labelAr: 'الغداء 🍲 13:30', defaultTime: '13:30' },
  { id: 'evening', labelAr: 'الليل 🌙 21:00', defaultTime: '21:00' },
  { id: 'bedtime', labelAr: 'قبل النوم 🛏️ 22:30', defaultTime: '22:30' },
  { id: 'with_meal', labelAr: 'مع أي وجبة رئيسية 🍽️', defaultTime: '12:00' }
] as const;

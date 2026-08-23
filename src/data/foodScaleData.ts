export interface FoodScaleItem {
  id: string;
  nameAr: string;
  nameFr: string;
  category: 'nuts' | 'grains_bread' | 'dairy_eggs' | 'protein' | 'fats_oils' | 'fruits_veg' | 'legumes';
  categoryAr: string;
  emoji: string;
  defaultGrams: number;
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  fiberPer100g: number;
  calciumMgPer100g?: number;
  magnesiumMgPer100g?: number;
  estimatedPriceMADPer100g?: number;
  servingPresets: {
    labelAr: string;
    grams: number;
  }[];
  bestTime: 'morning' | 'lunch' | 'dinner' | 'night' | 'any';
  bestTimeNoteAr?: string;
}

export interface WeighedFoodLogEntry {
  id: string;
  foodId: string;
  foodNameAr: string;
  emoji: string;
  grams: number;
  timeSlot: 'morning' | 'lunch' | 'dinner' | 'night';
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  calciumMg?: number;
  magnesiumMg?: number;
  priceMAD?: number;
  loggedAt: string; // ISO string
}

export const FOOD_SCALE_DATABASE: FoodScaleItem[] = [
  // 1. المكسرات والفواكه الجافة (Nuts & Dried Fruits)
  {
    id: 'food_cashew',
    nameAr: 'كاجو (كاشو طبيعي)',
    nameFr: 'Noix de cajou',
    category: 'nuts',
    categoryAr: 'مكسرات وفواكه جافة',
    emoji: '🥜',
    defaultGrams: 30,
    caloriesPer100g: 553,
    proteinPer100g: 18.2,
    carbsPer100g: 30.2,
    fatPer100g: 43.8,
    fiberPer100g: 3.3,
    calciumMgPer100g: 37,
    magnesiumMgPer100g: 292,
    estimatedPriceMADPer100g: 14.0,
    servingPresets: [
      { labelAr: 'قبضة يد (~15 حبة)', grams: 25 },
      { labelAr: 'سناك متوسط (30g)', grams: 30 },
      { labelAr: 'حصة ليلية مع الشاي (20g)', grams: 20 },
      { labelAr: 'حفنة كبيرة (50g)', grams: 50 }
    ],
    bestTime: 'night',
    bestTimeNoteAr: 'ممتاز ليلاً أو بين الوجبات، غني بالماغنيسيوم والزنك والدهون المفيدة للقلب والدماغ.'
  },
  {
    id: 'food_almonds',
    nameAr: 'لوز بلدي أو مقشر',
    nameFr: 'Amandes',
    category: 'nuts',
    categoryAr: 'مكسرات وفواكه جافة',
    emoji: '🌰',
    defaultGrams: 30,
    caloriesPer100g: 579,
    proteinPer100g: 21.2,
    carbsPer100g: 21.6,
    fatPer100g: 49.9,
    fiberPer100g: 12.5,
    calciumMgPer100g: 269,
    magnesiumMgPer100g: 270,
    estimatedPriceMADPer100g: 11.0,
    servingPresets: [
      { labelAr: 'حوالي 12 حبة', grams: 15 },
      { labelAr: 'حصة يومية مثالية (~23 حبة)', grams: 30 },
      { labelAr: 'حفنة كبيرة (50g)', grams: 50 },
      { labelAr: '100 غرام كاملة', grams: 100 }
    ],
    bestTime: 'night',
    bestTimeNoteAr: 'رائع في الليل أو الصباح. غني بالكالسيوم والماغنيسيوم وفيتامين E لراحة العضلات.'
  },
  {
    id: 'food_walnuts',
    nameAr: 'كركاع (جوز)',
    nameFr: 'Noix',
    category: 'nuts',
    categoryAr: 'مكسرات وفواكه جافة',
    emoji: '🧠',
    defaultGrams: 25,
    caloriesPer100g: 654,
    proteinPer100g: 15.2,
    carbsPer100g: 13.7,
    fatPer100g: 65.2,
    fiberPer100g: 6.7,
    calciumMgPer100g: 98,
    magnesiumMgPer100g: 158,
    estimatedPriceMADPer100g: 13.0,
    servingPresets: [
      { labelAr: '4 حبات كركاع (~8 أنصاف)', grams: 20 },
      { labelAr: 'حصة مع الفطور أو الليل (30g)', grams: 30 },
      { labelAr: 'حصة رياضية (45g)', grams: 45 }
    ],
    bestTime: 'any',
    bestTimeNoteAr: 'أقوى مصدر طبيعي لأوميغا 3 النباتي لتقوية الذاكرة وصحة الشرايين.'
  },
  {
    id: 'food_peanuts',
    nameAr: 'كاوكاو بلدي محمر (فول سوداني)',
    nameFr: 'Cacahuètes',
    category: 'nuts',
    categoryAr: 'مكسرات وفواكه جافة',
    emoji: '🥜',
    defaultGrams: 30,
    caloriesPer100g: 567,
    proteinPer100g: 25.8,
    carbsPer100g: 16.1,
    fatPer100g: 49.2,
    fiberPer100g: 8.5,
    calciumMgPer100g: 92,
    magnesiumMgPer100g: 168,
    estimatedPriceMADPer100g: 3.5,
    servingPresets: [
      { labelAr: 'حفنة يد صغيرة (25g)', grams: 25 },
      { labelAr: 'سناك اقتصادي قوي (40g)', grams: 40 },
      { labelAr: 'كاس عنبة كاوكاو (~80g)', grams: 80 }
    ],
    bestTime: 'any',
    bestTimeNoteAr: 'أرخص وأغنى مكسرات بالبروتين (26g لكل 100g). طاقة ونمو عضلي للدرويش.'
  },
  {
    id: 'food_dates',
    nameAr: 'تمر مغربي (مجهول أو بوفقوس)',
    nameFr: 'Dattes',
    category: 'nuts',
    categoryAr: 'مكسرات وفواكه جافة',
    emoji: '🌴',
    defaultGrams: 30,
    caloriesPer100g: 282,
    proteinPer100g: 2.5,
    carbsPer100g: 75.0,
    fatPer100g: 0.4,
    fiberPer100g: 8.0,
    calciumMgPer100g: 64,
    magnesiumMgPer100g: 54,
    estimatedPriceMADPer100g: 3.0,
    servingPresets: [
      { labelAr: '3 تمرات سنة (~30g)', grams: 30 },
      { labelAr: '5 تمرات طاقة (~50g)', grams: 50 },
      { labelAr: '7 تمرات (~70g)', grams: 70 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'ممتاز في الصباح قبل الرياضة أو مع الحليب واللبن لرفع الطاقة السريعة والألياف.'
  },
  {
    id: 'food_raisins',
    nameAr: 'زبيب أسود أو أشقر',
    nameFr: 'Raisins secs',
    category: 'nuts',
    categoryAr: 'مكسرات وفواكه جافة',
    emoji: '🍇',
    defaultGrams: 25,
    caloriesPer100g: 299,
    proteinPer100g: 3.1,
    carbsPer100g: 79.2,
    fatPer100g: 0.5,
    fiberPer100g: 3.7,
    calciumMgPer100g: 50,
    magnesiumMgPer100g: 32,
    estimatedPriceMADPer100g: 4.5,
    servingPresets: [
      { labelAr: 'ملعقة كبيرة (15g)', grams: 15 },
      { labelAr: 'حفنة صغيرة (30g)', grams: 30 },
      { labelAr: 'إضافة للشوفان (20g)', grams: 20 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'غني بالحديد ومضادات الأكسدة لمحاربة فقر الدم والإرهاق.'
  },

  // 2. الحبوب والخبز والنشويات (Grains & Bread)
  {
    id: 'food_whole_bread',
    nameAr: 'خبز القمح الكامل بالنخالة',
    nameFr: 'Pain complet au son',
    category: 'grains_bread',
    categoryAr: 'حبوب ونشويات',
    emoji: '🥖',
    defaultGrams: 90,
    caloriesPer100g: 247,
    proteinPer100g: 9.0,
    carbsPer100g: 45.0,
    fatPer100g: 1.5,
    fiberPer100g: 7.0,
    calciumMgPer100g: 30,
    magnesiumMgPer100g: 82,
    estimatedPriceMADPer100g: 0.6,
    servingPresets: [
      { labelAr: 'ربع خبزة متوسطة (~60g)', grams: 60 },
      { labelAr: 'ثلث خبزة - فطور درويش (~90g)', grams: 90 },
      { labelAr: 'نصف خبزة كاملة (~120g)', grams: 120 },
      { labelAr: 'خبزة كاملة صغيرة (~180g)', grams: 180 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'الأساس الصباحي المتوازن: كربوهيدرات معقدة بطيئة الامتصاص تحافظ على الشبع لساعات.'
  },
  {
    id: 'food_white_bread',
    nameAr: 'خبز أبيض / باريزيان (كومير)',
    nameFr: 'Baguette / Pain blanc',
    category: 'grains_bread',
    categoryAr: 'حبوب ونشويات',
    emoji: '🍞',
    defaultGrams: 80,
    caloriesPer100g: 265,
    proteinPer100g: 7.5,
    carbsPer100g: 52.0,
    fatPer100g: 1.2,
    fiberPer100g: 2.2,
    calciumMgPer100g: 18,
    magnesiumMgPer100g: 25,
    estimatedPriceMADPer100g: 0.6,
    servingPresets: [
      { labelAr: 'ربع باريزيانة (~60g)', grams: 60 },
      { labelAr: 'ثلث باريزيانة (~80g)', grams: 80 },
      { labelAr: 'نصف باريزيانة (~125g)', grams: 125 }
    ],
    bestTime: 'any',
    bestTimeNoteAr: 'سريع الهضم ولكنه قليل الألياف مقارنة بخبز القمح الكامل.'
  },
  {
    id: 'food_oats',
    nameAr: 'شوفان كامل (الخرطال)',
    nameFr: 'Flocons d\'avoine',
    category: 'grains_bread',
    categoryAr: 'حبوب ونشويات',
    emoji: '🥣',
    defaultGrams: 50,
    caloriesPer100g: 389,
    proteinPer100g: 16.9,
    carbsPer100g: 66.3,
    fatPer100g: 6.9,
    fiberPer100g: 10.6,
    calciumMgPer100g: 54,
    magnesiumMgPer100g: 177,
    estimatedPriceMADPer100g: 1.8,
    servingPresets: [
      { labelAr: '3 ملاعق كبار (~30g)', grams: 30 },
      { labelAr: 'زلافة فطور مثالية (50g)', grams: 50 },
      { labelAr: 'وجبة رياضيين ضخمة (80g)', grams: 80 },
      { labelAr: 'كاس عنبة عامر (~90g)', grams: 90 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'غني بألياف بيتا جلوكان لتنظيم سكر الدم وخفض الكوليسترول الضار.'
  },
  {
    id: 'food_barley_belboula',
    nameAr: 'بلبولة الشعير البلدي',
    nameFr: 'Semoule d\'orge (Belboula)',
    category: 'grains_bread',
    categoryAr: 'حبوب ونشويات',
    emoji: '🌾',
    defaultGrams: 60,
    caloriesPer100g: 354,
    proteinPer100g: 12.5,
    carbsPer100g: 73.5,
    fatPer100g: 2.3,
    fiberPer100g: 17.3,
    calciumMgPer100g: 33,
    magnesiumMgPer100g: 133,
    estimatedPriceMADPer100g: 0.9,
    servingPresets: [
      { labelAr: 'زلافة حسوة خفيفة (40g نيء)', grams: 40 },
      { labelAr: 'زلافة حسوة مشبعة (60g نيء)', grams: 60 },
      { labelAr: 'كاس عنبة بلبولة (~120g نيء)', grams: 120 }
    ],
    bestTime: 'night',
    bestTimeNoteAr: 'حسوة الشعير ليلاً أو صباحاً مهدئة للأعصاب ومريحة للجهاز الهضمي.'
  },
  {
    id: 'food_rice',
    nameAr: 'أرز أبيض أو أصفر مغربي',
    nameFr: 'Riz blanc / jaune',
    category: 'grains_bread',
    categoryAr: 'حبوب ونشويات',
    emoji: '🍚',
    defaultGrams: 70,
    caloriesPer100g: 360,
    proteinPer100g: 7.0,
    carbsPer100g: 79.0,
    fatPer100g: 0.6,
    fiberPer100g: 1.3,
    calciumMgPer100g: 10,
    magnesiumMgPer100g: 25,
    estimatedPriceMADPer100g: 1.2,
    servingPresets: [
      { labelAr: 'نصف كاس عنبة نيء (60g)', grams: 60 },
      { labelAr: 'حصة غداء متوسطة (80g نيء)', grams: 80 },
      { labelAr: 'صحن أرز مطبوخ (~200g)', grams: 200 }
    ],
    bestTime: 'lunch',
    bestTimeNoteAr: 'مصدر طاقة سريع الهضم، رائع مع الخضار أو التونة والسردين.'
  },

  // 3. الألبان والبيض (Dairy & Eggs)
  {
    id: 'food_milk',
    nameAr: 'حليب بقري (كامل أو نصف دسم)',
    nameFr: 'Lait demi-écrémé / entier',
    category: 'dairy_eggs',
    categoryAr: 'ألبان وبيض',
    emoji: '🥛',
    defaultGrams: 200,
    caloriesPer100g: 48,
    proteinPer100g: 3.3,
    carbsPer100g: 4.8,
    fatPer100g: 1.6,
    fiberPer100g: 0.0,
    calciumMgPer100g: 120,
    magnesiumMgPer100g: 11,
    estimatedPriceMADPer100g: 0.8,
    servingPresets: [
      { labelAr: 'كاس شاي صغير (~100g)', grams: 100 },
      { labelAr: 'كاس عنبة حليب (~160g)', grams: 160 },
      { labelAr: 'كوب كبير دافئ ليلاً (250g)', grams: 250 },
      { labelAr: 'نصف لتر كامل (~500g)', grams: 500 }
    ],
    bestTime: 'night',
    bestTimeNoteAr: 'كوب حليب دافئ ليلاً غني بحمض التريبتوفان والكالسيوم الذي يساعد على الاسترخاء والنوم العميق.'
  },
  {
    id: 'food_lben',
    nameAr: 'لبن بلدي رائب',
    nameFr: 'Lben (Lait fermenté)',
    category: 'dairy_eggs',
    categoryAr: 'ألبان وبيض',
    emoji: '🍶',
    defaultGrams: 250,
    caloriesPer100g: 40,
    proteinPer100g: 3.2,
    carbsPer100g: 4.5,
    fatPer100g: 1.0,
    fiberPer100g: 0.0,
    calciumMgPer100g: 115,
    magnesiumMgPer100g: 12,
    estimatedPriceMADPer100g: 0.6,
    servingPresets: [
      { labelAr: 'كاس عنبة لبن (~160g)', grams: 160 },
      { labelAr: 'زلافة لبن للعشاء (250g)', grams: 250 },
      { labelAr: 'نصف لتر لبن (500g)', grams: 500 }
    ],
    bestTime: 'dinner',
    bestTimeNoteAr: 'غني بالبروبيوتيك الطبيعي والخمائر النافعة لراحة الأمعاء والمعدة في المساء.'
  },
  {
    id: 'food_egg',
    nameAr: 'بيض بلدي أو رومي (مسلوق / مقلي)',
    nameFr: 'Œuf (bouilli / au plat)',
    category: 'dairy_eggs',
    categoryAr: 'ألبان وبيض',
    emoji: '🥚',
    defaultGrams: 55,
    caloriesPer100g: 143,
    proteinPer100g: 12.6,
    carbsPer100g: 0.7,
    fatPer100g: 9.5,
    fiberPer100g: 0.0,
    calciumMgPer100g: 56,
    magnesiumMgPer100g: 12,
    estimatedPriceMADPer100g: 2.5,
    servingPresets: [
      { labelAr: 'بيضة واحدة متوسطة (~55g)', grams: 55 },
      { labelAr: 'بيضتان مسلوقتان (~110g)', grams: 110 },
      { labelAr: '3 بيضات أومليت (~165g)', grams: 165 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'بروتين كامل عالي القيمة الحيوية مع مادة الكولين وفيتامين B12 لنشاط الدماغ.'
  },
  {
    id: 'food_cheese_triangle',
    nameAr: 'جبن مثلث (فرماجة)',
    nameFr: 'Fromage portion triangulaire',
    category: 'dairy_eggs',
    categoryAr: 'ألبان وبيض',
    emoji: '🧀',
    defaultGrams: 16,
    caloriesPer100g: 240,
    proteinPer100g: 9.0,
    carbsPer100g: 5.0,
    fatPer100g: 20.0,
    fiberPer100g: 0.0,
    calciumMgPer100g: 400,
    magnesiumMgPer100g: 15,
    estimatedPriceMADPer100g: 7.0,
    servingPresets: [
      { labelAr: 'فرماجة واحدة (~16g)', grams: 16 },
      { labelAr: 'فرماجتان للفطور (~32g)', grams: 32 },
      { labelAr: '3 فرماجات (~48g)', grams: 48 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'مصدر كالسيوم ولذة سريعة مع خبز القمح والشاي المغربي.'
  },
  {
    id: 'food_yogurt_natural',
    nameAr: 'زبادي طبيعي / دانون مسوس',
    nameFr: 'Yaourt nature',
    category: 'dairy_eggs',
    categoryAr: 'ألبان وبيض',
    emoji: '🥣',
    defaultGrams: 110,
    caloriesPer100g: 60,
    proteinPer100g: 3.8,
    carbsPer100g: 4.7,
    fatPer100g: 3.2,
    fiberPer100g: 0.0,
    calciumMgPer100g: 130,
    magnesiumMgPer100g: 14,
    estimatedPriceMADPer100g: 2.2,
    servingPresets: [
      { labelAr: 'علبة واحدة دانون (110g)', grams: 110 },
      { labelAr: 'علبتان (220g)', grams: 220 }
    ],
    bestTime: 'night',
    bestTimeNoteAr: 'سناك خفيف وممتاز ليلاً قبل النوم لدعم الهضم وتقوية العظام.'
  },

  // 4. البروتينات والأسماك (Proteins & Fish)
  {
    id: 'food_sardines',
    nameAr: 'سردين طري (مشوي أو طاجين)',
    nameFr: 'Sardines fraîches',
    category: 'protein',
    categoryAr: 'بروتينات وأسماك',
    emoji: '🐟',
    defaultGrams: 150,
    caloriesPer100g: 135,
    proteinPer100g: 20.8,
    carbsPer100g: 0.0,
    fatPer100g: 5.5,
    fiberPer100g: 0.0,
    calciumMgPer100g: 382,
    magnesiumMgPer100g: 39,
    estimatedPriceMADPer100g: 1.5,
    servingPresets: [
      { labelAr: 'حصة فردية متوسطة (120g)', grams: 120 },
      { labelAr: 'حصة مشبعة (180g)', grams: 180 },
      { labelAr: '250 غرام سردين منقى', grams: 250 }
    ],
    bestTime: 'lunch',
    bestTimeNoteAr: 'ملك التغذية الاقتصادية المغربية: غني جداً بأوميغا 3 والكالسيوم وفيتامين D.'
  },
  {
    id: 'food_canned_tuna',
    nameAr: 'تونة معلبة مصفاة من الزيت',
    nameFr: 'Thon égoutté',
    category: 'protein',
    categoryAr: 'بروتينات وأسماك',
    emoji: '🥫',
    defaultGrams: 80,
    caloriesPer100g: 130,
    proteinPer100g: 28.0,
    carbsPer100g: 0.0,
    fatPer100g: 1.5,
    fiberPer100g: 0.0,
    calciumMgPer100g: 15,
    magnesiumMgPer100g: 30,
    estimatedPriceMADPer100g: 7.5,
    servingPresets: [
      { labelAr: 'علبة تونة صغيرة مصفاة (60g)', grams: 60 },
      { labelAr: 'علبة تونة عادية (80g)', grams: 80 },
      { labelAr: 'علبة كبيرة (120g)', grams: 120 }
    ],
    bestTime: 'any',
    bestTimeNoteAr: 'بروتين نقي وسريع التحضير للسلطات والسندويتشات.'
  },
  {
    id: 'food_chicken_breast',
    nameAr: 'صدر دجاج طازج',
    nameFr: 'Blanc de poulet',
    category: 'protein',
    categoryAr: 'بروتينات وأسماك',
    emoji: '🍗',
    defaultGrams: 150,
    caloriesPer100g: 120,
    proteinPer100g: 26.0,
    carbsPer100g: 0.0,
    fatPer100g: 1.5,
    fiberPer100g: 0.0,
    calciumMgPer100g: 15,
    magnesiumMgPer100g: 28,
    estimatedPriceMADPer100g: 5.5,
    servingPresets: [
      { labelAr: 'قطعة صغيرة (100g)', grams: 100 },
      { labelAr: 'قطعة صدر متوسطة (150g)', grams: 150 },
      { labelAr: 'قطعة كبيرة مشبعة (200g)', grams: 200 }
    ],
    bestTime: 'lunch',
    bestTimeNoteAr: 'بروتين قليل الدهون ممتاز للبناء العضلي والشبع الطويل.'
  },

  // 5. القطاني والبقوليات (Legumes)
  {
    id: 'food_fava_beans_bissara',
    nameAr: 'فول يابس (بيصارة مطبوخة)',
    nameFr: 'Fèves sèches / Bissara',
    category: 'legumes',
    categoryAr: 'قطاني وبقوليات',
    emoji: '🫘',
    defaultGrams: 80,
    caloriesPer100g: 341, // dry weight
    proteinPer100g: 26.1,
    carbsPer100g: 58.3,
    fatPer100g: 1.5,
    fiberPer100g: 25.0,
    calciumMgPer100g: 103,
    magnesiumMgPer100g: 192,
    estimatedPriceMADPer100g: 1.5,
    servingPresets: [
      { labelAr: 'زلافة بيصارة خفيفة (60g فول يابس)', grams: 60 },
      { labelAr: 'زلافة فطور درويش شبعانة (80g)', grams: 80 },
      { labelAr: '100 غرام فول يابس كاملة', grams: 100 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'أقوى فطور تقليدي مغربي: طاقة دافئة، ألياف وبروتين نباتي مركز ومغنيسيوم طبيعي.'
  },
  {
    id: 'food_lentils',
    nameAr: 'عدس مغربي (نيء)',
    nameFr: 'Lentilles',
    category: 'legumes',
    categoryAr: 'قطاني وبقوليات',
    emoji: '🥘',
    defaultGrams: 80,
    caloriesPer100g: 352,
    proteinPer100g: 24.6,
    carbsPer100g: 63.4,
    fatPer100g: 1.1,
    fiberPer100g: 10.7,
    calciumMgPer100g: 35,
    magnesiumMgPer100g: 122,
    estimatedPriceMADPer100g: 1.6,
    servingPresets: [
      { labelAr: 'حصة فردية خفيفة (60g)', grams: 60 },
      { labelAr: 'طاجين عدس متوسط (80g)', grams: 80 },
      { labelAr: 'حصة غداء مشبعة (100g)', grams: 100 }
    ],
    bestTime: 'lunch',
    bestTimeNoteAr: 'غني بالحديد، البوتاسيوم والألياف لمحاربة الخمول ورفع مستويات الهيموجلوبين.'
  },

  // 6. الدهون الصحية والزيوت (Healthy Fats & Oils)
  {
    id: 'food_olive_oil',
    nameAr: 'زيت الزيتون البكر البلدية',
    nameFr: 'Huile d\'olive extra vierge',
    category: 'fats_oils',
    categoryAr: 'دهون وزيوت صحية',
    emoji: '🫒',
    defaultGrams: 15,
    caloriesPer100g: 884,
    proteinPer100g: 0.0,
    carbsPer100g: 0.0,
    fatPer100g: 100.0,
    fiberPer100g: 0.0,
    calciumMgPer100g: 1,
    magnesiumMgPer100g: 0,
    estimatedPriceMADPer100g: 8.5,
    servingPresets: [
      { labelAr: 'ملعقة صغيرة (~5g)', grams: 5 },
      { labelAr: 'ملعقة كبيرة لفطور أو بيصارة (~12g)', grams: 12 },
      { labelAr: 'ملعقتان كبيرتان (~24g)', grams: 24 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'ذهب المغرب الأخضر: مضادات أكسدة قوية ودهون أحادية غير مشبعة لصحة القلب والشرايين.'
  },
  {
    id: 'food_peanut_butter',
    nameAr: 'زبدة الفول السوداني الطبيعية (أملو كاوكاو)',
    nameFr: 'Beurre de cacahuète / Amlou',
    category: 'fats_oils',
    categoryAr: 'دهون وزيوت صحية',
    emoji: '🍯',
    defaultGrams: 20,
    caloriesPer100g: 588,
    proteinPer100g: 25.0,
    carbsPer100g: 20.0,
    fatPer100g: 50.0,
    fiberPer100g: 6.0,
    calciumMgPer100g: 45,
    magnesiumMgPer100g: 154,
    estimatedPriceMADPer100g: 4.0,
    servingPresets: [
      { labelAr: 'ملعقة طعام ممسوحة (~15g)', grams: 15 },
      { labelAr: 'ملعقة طعام ممتلئة (~25g)', grams: 25 },
      { labelAr: 'حصة دهن للخبز (35g)', grams: 35 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'طاقة صباحية ممتازة وبروتين ودهون بطيئة تمنحك شبعاً لساعات طويلة.'
  },

  // 7. الفواكه والخضار (Fruits & Vegetables)
  {
    id: 'food_banana',
    nameAr: 'موز مغربي أو مستورد',
    nameFr: 'Banane',
    category: 'fruits_veg',
    categoryAr: 'فواكه وخضار',
    emoji: '🍌',
    defaultGrams: 120,
    caloriesPer100g: 89,
    proteinPer100g: 1.1,
    carbsPer100g: 22.8,
    fatPer100g: 0.3,
    fiberPer100g: 2.6,
    calciumMgPer100g: 5,
    magnesiumMgPer100g: 27,
    estimatedPriceMADPer100g: 1.3,
    servingPresets: [
      { labelAr: 'موزة صغيرة (~90g)', grams: 90 },
      { labelAr: 'موزة متوسطة (~120g)', grams: 120 },
      { labelAr: 'موزة كبيرة (~150g)', grams: 150 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'غني بالبوتاسيوم والكاربوهيدرات سهلة الهضم لتجديد طاقة العضلات والنشاط.'
  },
  {
    id: 'food_apple',
    nameAr: 'تفاح أحمر أو أصفر',
    nameFr: 'Pomme',
    category: 'fruits_veg',
    categoryAr: 'فواكه وخضار',
    emoji: '🍎',
    defaultGrams: 150,
    caloriesPer100g: 52,
    proteinPer100g: 0.3,
    carbsPer100g: 13.8,
    fatPer100g: 0.2,
    fiberPer100g: 2.4,
    calciumMgPer100g: 6,
    magnesiumMgPer100g: 5,
    estimatedPriceMADPer100g: 1.2,
    servingPresets: [
      { labelAr: 'تفاحة صغيرة (~120g)', grams: 120 },
      { labelAr: 'تفاحة متوسطة (~160g)', grams: 160 },
      { labelAr: 'تفاحة كبيرة (~200g)', grams: 200 }
    ],
    bestTime: 'any',
    bestTimeNoteAr: 'ألياف البكتين الطبيعية المنظمة للهضم ومضادات الأكسدة المفيدة للمناعة.'
  },
  {
    id: 'food_avocado',
    nameAr: 'أفوكادو بلدي طري',
    nameFr: 'Avocat',
    category: 'fruits_veg',
    categoryAr: 'فواكه وخضار',
    emoji: '🥑',
    defaultGrams: 100,
    caloriesPer100g: 160,
    proteinPer100g: 2.0,
    carbsPer100g: 8.5,
    fatPer100g: 14.7,
    fiberPer100g: 6.7,
    calciumMgPer100g: 12,
    magnesiumMgPer100g: 29,
    estimatedPriceMADPer100g: 2.5,
    servingPresets: [
      { labelAr: 'نصف حبة أفوكادو (~80g)', grams: 80 },
      { labelAr: 'حبة متوسطة مقشرة (~140g)', grams: 140 }
    ],
    bestTime: 'morning',
    bestTimeNoteAr: 'دهون أحادية مشبعة فائقة الجودة لامتصاص الفيتامينات الذائبة في الدهون.'
  }
];

export const MOROCCAN_UNIT_EQUIVALENTS = [
  { nameAr: 'كاس عنبة (سوائل: حليب/ماء)', approxGrams: 160, emoji: '🥛' },
  { nameAr: 'كاس عنبة (دقيق/شوفان)', approxGrams: 90, emoji: '🌾' },
  { nameAr: 'كاس عنبة (سكر/أرز/قطاني)', approxGrams: 120, emoji: '🍚' },
  { nameAr: 'ملعقة طعام كبيرة (زيت/عسل)', approxGrams: 15, emoji: '🥄' },
  { nameAr: 'ملعقة طعام كبيرة (شوفان/مكسرات مطحونة)', approxGrams: 10, emoji: '🥄' },
  { nameAr: 'زلافة حريرة/بيصارة متوسطة', approxGrams: 250, emoji: '🥣' },
  { nameAr: 'حبة لوز واحدة', approxGrams: 1.3, emoji: '🌰' },
  { nameAr: 'حبة كاجو واحدة', approxGrams: 1.6, emoji: '🥜' },
  { nameAr: 'تمرة واحدة متوسطة', approxGrams: 10, emoji: '🌴' },
  { nameAr: 'بيضة واحدة متوسطة', approxGrams: 55, emoji: '🥚' },
  { nameAr: 'فرماجة مثلث واحدة', approxGrams: 16, emoji: '🧀' }
];

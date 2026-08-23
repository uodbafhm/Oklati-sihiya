import React, { useState, useEffect, useMemo } from 'react';
import { 
  Scale, 
  Search, 
  Sparkles, 
  Plus, 
  Trash2, 
  RotateCcw, 
  Sun, 
  Moon, 
  Utensils, 
  Clock, 
  Zap, 
  Flame, 
  Info, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Sliders, 
  Layers,
  Copy,
  BookOpen
} from 'lucide-react';
import { 
  FOOD_SCALE_DATABASE, 
  FoodScaleItem, 
  WeighedFoodLogEntry, 
  MOROCCAN_UNIT_EQUIVALENTS 
} from '../data/foodScaleData';

interface ScaleViewProps {
  onNavigate?: (tab: string) => void;
}

type TimeSlot = 'morning' | 'lunch' | 'dinner' | 'night';

const TIME_SLOTS: { id: TimeSlot; labelAr: string; icon: React.ComponentType<{ className?: string }>; color: string; desc: string }[] = [
  { id: 'morning', labelAr: 'الصباح 🌅', icon: Sun, color: 'bg-amber-500 text-white', desc: 'فطور الصباح والطاقة' },
  { id: 'lunch', labelAr: 'الغداء 🍲', icon: Utensils, color: 'bg-orange-500 text-white', desc: 'وجبة منتصف اليوم' },
  { id: 'dinner', labelAr: 'العشاء 🌙', icon: Moon, color: 'bg-indigo-500 text-white', desc: 'وجبة المساء الخفيفة' },
  { id: 'night', labelAr: 'الليل / سناك 🌌', icon: Sparkles, color: 'bg-purple-600 text-white', desc: 'سناك ليلي خفيف ومكسرات' }
];

export const ScaleView: React.FC<ScaleViewProps> = ({ onNavigate }) => {
  const todayDateStr = new Date().toISOString().split('T')[0];
  const storageKey = `food_scale_log_${todayDateStr}`;

  // State
  const [selectedFoodId, setSelectedFoodId] = useState<string>('food_cashew');
  const [grams, setGrams] = useState<number>(30);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot>('night');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showUnitsGuide, setShowUnitsGuide] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Daily Log of Weighed items
  const [weighedLog, setWeighedLog] = useState<WeighedFoodLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  // Save log to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(weighedLog));
    } catch (e) {
      console.error(e);
    }
  }, [weighedLog, storageKey]);

  // Active food item
  const activeFood = useMemo(() => {
    return FOOD_SCALE_DATABASE.find((f) => f.id === selectedFoodId) || FOOD_SCALE_DATABASE[0];
  }, [selectedFoodId]);

  // When active food changes, update default grams
  const handleSelectFood = (food: FoodScaleItem) => {
    setSelectedFoodId(food.id);
    setGrams(food.defaultGrams);
    if (food.bestTime !== 'any') {
      setSelectedTimeSlot(food.bestTime);
    }
  };

  // Filtered food list
  const filteredFoods = useMemo(() => {
    return FOOD_SCALE_DATABASE.filter((f) => {
      const matchesCat = selectedCategory === 'all' || f.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch = !q || 
        f.nameAr.toLowerCase().includes(q) || 
        f.nameFr.toLowerCase().includes(q) ||
        f.categoryAr.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Show notification
  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Calculations for current weight
  const multiplier = grams / 100;
  const currentNutrients = {
    calories: Math.round(activeFood.caloriesPer100g * multiplier),
    protein: +(activeFood.proteinPer100g * multiplier).toFixed(1),
    carbs: +(activeFood.carbsPer100g * multiplier).toFixed(1),
    fat: +(activeFood.fatPer100g * multiplier).toFixed(1),
    fiber: +(activeFood.fiberPer100g * multiplier).toFixed(1),
    calciumMg: activeFood.calciumMgPer100g ? Math.round(activeFood.calciumMgPer100g * multiplier) : undefined,
    magnesiumMg: activeFood.magnesiumMgPer100g ? Math.round(activeFood.magnesiumMgPer100g * multiplier) : undefined,
    priceMAD: activeFood.estimatedPriceMADPer100g ? +(activeFood.estimatedPriceMADPer100g * multiplier).toFixed(2) : undefined
  };

  // Add to today's log
  const handleAddToLog = () => {
    if (grams <= 0) return;

    const newEntry: WeighedFoodLogEntry = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      foodId: activeFood.id,
      foodNameAr: activeFood.nameAr,
      emoji: activeFood.emoji,
      grams,
      timeSlot: selectedTimeSlot,
      calories: currentNutrients.calories,
      protein: currentNutrients.protein,
      carbs: currentNutrients.carbs,
      fat: currentNutrients.fat,
      fiber: currentNutrients.fiber,
      calciumMg: currentNutrients.calciumMg,
      magnesiumMg: currentNutrients.magnesiumMg,
      priceMAD: currentNutrients.priceMAD,
      loggedAt: new Date().toISOString()
    };

    setWeighedLog((prev) => [newEntry, ...prev]);
    const slotLabel = TIME_SLOTS.find(t => t.id === selectedTimeSlot)?.labelAr || '';
    triggerNotification(`تم تسجيل ${grams}g من ${activeFood.nameAr} في ${slotLabel} بنجاح! ⚖️`);
  };

  // Delete from log
  const handleDeleteLogItem = (id: string) => {
    setWeighedLog((prev) => prev.filter((item) => item.id !== id));
    triggerNotification('تم حذف العنصر من السجل');
  };

  // Clear all today log
  const handleClearLog = () => {
    if (window.confirm('هل تريد مسح جميع المأكولات الموزونة لليوم؟')) {
      setWeighedLog([]);
      triggerNotification('تم مسح السجل اليومي');
    }
  };

  // Cumulative totals for today
  const dailyTotals = useMemo(() => {
    return weighedLog.reduce(
      (acc, item) => {
        acc.totalGrams += item.grams;
        acc.totalCalories += item.calories;
        acc.totalProtein += item.protein;
        acc.totalCarbs += item.carbs;
        acc.totalFat += item.fat;
        acc.totalFiber += item.fiber;
        acc.totalCalcium += item.calciumMg || 0;
        acc.totalMagnesium += item.magnesiumMg || 0;
        acc.totalPrice += item.priceMAD || 0;
        return acc;
      },
      {
        totalGrams: 0,
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFat: 0,
        totalFiber: 0,
        totalCalcium: 0,
        totalMagnesium: 0,
        totalPrice: 0
      }
    );
  }, [weighedLog]);

  // Adjust grams helpers
  const adjustGrams = (delta: number) => {
    setGrams((prev) => Math.max(1, Math.min(1500, Math.round(prev + delta))));
  };

  const categories = [
    { id: 'all', label: 'الكل 🌟' },
    { id: 'nuts', label: 'مكسرات وفواكه جافة 🥜' },
    { id: 'grains_bread', label: 'خبز وحبوب 🥖' },
    { id: 'dairy_eggs', label: 'ألبان وبيض 🥛' },
    { id: 'protein', label: 'بروتينات وأسماك 🐟' },
    { id: 'legumes', label: 'قطاني وبقوليات 🫘' },
    { id: 'fats_oils', label: 'دهون وزيوت 🫒' },
    { id: 'fruits_veg', label: 'فواكه وخضار 🍌' }
  ];

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300" dir="rtl">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-gray-900/90 text-white px-4 py-2.5 rounded-2xl shadow-xl border border-emerald-500/40 text-xs sm:text-sm font-bold flex items-center gap-2 backdrop-blur-md animate-in fade-in slide-in-from-top-3">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-6 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-green-600 flex items-center justify-center text-white text-2xl shadow-md">
              ⚖️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black text-gray-900">
                  الميزان الذكي وحاسبة الغرامات ⚖️
                </h1>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  دقة بالغرام (g)
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                اعبر أي طعام بالغرام (خبز، حليب، كاجو، لوز، بيض، شوفان...) في الصباح أو الليل واحسب السعرات والمغذيات فوراً
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowUnitsGuide(!showUnitsGuide)}
              className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-700" />
              <span>دليل العبار المغربي 🇲🇦</span>
            </button>
          </div>
        </div>

        {/* Moroccan Unit Cheatsheet Accordion */}
        {showUnitsGuide && (
          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-3 animate-in fade-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-black text-amber-950 flex items-center gap-1.5">
                <span>🇲🇦 دليل تحويل المقاييس المغربية إلى غرامات (بدون ميزان):</span>
              </h2>
              <button 
                onClick={() => setShowUnitsGuide(false)}
                className="text-amber-800 hover:text-amber-950 text-xs font-bold"
              >
                إغلاق ✕
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs">
              {MOROCCAN_UNIT_EQUIVALENTS.map((unit, idx) => (
                <div key={idx} className="p-2 bg-white rounded-xl border border-amber-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 truncate">
                    <span>{unit.emoji}</span>
                    <span className="font-medium text-gray-800 truncate">{unit.nameAr}</span>
                  </div>
                  <span className="font-black text-amber-900 bg-amber-100 px-1.5 py-0.5 rounded-md shrink-0">
                    ~{unit.approxGrams}g
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Interactive Digital Scale & Nutrition Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT / TOP: THE DIGITAL SCALE (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* DIGITAL SCALE HARDWARE CHASSIS */}
          <div className="bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white rounded-3xl p-6 shadow-xl border border-gray-800 relative overflow-hidden space-y-5">
            
            {/* Top scale brand & led status */}
            <div className="flex items-center justify-between text-xs text-gray-400 border-b border-gray-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono tracking-widest text-[11px] uppercase text-emerald-400 font-bold">DIGITAL KITCHEN SCALE</span>
              </div>
              <span className="text-[11px] font-bold text-gray-400">MAX: 1500g · d=1g</span>
            </div>

            {/* Scale Weighing Plate / Bowl */}
            <div className="relative flex flex-col items-center justify-center py-4">
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-gray-800 via-gray-700 to-gray-600 border-4 border-gray-700/80 shadow-2xl flex flex-col items-center justify-center p-3 transition-transform duration-300 hover:scale-105">
                <span className="text-5xl sm:text-6xl filter drop-shadow-md select-none">
                  {activeFood.emoji}
                </span>
                <span className="text-[11px] font-bold text-gray-200 mt-1 text-center line-clamp-1">
                  {activeFood.nameAr.split('(')[0]}
                </span>
              </div>
            </div>

            {/* GLOWING LED DISPLAY SCREEN */}
            <div className="bg-black/90 rounded-2xl border-2 border-emerald-500/40 p-4 shadow-inner text-center space-y-1 relative">
              <div className="text-[10px] uppercase font-mono tracking-widest text-emerald-500/80 flex items-center justify-between px-2">
                <span>WEIGHT / الوزن</span>
                <span>TARE ACTIVE</span>
              </div>

              {/* Huge LED Weight Number */}
              <div className="flex items-baseline justify-center gap-2">
                <span className="font-mono text-5xl sm:text-6xl font-black text-emerald-400 tracking-tight drop-shadow-[0_0_15px_rgba(52,211,153,0.6)]">
                  {grams.toFixed(0)}
                </span>
                <span className="font-mono text-xl sm:text-2xl font-bold text-emerald-500/80">
                  غرام (g)
                </span>
              </div>

              <div className="text-xs text-gray-400 font-mono pt-1">
                ≈ {(grams / 1000).toFixed(3)} كغ (kg)
              </div>
            </div>

            {/* Quick Weight Adjuster Controls & Tare */}
            <div className="space-y-3 pt-1">
              
              {/* Slider for smooth weight tuning */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-gray-300 font-bold">
                  <span className="flex items-center gap-1">
                    <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                    <span>تحريك الميزان:</span>
                  </span>
                  <span className="text-emerald-400 font-mono">{grams}g</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="500"
                  step="1"
                  value={grams}
                  onChange={(e) => setGrams(Number(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              {/* Step Buttons (+ / -) */}
              <div className="grid grid-cols-6 gap-1.5 text-xs font-mono font-bold">
                <button
                  onClick={() => adjustGrams(-10)}
                  className="py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors cursor-pointer"
                  title="نقص 10 غرام"
                >
                  -10
                </button>
                <button
                  onClick={() => adjustGrams(-5)}
                  className="py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors cursor-pointer"
                  title="نقص 5 غرام"
                >
                  -5
                </button>
                <button
                  onClick={() => adjustGrams(-1)}
                  className="py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors cursor-pointer"
                  title="نقص 1 غرام"
                >
                  -1
                </button>
                <button
                  onClick={() => adjustGrams(1)}
                  className="py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors cursor-pointer"
                  title="زيادة 1 غرام"
                >
                  +1
                </button>
                <button
                  onClick={() => adjustGrams(5)}
                  className="py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors cursor-pointer"
                  title="زيادة 5 غرام"
                >
                  +5
                </button>
                <button
                  onClick={() => adjustGrams(10)}
                  className="py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors cursor-pointer"
                  title="زيادة 10 غرام"
                >
                  +10
                </button>
              </div>

              {/* Direct Manual Input & Tare Button */}
              <div className="flex items-center gap-2 pt-1">
                <div className="relative flex-1">
                  <input
                    type="number"
                    min="1"
                    max="2000"
                    value={grams || ''}
                    onChange={(e) => setGrams(Math.max(0, Math.min(2000, Number(e.target.value))))}
                    placeholder="أدخل الغرامات يدوياً..."
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl py-2 px-3 text-white text-xs font-mono font-bold focus:outline-none focus:border-emerald-500 text-center"
                  />
                  <span className="absolute left-3 top-2 text-xs text-gray-400 font-mono">g</span>
                </div>

                <button
                  onClick={() => setGrams(0)}
                  className="px-3 py-2 rounded-xl bg-gray-800 hover:bg-red-950 hover:text-red-300 text-gray-300 border border-gray-700 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                  title="تصفير الميزان"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>تصفير Tare</span>
                </button>
              </div>
            </div>

            {/* Serving Presets for current food */}
            {activeFood.servingPresets.length > 0 && (
              <div className="pt-2 border-t border-gray-800 space-y-1.5">
                <span className="text-[11px] font-bold text-gray-400 block">
                  حصص شائعة لـ {activeFood.nameAr.split('(')[0]}:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeFood.servingPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => setGrams(preset.grams)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        grams === preset.grams
                          ? 'bg-emerald-500 text-gray-950 font-black shadow-xs'
                          : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                      }`}
                    >
                      {preset.labelAr}
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* TIME OF DAY SELECTOR & LOG BUTTON */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 space-y-3.5">
            <div className="space-y-1">
              <span className="text-xs font-black text-gray-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-indigo-600" />
                <span>توقيت استهلاك هذا الوزن (صباح / ليل / وجبات):</span>
              </span>
              <p className="text-[11px] text-gray-500 font-medium">
                اختر وقت الوجبة لتنظيم حساباتك وسجلك اليومي بدقة
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TIME_SLOTS.map((slot) => {
                const Icon = slot.icon;
                const isSelected = selectedTimeSlot === slot.id;

                return (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedTimeSlot(slot.id)}
                    className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                      isSelected
                        ? `${slot.color} border-transparent shadow-xs font-black scale-102`
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100 font-bold'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs">{slot.labelAr}</span>
                  </button>
                );
              })}
            </div>

            {/* Big Add to Log Action Button */}
            <button
              onClick={handleAddToLog}
              disabled={grams <= 0}
              className={`w-full py-3.5 rounded-2xl font-black text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                grams > 0
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20 active:scale-98'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Plus className="w-4 h-4 stroke-[3px]" />
              <span>
                أضف {grams}g {activeFood.nameAr.split('(')[0]} إلى سجل اليوم ➕
              </span>
            </button>
          </div>

        </div>

        {/* RIGHT / MAIN: NUTRITIONAL BREAKDOWN & FOOD SELECTOR (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* 1. NUTRITION BREAKDOWN CARD FOR CURRENT WEIGHT */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 space-y-4">
            
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{activeFood.emoji}</span>
                <div>
                  <h2 className="text-base font-black text-gray-900">
                    القيمة الغذائية لـ {grams} غرام من {activeFood.nameAr}
                  </h2>
                  <span className="text-xs text-gray-500 font-medium">
                    {activeFood.nameFr} · {activeFood.categoryAr}
                  </span>
                </div>
              </div>

              {currentNutrients.priceMAD !== undefined && (
                <div className="text-left">
                  <span className="text-xs text-gray-400 block font-medium">التكلفة التقديرية</span>
                  <span className="text-sm font-black text-emerald-700 font-mono">
                    ~{currentNutrients.priceMAD} درهم
                  </span>
                </div>
              )}
            </div>

            {/* Macro Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              
              {/* Calories */}
              <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 text-center space-y-0.5">
                <span className="text-xs font-bold text-amber-800 flex items-center justify-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-amber-600" />
                  <span>السعرات</span>
                </span>
                <span className="text-xl font-black text-amber-950 font-mono block">
                  {currentNutrients.calories}
                </span>
                <span className="text-[10px] text-amber-700 font-medium">كيلو كالوري (kcal)</span>
              </div>

              {/* Protein */}
              <div className="p-3 rounded-2xl bg-rose-50/70 border border-rose-200 text-center space-y-0.5">
                <span className="text-xs font-bold text-rose-800 flex items-center justify-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-rose-600" />
                  <span>البروتين</span>
                </span>
                <span className="text-xl font-black text-rose-950 font-mono block">
                  {currentNutrients.protein}g
                </span>
                <span className="text-[10px] text-rose-700 font-medium">بناء العضلات</span>
              </div>

              {/* Carbs */}
              <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-200 text-center space-y-0.5">
                <span className="text-xs font-bold text-blue-800 block">الكربوهيدرات</span>
                <span className="text-xl font-black text-blue-950 font-mono block">
                  {currentNutrients.carbs}g
                </span>
                <span className="text-[10px] text-blue-700 font-medium">طاقة ونشاط</span>
              </div>

              {/* Fats */}
              <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-center space-y-0.5">
                <span className="text-xs font-bold text-emerald-800 block">الدهون الصحية</span>
                <span className="text-xl font-black text-emerald-950 font-mono block">
                  {currentNutrients.fat}g
                </span>
                <span className="text-[10px] text-emerald-700 font-medium">صحة القلب والهرمونات</span>
              </div>
            </div>

            {/* Micronutrients Pill Badges: Fiber, Magnesium, Calcium */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <div className="px-3 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 font-bold flex items-center gap-1">
                <span>🌿 الألياف:</span>
                <span className="font-mono font-black">{currentNutrients.fiber}g</span>
              </div>

              {currentNutrients.magnesiumMg !== undefined && (
                <div className="px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-900 font-bold flex items-center gap-1">
                  <span>⚡ المغنيسيوم:</span>
                  <span className="font-mono font-black">{currentNutrients.magnesiumMg} mg</span>
                </div>
              )}

              {currentNutrients.calciumMg !== undefined && (
                <div className="px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold flex items-center gap-1">
                  <span>🥛 الكالسيوم:</span>
                  <span className="font-mono font-black">{currentNutrients.calciumMg} mg</span>
                </div>
              )}
            </div>

            {/* Nutritionist timing insight note */}
            {activeFood.bestTimeNoteAr && (
              <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200/80 text-xs text-gray-700 leading-relaxed font-medium flex items-start gap-2">
                <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-gray-900">نصيحة التوقيت الغذائي:</strong> {activeFood.bestTimeNoteAr}
                </div>
              </div>
            )}

          </div>

          {/* 2. FOOD DATABASE SELECTOR & SEARCH */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xl">🥗</span>
                <h3 className="font-bold text-gray-900 text-base">
                  اختر الطعام الذي تريد وزنه:
                </h3>
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-60">
                <Search className="w-4 h-4 text-gray-400 absolute right-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث: كاجو، لوز، خبز، حليب..."
                  className="w-full pl-3 pr-9 py-1.5 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all font-medium"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Food Items Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1">
              {filteredFoods.map((food) => {
                const isSelected = food.id === selectedFoodId;

                return (
                  <button
                    key={food.id}
                    onClick={() => handleSelectFood(food)}
                    className={`p-3 rounded-2xl border text-right transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-2xs ring-2 ring-emerald-400/20'
                        : 'bg-gray-50/70 border-gray-100 text-gray-800 hover:bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-xs font-bold block truncate">{food.nameAr}</span>
                      <span className="text-[10px] text-gray-500 font-medium block">
                        {food.caloriesPer100g} kcal / 100g
                      </span>
                    </div>
                    <span className="text-2xl shrink-0">{food.emoji}</span>
                  </button>
                );
              })}

              {filteredFoods.length === 0 && (
                <div className="col-span-full py-6 text-center text-xs text-gray-500">
                  لم يتم العثور على طعام يطابق بحثك. جرب كتابة اسم آخر.
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* 3. TODAY'S WEIGHED LOG & CUMULATIVE STATS */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-6 space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-lg">
              📋
            </div>
            <div>
              <h2 className="font-bold text-gray-900 text-base">
                سجل المأكولات الموزونة لليوم ({todayDateStr})
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                مجموع ما قمت بوزنه واستهلاكه موزعاً حسب أوقات اليوم
              </p>
            </div>
          </div>

          {weighedLog.length > 0 && (
            <button
              onClick={handleClearLog}
              className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 self-start sm:self-auto cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>مسح السجل</span>
            </button>
          )}
        </div>

        {/* Cumulative Daily Total Bar */}
        {weighedLog.length > 0 && (
          <div className="p-4 rounded-2xl bg-gradient-to-l from-emerald-50 via-teal-50 to-green-50 border border-emerald-200 grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
            <div>
              <span className="text-[11px] text-gray-600 font-bold block">مجموع الوزن</span>
              <span className="text-lg font-black text-emerald-950 font-mono">
                {dailyTotals.totalGrams} g
              </span>
            </div>
            <div>
              <span className="text-[11px] text-gray-600 font-bold block">مجموع السعرات</span>
              <span className="text-lg font-black text-amber-700 font-mono">
                {dailyTotals.totalCalories} kcal
              </span>
            </div>
            <div>
              <span className="text-[11px] text-gray-600 font-bold block">مجموع البروتين</span>
              <span className="text-lg font-black text-rose-700 font-mono">
                {dailyTotals.totalProtein.toFixed(1)} g
              </span>
            </div>
            <div>
              <span className="text-[11px] text-gray-600 font-bold block">المغنيسيوم الطبيعي</span>
              <span className="text-lg font-black text-purple-700 font-mono">
                {dailyTotals.totalMagnesium} mg
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[11px] text-gray-600 font-bold block">التكلفة التقديرية</span>
              <span className="text-lg font-black text-emerald-800 font-mono">
                ~{dailyTotals.totalPrice.toFixed(1)} درهم
              </span>
            </div>
          </div>
        )}

        {/* Log Entries Grouped by Time Slot */}
        {weighedLog.length === 0 ? (
          <div className="p-8 text-center border-2 border-dashed border-gray-200 rounded-2xl space-y-2">
            <span className="text-3xl block">⚖️</span>
            <h4 className="text-sm font-bold text-gray-700">لم تقم بوزن وتسجيل أي طعام اليوم بعد</h4>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              اختر أي طعام من الأعلى (مثل 30g كاجو أو 90g خبز أو 200g حليب)، حدد التوقيت (صباح / ليل)، ثم اضغط "أضف إلى سجل اليوم".
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {TIME_SLOTS.map((slot) => {
              const slotItems = weighedLog.filter((item) => item.timeSlot === slot.id);
              if (slotItems.length === 0) return null;

              const slotCalories = slotItems.reduce((sum, i) => sum + i.calories, 0);
              const slotProtein = slotItems.reduce((sum, i) => sum + i.protein, 0);
              const slotGrams = slotItems.reduce((sum, i) => sum + i.grams, 0);

              return (
                <div key={slot.id} className="rounded-2xl border border-gray-200 p-4 space-y-3 bg-gray-50/40">
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-gray-900">{slot.labelAr}</span>
                      <span className="text-xs text-gray-500 font-medium">({slot.desc})</span>
                    </div>
                    <div className="text-xs font-mono font-bold text-gray-700 flex items-center gap-2">
                      <span>{slotGrams}g</span>
                      <span>·</span>
                      <span className="text-amber-700">{slotCalories} kcal</span>
                      <span>·</span>
                      <span className="text-rose-700">{slotProtein.toFixed(1)}g بروتين</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {slotItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 bg-white rounded-xl border border-gray-200 flex items-center justify-between shadow-2xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-2xl shrink-0">{item.emoji}</span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-gray-900 truncate">
                                {item.foodNameAr}
                              </span>
                              <span className="text-xs font-black text-emerald-800 font-mono bg-emerald-50 px-1.5 py-0.5 rounded-md">
                                {item.grams}g
                              </span>
                            </div>
                            <div className="text-[11px] text-gray-500 font-medium font-mono">
                              {item.calories} kcal · {item.protein}g بروتين
                              {item.magnesiumMg ? ` · ${item.magnesiumMg}mg مغنيسيوم` : ''}
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDeleteLogItem(item.id)}
                          className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                          title="حذف من السجل"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </section>

    </div>
  );
};

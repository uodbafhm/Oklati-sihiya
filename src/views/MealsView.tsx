import React, { useState } from 'react';
import { 
  Utensils, 
  Clock, 
  Dumbbell, 
  Flame, 
  ChefHat, 
  Calendar, 
  Filter, 
  Printer, 
  Share2, 
  Check, 
  Sparkles,
  ChevronLeft,
  Repeat,
  Scale,
  Plus,
  Layers,
  Shuffle,
  ShieldCheck,
  CheckCircle2,
  Coins,
  Wheat
} from 'lucide-react';
import { MealItem, CustomMealPlan, DayPlanSlot } from '../types';
import { MealDetailModal } from '../components/MealDetailModal';
import { MealSelectorModal } from '../components/MealSelectorModal';
import { PlanManagerModal } from '../components/PlanManagerModal';
import { RECIPES_MAP, RECIPES_LIBRARY } from '../data/recipesLibrary';

interface MealsViewProps {
  householdSize: number;
  activePlan: CustomMealPlan;
  savedPlans: CustomMealPlan[];
  onSelectPlan: (planId: string) => void;
  onCreatePlan: (newPlan: CustomMealPlan) => void;
  onDeletePlan: (planId: string) => void;
  onCompletePlan: (planId: string) => void;
  onUpdatePlanMeals: (updatedPlan: CustomMealPlan) => void;
  onOpenMealDetail: (meal: MealItem, type: 'breakfast' | 'lunch' | 'dinner', dayName: string) => void;
}

export const MealsView: React.FC<MealsViewProps> = ({ 
  householdSize, 
  activePlan,
  savedPlans,
  onSelectPlan,
  onCreatePlan,
  onDeletePlan,
  onCompletePlan,
  onUpdatePlanMeals,
  onOpenMealDetail
}) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [filterType, setFilterType] = useState<'all' | 'breakfast' | 'lunch' | 'dinner'>('all');
  const [showCopyAlert, setShowCopyAlert] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  // Modals state
  const [isPlanManagerOpen, setIsPlanManagerOpen] = useState(false);
  const [swappingSlot, setSwappingSlot] = useState<{
    dayIndex: number;
    mealType: 'breakfast' | 'lunch' | 'dinner';
    dayName: string;
  } | null>(null);

  // Safety check on days
  const currentDays = activePlan?.days || [];
  const safeDayIndex = selectedDayIndex < currentDays.length ? selectedDayIndex : 0;
  const activeDaySlot: DayPlanSlot = currentDays[safeDayIndex] || {
    dayIndex: 0,
    dayNameAr: 'اليوم الأول',
    breakfast: RECIPES_LIBRARY[0],
    lunch: RECIPES_LIBRARY[6],
    dinner: RECIPES_LIBRARY[15]
  };

  const showNotification = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(null), 3000);
  };

  // Swap meal in plan
  const handleSelectSwappedMeal = (newMeal: MealItem) => {
    if (!swappingSlot) return;
    const { dayIndex, mealType } = swappingSlot;

    const updatedDays = activePlan.days.map((day, idx) => {
      if (idx === dayIndex) {
        return {
          ...day,
          [mealType]: newMeal
        };
      }
      return day;
    });

    const updatedPlan: CustomMealPlan = {
      ...activePlan,
      days: updatedDays
    };

    onUpdatePlanMeals(updatedPlan);
    showNotification(`تم تغيير وجبة ${mealType === 'breakfast' ? 'الفطور' : mealType === 'lunch' ? 'الغداء' : 'العشاء'} بنجاح! ✅`);
  };

  // Quick Apply: Alternating breakfast (مرة بيصارة ومرة خبز) for all days
  const handleApplyAlternatingBreakfast = () => {
    const breadBfast = RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0];
    const bissaraBfast = RECIPES_MAP['bf_bissara_classic'] || RECIPES_LIBRARY[1];
    
    const updatedDays = activePlan.days.map((day, idx) => ({
      ...day,
      breakfast: idx % 2 === 0 ? { ...breadBfast } : { ...bissaraBfast }
    }));

    const updatedPlan: CustomMealPlan = {
      ...activePlan,
      days: updatedDays
    };

    onUpdatePlanMeals(updatedPlan);
    showNotification('تم تطبيق فطور متناوب بنجاح: يوم خبز وفرماج 🥖 ويوم بيصارة الفول 🫘!');
  };

  // Quick Apply: Unified standard breakfast (خبز كامل + فرماجة + بيضة + أتاي) for all days
  const handleApplyUnifiedBreakfast = () => {
    const standardBfast = RECIPES_MAP['bf_standard_darwich'] || RECIPES_LIBRARY[0];
    const updatedDays = activePlan.days.map((day) => ({
      ...day,
      breakfast: { ...standardBfast }
    }));

    const updatedPlan: CustomMealPlan = {
      ...activePlan,
      days: updatedDays
    };

    onUpdatePlanMeals(updatedPlan);
    showNotification('تم تطبيق فطور الدرويش الموحد (خبز + فرماجة + بيضة) لجميع الأيام! 🥖🥚');
  };

  // Randomize / Suggest smart meal for active day
  const handleRandomizeActiveDay = () => {
    const bfasts = RECIPES_LIBRARY.filter((r) => r.category === 'breakfast');
    const lunches = RECIPES_LIBRARY.filter((r) => r.category === 'lunch');
    const dinners = RECIPES_LIBRARY.filter((r) => r.category === 'dinner');

    const randomBfast = bfasts[Math.floor(Math.random() * bfasts.length)];
    const randomLunch = lunches[Math.floor(Math.random() * lunches.length)];
    const randomDinner = dinners[Math.floor(Math.random() * dinners.length)];

    const updatedDays = activePlan.days.map((day, idx) => {
      if (idx === safeDayIndex) {
        return {
          ...day,
          breakfast: randomBfast,
          lunch: randomLunch,
          dinner: randomDinner
        };
      }
      return day;
    });

    onUpdatePlanMeals({
      ...activePlan,
      days: updatedDays
    });
    showNotification(`تم اقتراح وجبات متنوعة جديدة لـ ${activeDaySlot.dayNameAr}! 🎲`);
  };

  const handleShare = () => {
    const text = `🍽️ ${activePlan.title} — ${activeDaySlot.dayNameAr}:
🌅 الفطور: ${activeDaySlot.breakfast.name} (~${activeDaySlot.breakfast.calories || 360} kcal)
🍲 الغداء: ${activeDaySlot.lunch.name} (~${activeDaySlot.lunch.calories || 460} kcal)
🌙 العشاء: ${activeDaySlot.dinner.name} (~${activeDaySlot.dinner.calories || 340} kcal)
💰 طعام صحي واقتصادي متوازن 100%`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setShowCopyAlert(true);
      setTimeout(() => setShowCopyAlert(false), 2500);
    }
  };

  // Day calculations
  const totalDayCal = (
    (activeDaySlot.breakfast.calories || 360) +
    (activeDaySlot.lunch.calories || 460) +
    (activeDaySlot.dinner.calories || 340)
  ) * householdSize;

  const totalDayProt = (
    (activeDaySlot.breakfast.proteinGrams || 16) +
    (activeDaySlot.lunch.proteinGrams || 23) +
    (activeDaySlot.dinner.proteinGrams || 18)
  ) * householdSize;

  const totalDayPrice = (
    (activeDaySlot.breakfast.estimatedPriceMAD || 4.5) +
    (activeDaySlot.lunch.estimatedPriceMAD || 5.0) +
    (activeDaySlot.dinner.estimatedPriceMAD || 4.2)
  ) * householdSize;

  return (
    <div className="space-y-5 pb-20 animate-in fade-in duration-300" dir="rtl">
      
      {/* Toast notification */}
      {notificationMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 border border-gray-700 animate-in fade-in slide-in-from-top-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {/* Main Top Bar: Active Plan Info & Master Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-gray-100 shadow-sm space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                الخطة المفعلة
              </span>
              <span className="text-xs text-gray-500 font-bold">
                {activePlan.durationDays} أيام · {activePlan.days.length * 3} وجبة
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-gray-900 mt-1 flex items-center gap-2">
              <span>{activePlan.title}</span>
            </h1>
            {activePlan.description && (
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                {activePlan.description}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPlanManagerOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>إدارة وتبديل الخطط 📋</span>
            </button>

            <button
              onClick={handleShare}
              className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              title="نسخ وجبات اليوم"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{showCopyAlert ? 'تم النسخ ✅' : 'مشاركة'}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="px-3 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border border-gray-200"
              title="طباعة الجدول"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>طباعة</span>
            </button>
          </div>
        </div>

        {/* Quick Plan Actions Bar (Alternating / Unified Breakfast & Suggest Smart Meals) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleApplyAlternatingBreakfast}
              className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
              title="تطبيق فطور متناوب: يوم بيصارة فول ويوم خبز وفرماج وبيض"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>فطور متناوب (مرة بيصارة 🫘 ومرة خبز 🥖)</span>
            </button>

            <button
              onClick={handleApplyUnifiedBreakfast}
              className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              title="تثبيت فطور الخبز الكامل والفرماجة والبيضة لكل الأيام بنقرة واحدة"
            >
              <Wheat className="w-3.5 h-3.5 text-amber-700" />
              <span>فطور الخبز الموحد (خبز + فرماجة + بيضة) 🥖</span>
            </button>

            <button
              onClick={handleRandomizeActiveDay}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              title="اقتراح وجبات جديدة لليوم المختار"
            >
              <Shuffle className="w-3.5 h-3.5 text-indigo-700" />
              <span>تنويع وجبات هاد اليوم 🎲</span>
            </button>
          </div>

          <div className="text-[11px] text-gray-500 font-bold">
            الأسرة: <strong className="text-emerald-800 font-black">{householdSize === 1 ? 'شخص واحد' : `${householdSize} أشخاص`}</strong>
          </div>
        </div>
      </div>

      {/* Dynamic Days Selector Bar */}
      <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {currentDays.map((day, idx) => {
            const isSelected = safeDayIndex === idx;
            return (
              <button
                key={day.dayIndex ?? idx}
                onClick={() => setSelectedDayIndex(idx)}
                className={`flex-1 min-w-[85px] py-2.5 px-2 rounded-xl text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-l from-emerald-700 to-green-700 text-white font-black shadow-sm scale-[1.02]'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold border border-gray-100'
                }`}
              >
                <span className="block text-xs sm:text-sm">{day.dayNameAr}</span>
                {day.dayNameFr && (
                  <span className={`block text-[10px] mt-0.5 ${isSelected ? 'text-emerald-100' : 'text-gray-400'}`}>
                    {day.dayNameFr}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Daily Summary & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50/60 p-3.5 rounded-2xl border border-emerald-100">
        
        {/* Meal Type Filter */}
        <div className="flex items-center gap-1.5">
          {[
            { id: 'all', label: 'كل الوجبات' },
            { id: 'breakfast', label: 'الفطور 🌅' },
            { id: 'lunch', label: 'الغداء 🍲' },
            { id: 'dinner', label: 'العشاء 🌙' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterType === tab.id
                  ? 'bg-gray-900 text-white shadow-xs'
                  : 'bg-white hover:bg-gray-100 text-gray-600 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Macro Totals for the Day */}
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="text-amber-800 bg-amber-100/70 px-2.5 py-1 rounded-lg">
            🔥 ~{totalDayCal} سعرة
          </span>
          <span className="text-emerald-800 bg-emerald-100/70 px-2.5 py-1 rounded-lg">
            💪 ~{totalDayProt}g بروتين
          </span>
          <span className="text-blue-800 bg-blue-100/70 px-2.5 py-1 rounded-lg">
            💰 ~{totalDayPrice.toFixed(1)} درهم
          </span>
        </div>
      </div>

      {/* Meal Cards for Selected Day */}
      <div className="space-y-4">
        
        {/* 1. Breakfast Card */}
        {(filterType === 'all' || filterType === 'breakfast') && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-6 hover:border-emerald-200 transition-all space-y-3.5">
            {/* Top Bar: Badges + Price */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-3xl p-2 bg-emerald-50 rounded-2xl border border-emerald-100 shrink-0 shadow-2xs">
                  {activeDaySlot.breakfast.emoji || '🌅'}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900">
                    الفطور 🌅
                  </span>
                  <span className="text-xs text-gray-500 font-bold bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
                    07:00 - 08:30
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-green-50 text-green-700 border border-green-200 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-green-600" />
                    حلال 100%
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                <span className="text-xs font-black text-emerald-900 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-xl">
                  ~{((activeDaySlot.breakfast.estimatedPriceMAD || 4.5) * householdSize).toFixed(1)} درهم
                </span>
              </div>
            </div>

            {/* Title & Subtitle - Full Width */}
            <div className="pt-0.5">
              <h2 className="text-base sm:text-lg font-black text-gray-900 leading-snug">
                {activeDaySlot.breakfast.name}
              </h2>
              {activeDaySlot.breakfast.nameFr && (
                <p className="text-xs text-gray-400 italic mt-0.5">
                  {activeDaySlot.breakfast.nameFr}
                </p>
              )}
            </div>

            {/* Responsive Macro Stats Bar */}
            <div className="flex items-center gap-2 text-xs font-bold flex-wrap bg-gray-50/90 p-2 rounded-xl border border-gray-100">
              <span className="text-amber-900 bg-amber-100/80 px-2.5 py-1 rounded-lg">
                🔥 ~{(activeDaySlot.breakfast.calories || 360) * householdSize} سعرة
              </span>
              <span className="text-emerald-900 bg-emerald-100/80 px-2.5 py-1 rounded-lg">
                💪 {activeDaySlot.breakfast.proteinGrams ? `${activeDaySlot.breakfast.proteinGrams * householdSize}g بروتين` : activeDaySlot.breakfast.protein}
              </span>
              <span className="text-blue-900 bg-blue-100/80 px-2.5 py-1 rounded-lg">
                💰 {householdSize > 1 ? `~${((activeDaySlot.breakfast.estimatedPriceMAD || 4.5) * householdSize).toFixed(1)} درهم (${householdSize} أفراد)` : `~${(activeDaySlot.breakfast.estimatedPriceMAD || 4.5).toFixed(1)} درهم`}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-emerald-50/30 p-3 rounded-2xl border border-emerald-100/60">
              {activeDaySlot.breakfast.detail}
            </p>

            {/* Quick Ingredients with Grams Preview */}
            {activeDaySlot.breakfast.ingredientsWithGrams && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeDaySlot.breakfast.ingredientsWithGrams.map((ing, i) => (
                  <span key={i} className="text-[11px] bg-emerald-50 text-emerald-900 border border-emerald-200/80 px-2 py-0.5 rounded-lg font-bold">
                    {ing.nameAr}: {ing.grams * householdSize} {ing.unit}
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons: Details + Swap */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                <Clock className="w-3.5 h-3.5 text-orange-500" />
                <span>التحضير: {activeDaySlot.breakfast.prepTime || '10 دقائق'}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSwappingSlot({
                    dayIndex: safeDayIndex,
                    mealType: 'breakfast',
                    dayName: activeDaySlot.dayNameAr
                  })}
                  className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Repeat className="w-3.5 h-3.5 text-amber-700" />
                  <span>تبديل الفطور 🔄</span>
                </button>

                <button
                  onClick={() => onOpenMealDetail(activeDaySlot.breakfast, 'breakfast', activeDaySlot.dayNameAr)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                >
                  <ChefHat className="w-3.5 h-3.5" />
                  <span>المقادير والطهي ←</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. Lunch Card */}
        {(filterType === 'all' || filterType === 'lunch') && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-6 hover:border-orange-200 transition-all space-y-3.5">
            {/* Top Bar: Badges + Price */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-3xl p-2 bg-orange-50 rounded-2xl border border-orange-100 shrink-0 shadow-2xs">
                  {activeDaySlot.lunch.emoji || '🍲'}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-orange-100 text-orange-900">
                    الغداء 🍲
                  </span>
                  <span className="text-xs text-gray-500 font-bold bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
                    12:30 - 14:30
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-green-50 text-green-700 border border-green-200 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-green-600" />
                    حلال 100%
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                <span className="text-xs font-black text-orange-900 bg-orange-50 border border-orange-200/80 px-2.5 py-1 rounded-xl">
                  ~{((activeDaySlot.lunch.estimatedPriceMAD || 5.0) * householdSize).toFixed(1)} درهم
                </span>
              </div>
            </div>

            {/* Title & Subtitle - Full Width */}
            <div className="pt-0.5">
              <h2 className="text-base sm:text-lg font-black text-gray-900 leading-snug">
                {activeDaySlot.lunch.name}
              </h2>
              {activeDaySlot.lunch.nameFr && (
                <p className="text-xs text-gray-400 italic mt-0.5">
                  {activeDaySlot.lunch.nameFr}
                </p>
              )}
            </div>

            {/* Responsive Macro Stats Bar */}
            <div className="flex items-center gap-2 text-xs font-bold flex-wrap bg-gray-50/90 p-2 rounded-xl border border-gray-100">
              <span className="text-amber-900 bg-amber-100/80 px-2.5 py-1 rounded-lg">
                🔥 ~{(activeDaySlot.lunch.calories || 460) * householdSize} سعرة
              </span>
              <span className="text-emerald-900 bg-emerald-100/80 px-2.5 py-1 rounded-lg">
                💪 {activeDaySlot.lunch.proteinGrams ? `${activeDaySlot.lunch.proteinGrams * householdSize}g بروتين` : activeDaySlot.lunch.protein}
              </span>
              <span className="text-blue-900 bg-blue-100/80 px-2.5 py-1 rounded-lg">
                💰 {householdSize > 1 ? `~${((activeDaySlot.lunch.estimatedPriceMAD || 5.0) * householdSize).toFixed(1)} درهم (${householdSize} أفراد)` : `~${(activeDaySlot.lunch.estimatedPriceMAD || 5.0).toFixed(1)} درهم`}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-orange-50/30 p-3 rounded-2xl border border-orange-100/60">
              {activeDaySlot.lunch.detail}
            </p>

            {/* Quick Ingredients with Grams Preview */}
            {activeDaySlot.lunch.ingredientsWithGrams && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeDaySlot.lunch.ingredientsWithGrams.map((ing, i) => (
                  <span key={i} className="text-[11px] bg-orange-50 text-orange-900 border border-orange-200/80 px-2 py-0.5 rounded-lg font-bold">
                    {ing.nameAr}: {ing.grams * householdSize} {ing.unit}
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons: Details + Swap */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                <Clock className="w-3.5 h-3.5 text-orange-500" />
                <span>التحضير: {activeDaySlot.lunch.prepTime || '30 دقيقة'}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSwappingSlot({
                    dayIndex: safeDayIndex,
                    mealType: 'lunch',
                    dayName: activeDaySlot.dayNameAr
                  })}
                  className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Repeat className="w-3.5 h-3.5 text-amber-700" />
                  <span>تبديل الغداء 🔄</span>
                </button>

                <button
                  onClick={() => onOpenMealDetail(activeDaySlot.lunch, 'lunch', activeDaySlot.dayNameAr)}
                  className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                >
                  <ChefHat className="w-3.5 h-3.5" />
                  <span>المقادير والطهي ←</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 3. Dinner Card */}
        {(filterType === 'all' || filterType === 'dinner') && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-6 hover:border-indigo-200 transition-all space-y-3.5">
            {/* Top Bar: Badges + Price */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-3xl p-2 bg-indigo-50 rounded-2xl border border-indigo-100 shrink-0 shadow-2xs">
                  {activeDaySlot.dinner.emoji || '🌙'}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-900">
                    العشاء 🌙
                  </span>
                  <span className="text-xs text-gray-500 font-bold bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
                    19:30 - 21:00
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-green-50 text-green-700 border border-green-200 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-green-600" />
                    حلال 100%
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                <span className="text-xs font-black text-indigo-900 bg-indigo-50 border border-indigo-200/80 px-2.5 py-1 rounded-xl">
                  ~{((activeDaySlot.dinner.estimatedPriceMAD || 4.2) * householdSize).toFixed(1)} درهم
                </span>
              </div>
            </div>

            {/* Title & Subtitle - Full Width */}
            <div className="pt-0.5">
              <h2 className="text-base sm:text-lg font-black text-gray-900 leading-snug">
                {activeDaySlot.dinner.name}
              </h2>
              {activeDaySlot.dinner.nameFr && (
                <p className="text-xs text-gray-400 italic mt-0.5">
                  {activeDaySlot.dinner.nameFr}
                </p>
              )}
            </div>

            {/* Responsive Macro Stats Bar */}
            <div className="flex items-center gap-2 text-xs font-bold flex-wrap bg-gray-50/90 p-2 rounded-xl border border-gray-100">
              <span className="text-amber-900 bg-amber-100/80 px-2.5 py-1 rounded-lg">
                🔥 ~{(activeDaySlot.dinner.calories || 340) * householdSize} سعرة
              </span>
              <span className="text-emerald-900 bg-emerald-100/80 px-2.5 py-1 rounded-lg">
                💪 {activeDaySlot.dinner.proteinGrams ? `${activeDaySlot.dinner.proteinGrams * householdSize}g بروتين` : activeDaySlot.dinner.protein}
              </span>
              <span className="text-blue-900 bg-blue-100/80 px-2.5 py-1 rounded-lg">
                💰 {householdSize > 1 ? `~${((activeDaySlot.dinner.estimatedPriceMAD || 4.2) * householdSize).toFixed(1)} درهم (${householdSize} أفراد)` : `~${(activeDaySlot.dinner.estimatedPriceMAD || 4.2).toFixed(1)} درهم`}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-indigo-50/30 p-3 rounded-2xl border border-indigo-100/60">
              {activeDaySlot.dinner.detail}
            </p>

            {/* Quick Ingredients with Grams Preview */}
            {activeDaySlot.dinner.ingredientsWithGrams && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeDaySlot.dinner.ingredientsWithGrams.map((ing, i) => (
                  <span key={i} className="text-[11px] bg-indigo-50 text-indigo-900 border border-indigo-200/80 px-2 py-0.5 rounded-lg font-bold">
                    {ing.nameAr}: {ing.grams * householdSize} {ing.unit}
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons: Details + Swap */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                <Clock className="w-3.5 h-3.5 text-orange-500" />
                <span>التحضير: {activeDaySlot.dinner.prepTime || '15 دقيقة'}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSwappingSlot({
                    dayIndex: safeDayIndex,
                    mealType: 'dinner',
                    dayName: activeDaySlot.dayNameAr
                  })}
                  className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Repeat className="w-3.5 h-3.5 text-amber-700" />
                  <span>تبديل العشاء 🔄</span>
                </button>

                <button
                  onClick={() => onOpenMealDetail(activeDaySlot.dinner, 'dinner', activeDaySlot.dayNameAr)}
                  className="px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                >
                  <ChefHat className="w-3.5 h-3.5" />
                  <span>المقادير والطهي ←</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Plan Manager Modal */}
      <PlanManagerModal
        isOpen={isPlanManagerOpen}
        activePlanId={activePlan.id}
        savedPlans={savedPlans}
        onSelectPlan={onSelectPlan}
        onCreatePlan={onCreatePlan}
        onDeletePlan={onDeletePlan}
        onCompletePlan={onCompletePlan}
        onClose={() => setIsPlanManagerOpen(false)}
      />

      {/* Meal Swapper / Selector Modal */}
      {swappingSlot && (
        <MealSelectorModal
          isOpen={!!swappingSlot}
          targetMealType={swappingSlot.mealType}
          dayName={swappingSlot.dayName}
          onSelectMeal={handleSelectSwappedMeal}
          onClose={() => setSwappingSlot(null)}
        />
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { 
  X, 
  Clock, 
  Flame, 
  Dumbbell, 
  Sparkles, 
  Check, 
  ChefHat, 
  HeartHandshake, 
  Scale, 
  Coins, 
  ShieldCheck, 
  Wheat, 
  Activity,
  Users,
  Repeat,
  Plus
} from 'lucide-react';
import { MealItem } from '../types';

interface MealDetailModalProps {
  meal: MealItem | null;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | '';
  dayName: string;
  householdSize: number;
  onClose: () => void;
  onSwapMeal?: () => void;
}

const TYPE_NAMES: Record<string, string> = {
  breakfast: 'وجبة الفطور 🌅',
  lunch: 'وجبة الغداء 🍲',
  dinner: 'وجبة العشاء 🌙',
  snack: 'كوطي خفيف ☕',
  '': 'وجبة صحية'
};

export const MealDetailModal: React.FC<MealDetailModalProps> = ({
  meal,
  mealType,
  dayName,
  householdSize,
  onClose,
  onSwapMeal
}) => {
  const [multiplier, setMultiplier] = useState<number>(householdSize);

  if (!meal) return null;

  const cal = meal.calories ? meal.calories * multiplier : 380 * multiplier;
  const price = meal.estimatedPriceMAD ? (meal.estimatedPriceMAD * multiplier).toFixed(1) : (4.5 * multiplier).toFixed(1);
  const protGrams = meal.proteinGrams ? meal.proteinGrams * multiplier : undefined;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      dir="rtl"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-100 p-5 sm:p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Title & Close */}
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-gray-100">
          <div className="flex items-start gap-3">
            <span className="text-4xl p-2.5 bg-emerald-50 rounded-2xl border border-emerald-100 shadow-xs shrink-0">
              {meal.emoji || '🍽️'}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-black px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900">
                  {TYPE_NAMES[mealType] || 'وجبة صحية'} {dayName ? `· ${dayName}` : ''}
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-green-50 text-green-700 border border-green-200 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-green-600" />
                  حلال 100%
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-gray-900 mt-1.5 leading-snug">
                {meal.name}
              </h2>
              {meal.nameFr && (
                <p className="text-xs text-gray-400 italic mt-0.5">
                  {meal.nameFr}
                </p>
              )}
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Portion multiplier control */}
        <div className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-700" />
            <span className="text-xs font-bold text-gray-800">حساب المقادير لـ:</span>
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 6].map((num) => (
              <button
                key={num}
                onClick={() => setMultiplier(num)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  multiplier === num
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                }`}
              >
                {num === 1 ? 'شخص 1' : `${num} أشخاص`}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics: Time, Calories, Protein, Price */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="bg-orange-50/80 border border-orange-100 rounded-2xl p-2.5 text-center">
            <div className="flex items-center justify-center gap-1 text-orange-600 text-[11px] font-bold mb-0.5">
              <Clock className="w-3 h-3" />
              <span>التحضير</span>
            </div>
            <span className="font-black text-orange-950 text-xs sm:text-sm">
              {meal.prepTime || '20 دقيقة'}
            </span>
          </div>

          <div className="bg-amber-50/80 border border-amber-100 rounded-2xl p-2.5 text-center">
            <div className="flex items-center justify-center gap-1 text-amber-600 text-[11px] font-bold mb-0.5">
              <Flame className="w-3 h-3" />
              <span>السعرات</span>
            </div>
            <span className="font-black text-amber-950 text-xs sm:text-sm">
              ~{cal} kcal
            </span>
          </div>

          <div className="bg-emerald-50/80 border border-emerald-100 rounded-2xl p-2.5 text-center">
            <div className="flex items-center justify-center gap-1 text-emerald-600 text-[11px] font-bold mb-0.5">
              <Dumbbell className="w-3 h-3" />
              <span>البروتين</span>
            </div>
            <span className="font-black text-emerald-950 text-xs sm:text-sm">
              {protGrams ? `${protGrams}g بروتين` : (meal.protein || '18g بروتين')}
            </span>
          </div>

          <div className="bg-blue-50/80 border border-blue-100 rounded-2xl p-2.5 text-center">
            <div className="flex items-center justify-center gap-1 text-blue-600 text-[11px] font-bold mb-0.5">
              <Coins className="w-3 h-3" />
              <span>التكلفة التقديرية</span>
            </div>
            <span className="font-black text-blue-950 text-xs sm:text-sm">
              ~{price} درهم
            </span>
          </div>
        </div>

        {/* Nutritional Macros Details (Carbs, Fats, Fiber) */}
        {(meal.carbsGrams || meal.fatGrams || meal.fiberGrams) && (
          <div className="flex items-center justify-around bg-emerald-50/40 p-2.5 rounded-xl border border-emerald-100 text-xs font-semibold text-gray-700">
            <div className="text-center">
              <span className="text-[10px] text-gray-500 block">كاربوهيدرات</span>
              <strong className="text-emerald-900 font-bold">{meal.carbsGrams ? meal.carbsGrams * multiplier : 45 * multiplier}g</strong>
            </div>
            <span className="text-gray-300">|</span>
            <div className="text-center">
              <span className="text-[10px] text-gray-500 block">دهون صحية</span>
              <strong className="text-emerald-900 font-bold">{meal.fatGrams ? meal.fatGrams * multiplier : 12 * multiplier}g</strong>
            </div>
            <span className="text-gray-300">|</span>
            <div className="text-center">
              <span className="text-[10px] text-gray-500 block">ألياف مشبعة</span>
              <strong className="text-emerald-900 font-bold">{meal.fiberGrams ? meal.fiberGrams * multiplier : 8 * multiplier}g</strong>
            </div>
          </div>
        )}

        {/* Description / Summary */}
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-3.5 text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
          {meal.detail}
        </div>

        {/* Exact Ingredients in Grams Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-sm sm:text-base flex items-center gap-2">
              <Scale className="w-4 h-4 text-emerald-700" />
              <span>المقادير الدقيقة بالغرامات</span>
            </h3>
            <span className="text-xs bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full font-bold">
              {multiplier === 1 ? 'مقدرة لشخص واحد' : `مقدرة لـ ${multiplier} أشخاص`}
            </span>
          </div>

          {meal.ingredientsWithGrams && meal.ingredientsWithGrams.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
              {meal.ingredientsWithGrams.map((ing, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center justify-between bg-gray-50 p-2.5 rounded-xl border border-gray-100 hover:border-emerald-200 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="font-bold text-gray-800">{ing.nameAr || ing.name}</span>
                    {ing.note && (
                      <span className="text-[11px] text-gray-400 font-normal">({ing.note})</span>
                    )}
                  </div>
                  <span className="font-black text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 text-xs shrink-0">
                    {ing.unit === 'غرام' || ing.unit === 'g' 
                      ? `${ing.grams * multiplier} غرام`
                      : ing.unit === 'مل' || ing.unit === 'ml'
                      ? `${ing.grams * multiplier} مل`
                      : `${ing.grams * multiplier} ${ing.unit}`}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-700">
              {(meal.ingredients || []).map((ing, idx) => (
                <li key={idx} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="font-medium">{ing}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Step by step cooking instructions */}
        {meal.steps && meal.steps.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-sm sm:text-base flex items-center gap-2">
              <ChefHat className="w-4 h-4 text-amber-600" />
              <span>طريقة التحضير والطهي خطوة بخطوة</span>
            </h3>

            <div className="space-y-2">
              {meal.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2.5 bg-white p-3 rounded-2xl border border-gray-100 shadow-2xs">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Benefits & Health value */}
        {meal.benefits && meal.benefits.length > 0 && (
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-3.5 space-y-2">
            <h4 className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-emerald-700" />
              <span>فوائد هاد الوجبة لصحتك وميزانيتك:</span>
            </h4>
            <div className="space-y-1">
              {meal.benefits.map((b, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-emerald-900 font-medium">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons: Swap Meal or Close */}
        <div className="flex items-center gap-3 pt-2">
          {onSwapMeal && (
            <button
              onClick={() => {
                onClose();
                onSwapMeal();
              }}
              className="flex-1 py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Repeat className="w-4 h-4" />
              <span>تبديل هاد الوجبة بأكلة أخرى</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
          >
            إغلاق
          </button>
        </div>

      </div>
    </div>
  );
};

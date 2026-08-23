import React, { useState, useMemo } from 'react';
import { 
  X, 
  Search, 
  Plus, 
  Clock, 
  Flame, 
  Dumbbell, 
  Check, 
  Sparkles, 
  Scale, 
  ShieldCheck, 
  ChefHat,
  Filter
} from 'lucide-react';
import { MealItem } from '../types';
import { RECIPES_LIBRARY } from '../data/recipesLibrary';

interface MealSelectorModalProps {
  isOpen: boolean;
  targetMealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  dayName: string;
  onSelectMeal: (meal: MealItem) => void;
  onClose: () => void;
}

export const MealSelectorModal: React.FC<MealSelectorModalProps> = ({
  isOpen,
  targetMealType,
  dayName,
  onSelectMeal,
  onClose
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'breakfast' | 'lunch' | 'dinner'>('all');
  const [showCustomForm, setShowCustomForm] = useState(false);

  // Custom meal state
  const [customName, setCustomName] = useState('');
  const [customDetail, setCustomDetail] = useState('');
  const [customEmoji, setCustomEmoji] = useState('🍲');
  const [customPrepTime, setCustomPrepTime] = useState('15 دقيقة');
  const [customCalories, setCustomCalories] = useState('350');
  const [customProtein, setCustomProtein] = useState('18');
  const [customIngredientsStr, setCustomIngredientsStr] = useState('خبز كامل (80g)، بيضتان (110g)، زيت زيتون (10g)');
  const [customStepsStr, setCustomStepsStr] = useState('طهي المكونات وتقديمها ساخنة مع التوابل');

  // Filter library
  const filteredRecipes = useMemo(() => {
    return RECIPES_LIBRARY.filter((recipe) => {
      // Category filter
      if (selectedCategory !== 'all' && recipe.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      const matchName = recipe.name.toLowerCase().includes(q);
      const matchDetail = recipe.detail.toLowerCase().includes(q);
      const matchIng = (recipe.ingredients || []).some((ing) => ing.toLowerCase().includes(q));
      return matchName || matchDetail || matchIng;
    });
  }, [searchQuery, selectedCategory]);

  if (!isOpen) return null;

  const handleSaveCustomMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const ingredients = customIngredientsStr
      .split(/[\n,،]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const steps = customStepsStr
      .split(/[\n\.]/)
      .map((s) => s.trim())
      .filter(Boolean);

    const newCustomMeal: MealItem = {
      id: `custom_${Date.now()}`,
      name: customName.trim(),
      emoji: customEmoji || '🍲',
      color: 'bg-emerald-50 text-emerald-900 border-emerald-200',
      detail: customDetail.trim() || 'وجبة صحية مخصصة من إعدادك الخاص.',
      category: targetMealType,
      prepTime: customPrepTime || '15 دقيقة',
      calories: parseInt(customCalories, 10) || 350,
      protein: `${customProtein || '18'} غرام بروتين`,
      proteinGrams: parseInt(customProtein, 10) || 18,
      ingredients,
      steps: steps.length > 0 ? steps : ['طهي المكونات على نار هادئة والتقديم ساخناً.'],
      benefits: ['وجبة صحية مخصصة وموزونة حسب رغبتك'],
      isCustom: true
    };

    onSelectMeal(newCustomMeal);
    onClose();
  };

  const CATEGORY_NAMES = {
    breakfast: 'الفطور 🌅',
    lunch: 'الغداء 🍲',
    dinner: 'العشاء 🌙',
    snack: 'كوطي ☕'
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      dir="rtl"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-gray-100 p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-gray-100 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                تبديل وجبة {CATEGORY_NAMES[targetMealType] || 'الوجبة'} · {dayName}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-gray-900 mt-1">
              اختر أكلة صحية وموزونة بالغرامات 🍲
            </h2>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              أكلات مغربية حلال واقتصادية (~15 درهم/يوم) مع المقادير وطريقة التحضير
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Switch: Library vs Custom Form */}
        <div className="flex items-center gap-2 py-3 shrink-0">
          <button
            onClick={() => setShowCustomForm(false)}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              !showCustomForm
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            📚 مكتبة الأكلات الجاهزة ({RECIPES_LIBRARY.length} وصفة)
          </button>

          <button
            onClick={() => setShowCustomForm(true)}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              showCustomForm
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>كتابة أكلة خاصة بي ✍️</span>
          </button>
        </div>

        {/* Custom Recipe Creation Form */}
        {showCustomForm ? (
          <form onSubmit={handleSaveCustomMeal} className="flex-1 overflow-y-auto space-y-4 py-2">
            <div className="bg-emerald-50/70 p-3 rounded-2xl border border-emerald-200 text-xs text-emerald-950">
              💡 دخل اسم الأكلة والمقادير بالغرامات باش تدخل في جدولك وتتبع سعراتها وبروتينها بسهولة.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="sm:col-span-3">
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  اسم الأكلة <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: طاجين الخضر بالبيض والزعتر"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  رمز الأكلة (Emoji)
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={customEmoji}
                  onChange={(e) => setCustomEmoji(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-center text-lg focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                وصف مختصر للأكلة
              </label>
              <input
                type="text"
                placeholder="وصف خفيف للمذاق والمكونات الرئيسية"
                value={customDetail}
                onChange={(e) => setCustomDetail(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  مدة التحضير
                </label>
                <input
                  type="text"
                  placeholder="15 دقيقة"
                  value={customPrepTime}
                  onChange={(e) => setCustomPrepTime(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-center focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  السعرات (kcal)
                </label>
                <input
                  type="number"
                  placeholder="380"
                  value={customCalories}
                  onChange={(e) => setCustomCalories(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-center focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  البروتين (g)
                </label>
                <input
                  type="number"
                  placeholder="20"
                  value={customProtein}
                  onChange={(e) => setCustomProtein(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-center focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                المقادير بالغرامات (مفصولة بفواصل أو أسطر)
              </label>
              <textarea
                rows={2}
                placeholder="100g عدس، 100g طماطم، 10g زيت زيتون، 80g خبز كامل"
                value={customIngredientsStr}
                onChange={(e) => setCustomIngredientsStr(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                طريقة التحضير
              </label>
              <textarea
                rows={2}
                placeholder="شحر البصل والثوم، أضف الطماطم والعدس والماء، واتركها تطهو لـ 25 دقيقة."
                value={customStepsStr}
                onChange={(e) => setCustomStepsStr(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
              >
                حفظ وإضافة هاد الأكلة للجدول ✅
              </button>

              <button
                type="button"
                onClick={() => setShowCustomForm(false)}
                className="py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition-all cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          </form>
        ) : (
          /* Library Browser */
          <div className="flex-1 flex flex-col min-h-0 space-y-3">
            
            {/* Search & Category Filter */}
            <div className="space-y-2 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute right-3 top-2.5" />
                <input
                  type="text"
                  placeholder="ابحث بالاسم أو المكونات (مثلاً: سردين، بيض، عدس، شوفان، بلبولة...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-3 pr-9 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-medium focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {[
                  { id: 'all', label: 'جميع الأكلات' },
                  { id: 'breakfast', label: 'الفطور 🌅' },
                  { id: 'lunch', label: 'الغداء 🍲' },
                  { id: 'dinner', label: 'العشاء 🌙' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id as any)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      selectedCategory === cat.id
                        ? 'bg-gray-900 text-white shadow-xs'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipes List */}
            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {filteredRecipes.length === 0 ? (
                <div className="text-center py-10 bg-gray-50 rounded-2xl border border-gray-100">
                  <span className="text-3xl block mb-2">🔍</span>
                  <p className="text-xs font-bold text-gray-600">
                    لم نجد أكلة تطابق بحثك "{searchQuery}"
                  </p>
                  <button
                    onClick={() => setShowCustomForm(true)}
                    className="mt-3 px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                  >
                    + أنشئ هاد الأكلة بنفسك الآن
                  </button>
                </div>
              ) : (
                filteredRecipes.map((recipe) => (
                  <div
                    key={recipe.id || recipe.name}
                    className="bg-white p-3.5 rounded-2xl border border-gray-100 hover:border-emerald-300 hover:shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-3xl p-2 bg-gray-50 rounded-xl border border-gray-100 shrink-0">
                        {recipe.emoji || '🍲'}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {CATEGORY_NAMES[recipe.category || 'lunch'] || 'وجبة'}
                          </span>
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                            {recipe.calories || 380} kcal
                          </span>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                            {recipe.protein || '18g بروتين'}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-gray-900 mt-1">
                          {recipe.name}
                        </h4>
                        <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5 font-medium">
                          {recipe.detail}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onSelectMeal(recipe);
                        onClose();
                      }}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 group-hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1 transition-all shrink-0 cursor-pointer shadow-2xs"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>اختيار هاد الوجبة</span>
                    </button>
                  </div>
                ))
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

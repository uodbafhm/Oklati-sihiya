import React, { useState } from 'react';
import { 
  Users, 
  Coins, 
  Calendar, 
  TrendingDown, 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  Lightbulb, 
  Utensils, 
  ShoppingCart, 
  CheckSquare, 
  ShieldCheck,
  Zap,
  Scale
} from 'lucide-react';
import { AppSettings, MealItem, CustomMealPlan } from '../types';
import { MEALS_DATA } from '../data/mealsData';
import { TIPS_DATA } from '../data/tipsData';
import { DAILY_BUDGET_PER_PERSON, WEEKLY_BUDGET_PER_PERSON, MONTHLY_BUDGET_PER_PERSON } from '../data/groceryData';

interface HomeViewProps {
  settings: AppSettings;
  activePlan?: CustomMealPlan;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  onNavigate: (tab: string) => void;
  onOpenMealDetail: (meal: MealItem, type: 'breakfast' | 'lunch' | 'dinner', dayName: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  settings,
  activePlan,
  onUpdateSettings,
  onNavigate,
  onOpenMealDetail
}) => {
  const [selectedTipTag, setSelectedTipTag] = useState<string>('الكل');

  // Determine today's day of week in Moroccan context
  const todayIdx = new Date().getDay(); // 0 = Sunday, 1 = Monday
  // Convert JS Sunday=0 to Monday=0 index: (todayIdx + 6) % 7
  const adjustedIdx = (todayIdx + 6) % 7;

  // Active plan day slot
  const currentPlanDays = activePlan?.days || [];
  const planDaySlot = currentPlanDays[adjustedIdx] || currentPlanDays[0];

  const todayBreakfast = planDaySlot?.breakfast || MEALS_DATA[0].breakfast;
  const todayLunch = planDaySlot?.lunch || MEALS_DATA[0].lunch;
  const todayDinner = planDaySlot?.dinner || MEALS_DATA[0].dinner;
  const dayTitleAr = planDaySlot?.dayNameAr || 'اليوم';

  const householdSize = settings.householdSize;
  const dailyTotal = householdSize * settings.budgetPerPerson;
  const weeklyTotal = householdSize * settings.budgetPerPerson * 7;
  const monthlyTotal = householdSize * settings.budgetPerPerson * 30;

  // Comparison with standard eating out / meat-heavy diet (~60 DH/day/person)
  const standardCostMonthly = householdSize * 65 * 30;
  const estimatedSavingsMonthly = standardCostMonthly - monthlyTotal;

  const filteredTips = selectedTipTag === 'الكل'
    ? TIPS_DATA
    : TIPS_DATA.filter((t) => t.tag === selectedTipTag);

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      
      {/* Hero Welcome Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-800 via-green-800 to-emerald-950 text-white p-6 sm:p-8 shadow-xl">
        <div className="absolute top-0 left-0 -translate-x-12 -translate-y-12 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 translate-x-12 translate-y-12 w-64 h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-700/60 border border-emerald-500/30 text-emerald-200 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>نظام غذائي مغربي أصيل · صحي واقتصادي 100٪</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              طعام الدرويش الصحي — ميزانية وصحة
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed font-medium">
              خطط وجبات أسرتك بـ <strong className="text-amber-300 font-extrabold">15 درهم في اليوم للشخص</strong> فقط. استمتع بالبيصارة، العدس، اللوبيا، السردين الطازج، البيض، وحسوة البلبولة بالنافع.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-center">
              <span className="text-xs text-emerald-200 font-semibold block">الميزانية اليومية</span>
              <span className="text-lg sm:text-xl font-black text-white">{settings.budgetPerPerson} درهم</span>
              <span className="text-[10px] text-emerald-300 block">/شخص/يوم</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-center">
              <span className="text-xs text-emerald-200 font-semibold block">البروتين الطبيعي</span>
              <span className="text-lg sm:text-xl font-black text-white">+55غ</span>
              <span className="text-[10px] text-emerald-300 block">بروتين يومياً</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-center">
              <span className="text-xs text-emerald-200 font-semibold block">توفير الأسرة</span>
              <span className="text-lg sm:text-xl font-black text-amber-300">~{estimatedSavingsMonthly.toLocaleString()} درهم</span>
              <span className="text-[10px] text-emerald-300 block">شهرياً</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-center">
              <span className="text-xs text-emerald-200 font-semibold block">التخطيط الأسبوعي</span>
              <span className="text-lg sm:text-xl font-black text-white">21 وجبة</span>
              <span className="text-[10px] text-emerald-300 block">7 أيام متكاملة</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('tracker')}
              className="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-sm flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <CheckSquare className="w-4 h-4" />
              <span>متابعة يومك الصحي</span>
            </button>

            <button
              onClick={() => onNavigate('meals')}
              className="px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm flex items-center gap-2 border border-white/20 transition-all cursor-pointer"
            >
              <Utensils className="w-4 h-4" />
              <span>جدول الوجبات (7 أيام)</span>
            </button>

            <button
              onClick={() => onNavigate('grocery')}
              className="px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm flex items-center gap-2 border border-white/20 transition-all cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>لائحة التقضية</span>
            </button>
          </div>
        </div>
      </section>

      {/* Household & Budget Live Calculator */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-lg">
              <Coins className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-gray-900">
                حاسبة الميزانية حسب أفراد الأسرة
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                المقادير والأسعار ولائحة التقضية تتكيف تلقائياً
              </p>
            </div>
          </div>

          {/* Household size selector buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
              <button
                key={size}
                onClick={() => onUpdateSettings({ householdSize: size })}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                  householdSize === size
                    ? 'bg-emerald-600 text-white shadow-xs scale-105'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {size === 1 ? 'شخص 1' : `${size} أشخاص`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800">الميزانية اليومية للأسرة</span>
              <span className="text-lg">☀️</span>
            </div>
            <div className="mt-3">
              <span className="text-2xl font-black text-emerald-950">{dailyTotal} درهم</span>
              <span className="text-xs text-emerald-700 block mt-0.5">
                ({settings.budgetPerPerson} درهم × {householdSize} {householdSize === 1 ? 'شخص' : 'أشخاص'})
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-100 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-teal-800">التقضية الأسبوعية للأسرة</span>
              <span className="text-lg">🛒</span>
            </div>
            <div className="mt-3">
              <span className="text-2xl font-black text-teal-950">{weeklyTotal} درهم</span>
              <span className="text-xs text-teal-700 block mt-0.5">
                ({settings.budgetPerPerson * 7} درهم × {householdSize} {householdSize === 1 ? 'شخص' : 'أشخاص'})
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-100 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-800">الميزانية الشهرية الكلية</span>
              <span className="text-lg">💰</span>
            </div>
            <div className="mt-3">
              <span className="text-2xl font-black text-amber-950">{monthlyTotal.toLocaleString()} درهم</span>
              <span className="text-xs text-amber-700 block mt-0.5">
                (توفر أكثر من {estimatedSavingsMonthly.toLocaleString()} درهم مقارنة بالأكل الجاهز)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Scale Quick Banner */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-green-950 text-white rounded-3xl p-5 sm:p-6 shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-3xl shadow-inner shrink-0">
            ⚖️
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black text-white">
                الميزان الذكي وحاسبة الغرامات ⚖️
              </h2>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-400 text-gray-950">
                جديد
              </span>
            </div>
            <p className="text-xs text-emerald-200/90 leading-relaxed font-medium">
              اعبر أي حاجة بالغرام (خبز، حليب، كاجو، لوز، بيض، شوفان...) في الصباح أو الليل واحسب السعرات والبروتين والمغنيسيوم فوراً!
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('scale')}
          className="px-5 py-2.5 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-gray-950 text-xs font-black flex items-center gap-1.5 transition-all shadow-md active:scale-95 whitespace-nowrap cursor-pointer shrink-0"
        >
          <Scale className="w-4 h-4 text-gray-950" />
          <span>افتح الميزان الرقمي ⚖️</span>
        </button>
      </section>

      {/* Today's Meals Quick Preview */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-lg">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-gray-900">
                  وجبات اليوم المقترحة ({dayTitleAr})
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800">
                  اليوم
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                فطور، غداء، وعشاء صحي متوازن وموزون بالغرامات
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('meals')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            <span>جدول الوجبات والخطط</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {/* Breakfast */}
          <div 
            onClick={() => onOpenMealDetail(todayBreakfast, 'breakfast', dayTitleAr)}
            className="p-4 rounded-2xl border border-gray-100 bg-gray-50/70 hover:bg-emerald-50/50 hover:border-emerald-200 transition-all cursor-pointer group space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                الفطور 🌅
              </span>
              <span className="text-2xl">{todayBreakfast.emoji || '🌅'}</span>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm group-hover:text-emerald-800 transition-colors">
                {todayBreakfast.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                {todayBreakfast.detail}
              </p>
            </div>
            <div className="flex items-center justify-between text-[11px] text-gray-600 pt-1 border-t border-gray-200/50 font-medium">
              <span>{todayBreakfast.calories || 360} سعرة · {todayBreakfast.protein || '16g بروتين'}</span>
              <span className="text-emerald-700 font-bold group-hover:underline">عرض الوصفة ←</span>
            </div>
          </div>

          {/* Lunch */}
          <div 
            onClick={() => onOpenMealDetail(todayLunch, 'lunch', dayTitleAr)}
            className="p-4 rounded-2xl border border-gray-100 bg-gray-50/70 hover:bg-orange-50/50 hover:border-orange-200 transition-all cursor-pointer group space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-orange-100 text-orange-800">
                الغداء 🍲
              </span>
              <span className="text-2xl">{todayLunch.emoji || '🍲'}</span>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm group-hover:text-orange-800 transition-colors">
                {todayLunch.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                {todayLunch.detail}
              </p>
            </div>
            <div className="flex items-center justify-between text-[11px] text-gray-600 pt-1 border-t border-gray-200/50 font-medium">
              <span>{todayLunch.calories || 460} سعرة · {todayLunch.protein || '23g بروتين'}</span>
              <span className="text-orange-700 font-bold group-hover:underline">عرض الوصفة ←</span>
            </div>
          </div>

          {/* Dinner */}
          <div 
            onClick={() => onOpenMealDetail(todayDinner, 'dinner', dayTitleAr)}
            className="p-4 rounded-2xl border border-gray-100 bg-gray-50/70 hover:bg-indigo-50/50 hover:border-indigo-200 transition-all cursor-pointer group space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800">
                العشاء 🌙
              </span>
              <span className="text-2xl">{todayDinner.emoji || '🌙'}</span>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-800 transition-colors">
                {todayDinner.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                {todayDinner.detail}
              </p>
            </div>
            <div className="flex items-center justify-between text-[11px] text-gray-600 pt-1 border-t border-gray-200/50 font-medium">
              <span>{todayDinner.calories || 340} سعرة · {todayDinner.protein || '18g بروتين'}</span>
              <span className="text-indigo-700 font-bold group-hover:underline">عرض الوصفة ←</span>
            </div>
          </div>
        </div>
      </section>

      {/* Moroccan Golden Tips Section */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-lg">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-gray-900">
                النصائح الذهبية للتوفير والتغذية الصحية
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                Conseils d'Or — بالدارجة المغربية والخبرة العملية
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            {['الكل', 'توفير', 'صحة', 'تغذية', 'عملي'].map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTipTag(tag)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                  selectedTipTag === tag
                    ? 'bg-purple-700 text-white shadow-xs'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {filteredTips.map((tip) => (
            <div 
              key={tip.id}
              className="p-4 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-sm transition-all space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{tip.icon}</span>
                  <h3 className="font-bold text-gray-900 text-sm">
                    {tip.title}
                  </h3>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${tip.tagColor}`}>
                  {tip.tag}
                </span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Nutrients & Health Pillars Card */}
      <section className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl border border-emerald-100 p-6 space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-700" />
          <div>
            <h2 className="text-base font-black text-emerald-950">
              ركائز صحة الدرويش في الأكل المغربي
            </h2>
            <p className="text-xs text-emerald-800 font-medium">
              علاش هاد النظام أرخص وأقوى للجسم من اللحوم والأكلات السريعة؟
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-emerald-100/60 shadow-2xs">
            <span className="text-2xl mb-1 block">🫘</span>
            <strong className="text-xs font-bold text-gray-900 block">القطاني والحبوب</strong>
            <span className="text-[11px] text-gray-600">بروتين نقي + ألياف تضبط السكر والقولون</span>
          </div>

          <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-emerald-100/60 shadow-2xs">
            <span className="text-2xl mb-1 block">🐟</span>
            <strong className="text-xs font-bold text-gray-900 block">السردين الطازج</strong>
            <span className="text-[11px] text-gray-600">أوميغا-3 + فيتامين D + كالسيوم للقلب</span>
          </div>

          <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-emerald-100/60 shadow-2xs">
            <span className="text-2xl mb-1 block">🥣</span>
            <strong className="text-xs font-bold text-gray-900 block">حسوة البلبولة</strong>
            <span className="text-[11px] text-gray-600">بيتا جلوكان للشعير لطاقة الصباح والمناعة</span>
          </div>

          <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-emerald-100/60 shadow-2xs">
            <span className="text-2xl mb-1 block">🫒</span>
            <strong className="text-xs font-bold text-gray-900 block">زيت الزيتون والكمون</strong>
            <span className="text-[11px] text-gray-600">مضادات أكسدة + راحة المعدة وسهولة الهضم</span>
          </div>
        </div>
      </section>

    </div>
  );
};

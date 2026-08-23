import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Droplets, 
  Pill, 
  Activity, 
  Award, 
  Calendar, 
  Sparkles, 
  Flame, 
  Check, 
  Save, 
  BookOpen,
  MessageSquare,
  Compass,
  Trophy,
  HelpCircle,
  Settings,
  ArrowRightLeft,
  Sun,
  Moon,
  Utensils,
  Scale
} from 'lucide-react';
import { DailyHabitChecklist, DayOfWeek, DayHistoryRecord, ActivityType, UserSupplement } from '../types';
import { MEALS_DATA } from '../data/mealsData';
import { DEFAULT_USER_SUPPLEMENTS } from '../data/supplementsData';

interface TrackerViewProps {
  supplements?: UserSupplement[];
  onNavigate: (tab: string) => void;
  onSaveHistoryRecord: (record: DayHistoryRecord) => void;
  onUpdateSupplements?: (supplements: UserSupplement[]) => void;
}

const ACTIVITIES: { id: ActivityType; label: string; icon: string }[] = [
  { id: 'walk', label: 'مشيت / فوتينغ 🏃‍♂️', icon: '🏃‍♂️' },
  { id: 'rope', label: 'الحبل في الدار 🪢', icon: '🪢' },
  { id: 'cardio', label: 'كارديو / تمارين 🏋️‍♂️', icon: '🏋️‍♂️' },
  { id: 'walk_outside', label: 'مشية وتريحة برا 🌳', icon: '🌳' },
  { id: 'light_walk', label: 'تمشية خفيفة في الحي 🚶‍♂️', icon: '🚶‍♂️' },
  { id: 'rest', label: 'يوم راحة واستشفاء 🛋️', icon: '🛋️' }
];

export const TrackerView: React.FC<TrackerViewProps> = ({ 
  supplements = DEFAULT_USER_SUPPLEMENTS,
  onNavigate, 
  onSaveHistoryRecord,
  onUpdateSupplements
}) => {
  const todayDateStr = new Date().toISOString().split('T')[0];
  const daysMap: DayOfWeek[] = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const todayIdx = new Date().getDay();
  const todayDayId = daysMap[todayIdx];
  const todayMealPlan = MEALS_DATA.find((d) => d.id === todayDayId) || MEALS_DATA[0];

  // Storage key for today's state
  const storageKey = `tracker_state_${todayDateStr}`;

  const [state, setState] = useState<DailyHabitChecklist>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          meals: parsed.meals || { breakfast: false, lunch: false, dinner: false },
          waterGlasses: parsed.waterGlasses || 0,
          supplements: parsed.supplements || { morning: false, evening: false },
          supplementsTaken: parsed.supplementsTaken || {},
          activity: parsed.activity || null,
          habits: parsed.habits || {
            reading: false,
            newPlace: false,
            solvedProblem: false,
            mainGoal: false,
            coldMessage: false
          },
          notes: parsed.notes || ''
        };
      }
    } catch (e) {
      console.error(e);
    }
    return {
      meals: { breakfast: false, lunch: false, dinner: false },
      waterGlasses: 0,
      supplements: { morning: false, evening: false },
      supplementsTaken: {},
      activity: null,
      habits: {
        reading: false,
        newPlace: false,
        solvedProblem: false,
        mainGoal: false,
        coldMessage: false
      },
      notes: ''
    };
  });

  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);
  const [alreadySavedToday, setAlreadySavedToday] = useState(false);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (e) {
      console.error(e);
    }
  }, [state, storageKey]);

  // Check if today was saved in history
  useEffect(() => {
    try {
      const historyStr = localStorage.getItem('monthly_history_records');
      if (historyStr) {
        const records: DayHistoryRecord[] = JSON.parse(historyStr);
        if (records.some((r) => r.date === todayDateStr)) {
          setAlreadySavedToday(true);
        }
      }
    } catch (e) {
      console.error(e);
    }
  }, [todayDateStr]);

  // Active supplements list and chronological groups
  const activeSupplements = supplements.filter((s) => s.isActive);
  
  // Morning supplements (morning, with breakfast, or with_meal)
  const morningSupplements = activeSupplements.filter(
    (s) => s.time === 'morning' || s.time === 'with_meal'
  );

  // Afternoon supplements (lunch/afternoon)
  const afternoonSupplements = activeSupplements.filter(
    (s) => s.time === 'afternoon'
  );

  // Evening/Night supplements (evening, bedtime, dinner - like Mivolis Mg+Ca+D3)
  const eveningSupplements = activeSupplements.filter(
    (s) => s.time === 'evening' || s.time === 'bedtime'
  );

  // Calculate score & completed items
  const activeSuppCount = activeSupplements.length;
  const totalTasks = 3 + 2 + Math.max(1, activeSuppCount) + 1 + 3; // 3 meals + 2 water + active supplements + 1 activity + 3 habits
  let completedPoints = 0;

  if (state.meals.breakfast) completedPoints++;
  if (state.meals.lunch) completedPoints++;
  if (state.meals.dinner) completedPoints++;

  // Water points
  if (state.waterGlasses >= 4) completedPoints++;
  if (state.waterGlasses >= 8) completedPoints++;

  // Supplements points
  let completedSupplementsCount = 0;
  activeSupplements.forEach((supp) => {
    const isTaken = state.supplementsTaken?.[supp.id] || 
      (supp.id === 'mivolis_mg_ca_d3' && state.supplements?.evening) ||
      ((supp.id === 'mivolis_a_z' || supp.id === 'doppelherz_a_z') && state.supplements?.morning) || false;
    
    if (isTaken) {
      completedPoints++;
      completedSupplementsCount++;
    }
  });

  // Activity points
  if (state.activity) completedPoints++;

  // Habits points
  const habitsDone = Object.values(state.habits).filter(Boolean).length;
  completedPoints += Math.min(3, habitsDone);

  const score = Math.min(100, Math.round((completedPoints / totalTasks) * 100));

  // Toggle meal
  const toggleMeal = (type: 'breakfast' | 'lunch' | 'dinner') => {
    setState((prev) => ({
      ...prev,
      meals: { ...prev.meals, [type]: !prev.meals[type] }
    }));
  };

  // Water actions
  const setWater = (count: number) => {
    setState((prev) => ({
      ...prev,
      waterGlasses: Math.max(0, Math.min(8, count))
    }));
  };

  // Toggle supplement dynamically
  const toggleSupplement = (suppId: string) => {
    setState((prev) => {
      const currentTaken = prev.supplementsTaken || {};
      const currentStatus = currentTaken[suppId] || 
        (suppId === 'mivolis_mg_ca_d3' && prev.supplements?.evening) ||
        ((suppId === 'mivolis_a_z' || suppId === 'doppelherz_a_z') && prev.supplements?.morning) || false;
      
      const newStatus = !currentStatus;
      const newSupplementsTaken = { ...currentTaken, [suppId]: newStatus };

      const legacyMorning = (suppId === 'mivolis_a_z' || suppId === 'doppelherz_a_z') 
        ? newStatus 
        : !!prev.supplements?.morning;

      const legacyEvening = (suppId === 'mivolis_mg_ca_d3') 
        ? newStatus 
        : !!prev.supplements?.evening;

      return {
        ...prev,
        supplementsTaken: newSupplementsTaken,
        supplements: {
          morning: legacyMorning,
          evening: legacyEvening
        }
      };
    });
  };

  // Switch between Mivolis and Doppelherz / A-Z
  const handleQuickSwitchToAZ = () => {
    if (!onUpdateSupplements) return;
    const updated = supplements.map((s) => {
      if (s.id === 'mivolis_mg_ca_d3') return { ...s, isActive: false };
      if (s.id === 'mivolis_a_z' || s.id === 'doppelherz_a_z') return { ...s, isActive: true };
      return s;
    });
    onUpdateSupplements(updated);
  };

  const handleQuickSwitchToMivolis = () => {
    if (!onUpdateSupplements) return;
    const updated = supplements.map((s) => {
      if (s.id === 'mivolis_mg_ca_d3') return { ...s, isActive: true };
      if (s.id === 'mivolis_a_z' || s.id === 'doppelherz_a_z') return { ...s, isActive: false };
      return s;
    });
    onUpdateSupplements(updated);
  };

  // Activity
  const selectActivity = (act: ActivityType) => {
    setState((prev) => ({
      ...prev,
      activity: prev.activity === act ? null : act
    }));
  };

  // Habit
  const toggleHabit = (habitKey: keyof DailyHabitChecklist['habits']) => {
    setState((prev) => ({
      ...prev,
      habits: {
        ...prev.habits,
        [habitKey]: !prev.habits[habitKey]
      }
    }));
  };

  // Validate & Save to Monthly History
  const handleValidateDay = () => {
    const record: DayHistoryRecord = {
      date: todayDateStr,
      dayNameAr: todayMealPlan.dayAr,
      score,
      completedItems: completedPoints,
      totalItems: totalTasks,
      data: state,
      savedAt: new Date().toISOString()
    };

    onSaveHistoryRecord(record);
    setAlreadySavedToday(true);
    setIsSavedModalOpen(true);

    if (score >= 80) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.error(e);
      }
    }
  };

  const isMivolisActive = supplements.find((s) => s.id === 'mivolis_mg_ca_d3')?.isActive;
  const isAZActive = supplements.find((s) => s.id === 'mivolis_a_z' || s.id === 'doppelherz_a_z')?.isActive;

  // Helper component to render a group of supplements
  const renderSupplementsCard = (
    groupItems: UserSupplement[],
    title: string,
    subtitle: string,
    timeIcon: 'morning' | 'afternoon' | 'evening',
    borderClass: string,
    bgHeaderClass: string,
    iconColor: string
  ) => {
    if (groupItems.length === 0) return null;

    const groupCompleted = groupItems.filter((supp) => {
      return state.supplementsTaken?.[supp.id] || 
        (supp.id === 'mivolis_mg_ca_d3' && state.supplements?.evening) ||
        ((supp.id === 'mivolis_a_z' || supp.id === 'doppelherz_a_z') && state.supplements?.morning) || false;
    }).length;

    return (
      <section className={`bg-white rounded-3xl border ${borderClass} shadow-sm p-5 space-y-3.5 transition-all`}>
        <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
          <div className="flex items-center gap-2">
            {timeIcon === 'morning' ? (
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-black">
                <Sun className="w-4 h-4" />
              </div>
            ) : timeIcon === 'afternoon' ? (
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center font-black">
                <Utensils className="w-4 h-4" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-black">
                <Moon className="w-4 h-4" />
              </div>
            )}
            <div>
              <h2 className="font-bold text-gray-900 text-base flex items-center gap-1.5">
                <span>{title}</span>
                <span className="text-xs font-normal text-gray-400">({subtitle})</span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-xs font-black ${iconColor}`}>
              {groupCompleted}/{groupItems.length} تم تناولها
            </span>
            <button
              onClick={() => onNavigate('settings')}
              className="text-[11px] font-bold px-2 py-0.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 flex items-center gap-1 transition-colors cursor-pointer"
              title="تعديل وقت المكمل أو الجرعة في الإعدادات"
            >
              <Settings className="w-3 h-3" />
              <span>الإعدادات</span>
            </button>
          </div>
        </div>

        {/* Quick Switcher Banner inside card */}
        {timeIcon === 'evening' && isMivolisActive && (
          <div className="p-2.5 bg-indigo-50/70 rounded-2xl border border-indigo-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-indigo-950 font-medium">
              🌙 برنامج الليل: <strong>Mivolis (ماغنيسيوم + كالسيوم + D3) حبة بعد العشاء</strong>
            </span>
            <button
              onClick={handleQuickSwitchToAZ}
              className="px-2.5 py-1 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] flex items-center justify-center gap-1 transition-colors cursor-pointer shrink-0"
              title="التبديل إلى Doppelherz / A-Z الصباحية"
            >
              <ArrowRightLeft className="w-3 h-3" />
              <span>انتهت العلبة؟ التبديل لـ Doppelherz A-Z صباحاً 🌅</span>
            </button>
          </div>
        )}

        {timeIcon === 'morning' && isAZActive && (
          <div className="p-2.5 bg-amber-50/70 rounded-2xl border border-amber-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-amber-950 font-medium">
              🌅 برنامج الصباح: <strong>Doppelherz / Mivolis A-Z (فيتامينات متعددة) مع الفطور</strong>
            </span>
            <button
              onClick={handleQuickSwitchToMivolis}
              className="px-2.5 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] flex items-center justify-center gap-1 transition-colors cursor-pointer shrink-0"
              title="الرجوع إلى Mivolis Mg+Ca+D3 المسائية"
            >
              <ArrowRightLeft className="w-3 h-3" />
              <span>العودة لـ Mivolis مغنيسيوم ليلاً 🌙</span>
            </button>
          </div>
        )}

        {/* Supplements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {groupItems.map((supp) => {
            const isTaken = state.supplementsTaken?.[supp.id] || 
              (supp.id === 'mivolis_mg_ca_d3' && state.supplements?.evening) ||
              ((supp.id === 'mivolis_a_z' || supp.id === 'doppelherz_a_z') && state.supplements?.morning) || false;

            return (
              <div 
                key={supp.id}
                onClick={() => toggleSupplement(supp.id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                  isTaken
                    ? `${bgHeaderClass} border-emerald-300 text-gray-900 shadow-2xs`
                    : 'bg-gray-50/80 border-gray-100 text-gray-800 hover:bg-white hover:border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border border-gray-200 text-gray-800 shrink-0">
                      {supp.timeLabelAr || (timeIcon === 'morning' ? 'الصباح 🌅' : timeIcon === 'afternoon' ? 'الغداء 🍲' : 'الليل 🌙')}
                    </span>
                    <span className="text-xs sm:text-sm font-bold truncate">{supp.name}</span>
                  </div>
                  <div className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 ${
                    isTaken ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-gray-300 bg-white'
                  }`}>
                    {isTaken && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                  </div>
                </div>

                <div className="text-xs text-gray-600 leading-relaxed font-medium">
                  <strong>الجرعة:</strong> {supp.dosage}
                  {supp.brand && <span className="text-gray-400 mr-1.5 font-normal">({supp.brand})</span>}
                  {supp.purpose && (
                    <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-2">
                      💡 {supp.purpose}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300" dir="rtl">
      
      {/* 1. Header & Progress Card */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3.5">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-gray-900">
                متابعة الالتزام اليومي ✅
              </h1>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {todayMealPlan.dayAr} ({todayDateStr})
              </span>
            </div>
            <p className="text-xs text-gray-500 font-medium">
              سجل وجباتك، المكملات في أوقاتها الصحيحة، الماء، النشاط وعادات النجاح
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() => onNavigate('scale')}
              className="px-3.5 py-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              title="وزن أي طعام بالغرام وحساب السعرات والمغذيات"
            >
              <Scale className="w-4 h-4 text-emerald-700" />
              <span>الميزان الذكي ⚖️</span>
            </button>

            <button
              onClick={() => onNavigate('history')}
              className="px-3.5 py-2 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-emerald-700" />
              <span>السجل الشهري 📅</span>
            </button>
          </div>
        </div>

        {/* Progress Bar & Score Display */}
        <div className="p-4 rounded-2xl bg-gradient-to-l from-emerald-500/10 via-teal-500/10 to-green-500/10 border border-emerald-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-black text-gray-900">
                نسبة الالتزام الصحي اليوم:
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`text-lg font-black ${
                score >= 80 ? 'text-emerald-700' : score >= 50 ? 'text-amber-700' : 'text-gray-700'
              }`}>
                {score}%
              </span>
              <span className="text-xs text-gray-500 font-bold">
                {score >= 80 ? '🏆 ممتاز جداً!' : score >= 50 ? '👍 تقدم جيد' : 'بداية اليوم 🌱'}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 rounded-full bg-gray-200/80 overflow-hidden p-0.5">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                score >= 80 ? 'bg-gradient-to-l from-emerald-500 to-green-500' : score >= 50 ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${score}%` }}
            />
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. CHRONOLOGICAL: MORNING SUPPLEMENTS (DOPPELHERZ A-Z / VITAMIN C / ETC.) */}
      {/* Placed at the TOP in the morning with Breakfast */}
      {/* ========================================================================= */}
      {renderSupplementsCard(
        morningSupplements,
        'المكملات الغذائية الصباحية 💊',
        'تؤخذ صباحاً مع الفطور',
        'morning',
        'border-amber-200',
        'bg-amber-50/80',
        'text-amber-700'
      )}

      {/* 3. Meals Checklist */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 space-y-3.5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-xl">🍽️</span>
            <h2 className="font-bold text-gray-900 text-base">
              وجبات اليوم الثلاث ({todayMealPlan.dayAr})
            </h2>
          </div>
          <span className="text-xs font-bold text-emerald-700">
            {Object.values(state.meals).filter(Boolean).length}/3 مكتملة
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Breakfast */}
          <div
            onClick={() => toggleMeal('breakfast')}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
              state.meals.breakfast
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950 shadow-2xs'
                : 'bg-gray-50 border-gray-100 text-gray-700 hover:bg-white hover:border-gray-200'
            }`}
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-emerald-700">الفطور 🌅</span>
              <h3 className="text-xs sm:text-sm font-bold block">{todayMealPlan.breakfast.name}</h3>
            </div>
            <div className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 ${
              state.meals.breakfast ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-gray-300 bg-white'
            }`}>
              {state.meals.breakfast && <Check className="w-4 h-4 stroke-[3px]" />}
            </div>
          </div>

          {/* Lunch */}
          <div
            onClick={() => toggleMeal('lunch')}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
              state.meals.lunch
                ? 'bg-orange-50 border-orange-300 text-orange-950 shadow-2xs'
                : 'bg-gray-50 border-gray-100 text-gray-700 hover:bg-white hover:border-gray-200'
            }`}
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-orange-700">الغداء 🍲</span>
              <h3 className="text-xs sm:text-sm font-bold block">{todayMealPlan.lunch.name}</h3>
            </div>
            <div className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 ${
              state.meals.lunch ? 'bg-orange-600 border-orange-600 text-white' : 'border-gray-300 bg-white'
            }`}>
              {state.meals.lunch && <Check className="w-4 h-4 stroke-[3px]" />}
            </div>
          </div>

          {/* Dinner */}
          <div
            onClick={() => toggleMeal('dinner')}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
              state.meals.dinner
                ? 'bg-indigo-50 border-indigo-300 text-indigo-950 shadow-2xs'
                : 'bg-gray-50 border-gray-100 text-gray-700 hover:bg-white hover:border-gray-200'
            }`}
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-indigo-700">العشاء 🌙</span>
              <h3 className="text-xs sm:text-sm font-bold block">{todayMealPlan.dinner.name}</h3>
            </div>
            <div className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 ${
              state.meals.dinner ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-gray-300 bg-white'
            }`}>
              {state.meals.dinner && <Check className="w-4 h-4 stroke-[3px]" />}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. CHRONOLOGICAL: AFTERNOON SUPPLEMENTS (OMEGA 3 / ETC.) */}
      {/* ========================================================================= */}
      {renderSupplementsCard(
        afternoonSupplements,
        'المكملات الغذائية لمنتصف اليوم 💊',
        'تؤخذ مع وجبة الغداء',
        'afternoon',
        'border-orange-200',
        'bg-orange-50/80',
        'text-orange-700'
      )}

      {/* 5. Water Intake Tracker */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
          <div className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-gray-900 text-base">
              شرب الماء (الهدف: 8 كؤوس · ~2 لتر)
            </h2>
          </div>
          <span className="text-xs font-black text-blue-700">
            {state.waterGlasses * 0.25}L / 2.0 لتر ({state.waterGlasses}/8 كؤوس)
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((cupNum) => {
            const isFilled = state.waterGlasses >= cupNum;
            return (
              <button
                key={cupNum}
                onClick={() => setWater(isFilled && state.waterGlasses === cupNum ? cupNum - 1 : cupNum)}
                className={`py-3 px-2 rounded-2xl border transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                  isFilled
                    ? 'bg-blue-500 border-blue-600 text-white shadow-xs scale-105'
                    : 'bg-gray-50 border-gray-200 text-gray-400 hover:bg-blue-50'
                }`}
              >
                <span className="text-xl">{isFilled ? '💧' : '🥛'}</span>
                <span className="text-[10px] font-bold">كأس {cupNum}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>نصيحة: اشرب كأساً مع الاستيقاظ وكأساً قبل كل وجبة بنصف ساعة.</span>
          <button 
            onClick={() => setWater(8)}
            className="text-blue-700 font-bold underline cursor-pointer"
          >
            أكملت الهدف (8 كؤوس)
          </button>
        </div>
      </section>

      {/* 6. Physical Activity Tracker */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 space-y-3.5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-600" />
            <h2 className="font-bold text-gray-900 text-base">
              النشاط البدني والرياضة اليومية
            </h2>
          </div>
          <span className="text-xs font-bold text-emerald-700">
            {state.activity ? 'تم تحديد النشاط ✅' : 'اختر نشاط اليوم'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {ACTIVITIES.map((act) => {
            const isSelected = state.activity === act.id;
            return (
              <button
                key={act.id}
                onClick={() => selectActivity(act.id)}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs font-black scale-102'
                    : 'bg-gray-50 border-gray-100 text-gray-700 hover:bg-gray-100 font-bold'
                }`}
              >
                <span className="text-2xl">{act.icon}</span>
                <span className="text-xs">{act.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 7. Positive Daily Habits */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 space-y-3.5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-600" />
            <h2 className="font-bold text-gray-900 text-base">
              إنجازات وعادات النجاح اليومية
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            { key: 'reading', label: 'قراءة صفحات من كتاب أو مقال مفيد 📖', icon: BookOpen },
            { key: 'mainGoal', label: 'إنجاز المهمة الأهم في عملي/دراستي اليوم 🎯', icon: Award },
            { key: 'solvedProblem', label: 'حل مشكلة أو تجاوز تحدٍ بنجاح 💡', icon: HelpCircle },
            { key: 'newPlace', label: 'استكشاف مكان جديد أو فكرة ملهمة 🧭', icon: Compass },
            { key: 'coldMessage', label: 'إرسال رسالة تواصل مهني أو فرصة عمل ✉️', icon: MessageSquare }
          ].map((habit) => {
            const isChecked = !!state.habits[habit.key as keyof DailyHabitChecklist['habits']];
            const Icon = habit.icon;

            return (
              <div
                key={habit.key}
                onClick={() => toggleHabit(habit.key as keyof DailyHabitChecklist['habits'])}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isChecked
                    ? 'bg-amber-50/70 border-amber-300 text-amber-950'
                    : 'bg-gray-50/70 border-gray-100 text-gray-700 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isChecked ? 'text-amber-700' : 'text-gray-400'}`} />
                  <span className="text-xs font-bold">{habit.label}</span>
                </div>

                <div className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 ${
                  isChecked ? 'bg-amber-600 border-amber-600 text-white' : 'border-gray-300 bg-white'
                }`}>
                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. CHRONOLOGICAL: EVENING / NIGHT SUPPLEMENTS (MIVOLIS MG+CA+D3) */}
      {/* Placed at the END / NIGHT after Dinner, Activity, and Habits */}
      {/* ========================================================================= */}
      {renderSupplementsCard(
        eveningSupplements,
        'المكملات الغذائية المسائية والليلية 💊',
        'تؤخذ ليلاً بعد العشاء للاسترخاء والنوم العميق',
        'evening',
        'border-indigo-200',
        'bg-indigo-50/80',
        'text-indigo-700'
      )}

      {/* Empty State: No active supplements */}
      {activeSupplements.length === 0 && (
        <section className="bg-white rounded-3xl border border-dashed border-purple-200 shadow-sm p-5 text-center space-y-2">
          <p className="text-xs text-gray-600 font-medium">
            لا توجد مكملات مفعلة حالياً في برنامجك اليومي.
          </p>
          <button
            onClick={() => onNavigate('settings')}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            <span>تفعيل Mivolis أو إضافة مكملات من الإعدادات ⚙️</span>
          </button>
        </section>
      )}

      {/* 9. Validation & Save Button */}
      <div className="pt-2">
        <button
          onClick={handleValidateDay}
          disabled={score === 0}
          className={`w-full py-4 rounded-3xl font-black text-base transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
            score >= 80
              ? 'bg-gradient-to-l from-emerald-600 via-green-600 to-emerald-700 text-white hover:opacity-95 shadow-emerald-500/20'
              : score > 0
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <Save className="w-5 h-5" />
          <span>
            {alreadySavedToday 
              ? 'تحديث وحفظ بيانات اليوم في السجل الشهري 📅'
              : score >= 80 
              ? 'صادق على يومك الممتاز واحفظه في السجل الشهري 🏆'
              : 'صادق على ما أنجزته اليوم واحفظه 💾'}
          </span>
        </button>
      </div>

      {/* Confirmation Modal */}
      {isSavedModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setIsSavedModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center text-3xl">
              ✅
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-gray-900">
                تم توثيق يومك بنجاح!
              </h3>
              <p className="text-xs text-gray-600 font-medium">
                حُفظ إنجاز اليوم ({score}٪) في السجل الشهري ليساعدك على تتبع التزامك الصحي.
              </p>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => {
                  setIsSavedModalOpen(false);
                  onNavigate('history');
                }}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all cursor-pointer"
              >
                عرض السجل الشهري
              </button>
              <button
                onClick={() => setIsSavedModalOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-all cursor-pointer"
              >
                متابعة
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

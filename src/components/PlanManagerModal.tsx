import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Check, 
  Calendar, 
  Trash2, 
  Copy, 
  Sparkles, 
  Layers, 
  Clock, 
  Flame, 
  RotateCcw,
  CheckCircle2,
  FolderPlus,
  Play
} from 'lucide-react';
import { CustomMealPlan } from '../types';
import { PRESET_TEMPLATES, createEmptyPlan, DAYS_ARABIC, DAYS_FRENCH } from '../data/initialPlans';

interface PlanManagerModalProps {
  isOpen: boolean;
  activePlanId: string;
  savedPlans: CustomMealPlan[];
  onSelectPlan: (planId: string) => void;
  onCreatePlan: (newPlan: CustomMealPlan) => void;
  onDeletePlan: (planId: string) => void;
  onCompletePlan: (planId: string) => void;
  onClose: () => void;
}

export const PlanManagerModal: React.FC<PlanManagerModalProps> = ({
  isOpen,
  activePlanId,
  savedPlans,
  onSelectPlan,
  onCreatePlan,
  onDeletePlan,
  onCompletePlan,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'plans' | 'create'>('plans');

  // Create form state
  const [planTitle, setPlanTitle] = useState('');
  const [planDescription, setPlanDescription] = useState('');
  const [durationDays, setDurationDays] = useState<number>(7);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('tpl_standard_darwich');

  if (!isOpen) return null;

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = planTitle.trim() || `خطة طعام جديدة (${durationDays} أيام)`;

    let newPlan: CustomMealPlan;

    if (selectedTemplateId === 'empty') {
      newPlan = createEmptyPlan(title, durationDays, planDescription);
    } else {
      const tpl = PRESET_TEMPLATES.find((t) => t.id === selectedTemplateId);
      if (tpl) {
        const days = tpl.generate();
        newPlan = {
          id: `plan_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          title,
          description: planDescription.trim() || tpl.description,
          durationDays: tpl.durationDays,
          createdAt: new Date().toISOString(),
          isCompleted: false,
          days
        };
      } else {
        newPlan = createEmptyPlan(title, durationDays, planDescription);
      }
    }

    onCreatePlan(newPlan);
    onSelectPlan(newPlan.id);
    setActiveTab('plans');
    setPlanTitle('');
    setPlanDescription('');
    onClose();
  };

  const handleDuplicatePlan = (plan: CustomMealPlan) => {
    const duplicated: CustomMealPlan = {
      ...plan,
      id: `plan_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      title: `نسخة من ${plan.title}`,
      createdAt: new Date().toISOString(),
      isCompleted: false,
      days: plan.days.map((d) => ({ ...d }))
    };
    onCreatePlan(duplicated);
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
                التحكم في جداول الأكل 📋
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-gray-900 mt-1">
              إدارة وبدء خطط الطعام المخصصة
            </h2>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              خلق خطط جديدة، تحديد مدتها (أيام)، تبديل الخطة، أو إنهاء خطة وبدء أخرى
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

        {/* Tab Controls */}
        <div className="flex items-center gap-2 py-3 shrink-0">
          <button
            onClick={() => setActiveTab('plans')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'plans'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>الخطط المحفوظة ({savedPlans.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('create')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'create'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>بدء خطة جديدة ➕</span>
          </button>
        </div>

        {/* Tab 1: Saved Plans List */}
        {activeTab === 'plans' && (
          <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-1">
            {savedPlans.length === 0 ? (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-gray-100">
                <span className="text-3xl block mb-2">📋</span>
                <p className="text-xs font-bold text-gray-600">
                  لا توجد خطط مخصصة حالياً.
                </p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="mt-3 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  + أنشئ خطتك الأولى الآن
                </button>
              </div>
            ) : (
              savedPlans.map((plan) => {
                const isActive = plan.id === activePlanId;
                const totalMeals = plan.days.length * 3;
                return (
                  <div
                    key={plan.id}
                    className={`p-4 rounded-2xl border transition-all space-y-3 ${
                      isActive
                        ? 'bg-emerald-50/40 border-emerald-300 ring-2 ring-emerald-500/20 shadow-xs'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-gray-900 sm:text-sm">
                            {plan.title}
                          </span>
                          {isActive && (
                            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-600 text-white flex items-center gap-1">
                              <Check className="w-3 h-3" />
                              الخطة المفعلة حالياً
                            </span>
                          )}
                          {plan.isCompleted && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                              مكتملة ومؤرشفة ✅
                            </span>
                          )}
                        </div>
                        {plan.description && (
                          <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                            {plan.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                        <span className="bg-gray-100 px-2 py-0.5 rounded-md">
                          {plan.durationDays} أيام
                        </span>
                        <span className="bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-md">
                          {totalMeals} وجبة
                        </span>
                      </div>
                    </div>

                    {/* Preview of Day 1 meals */}
                    {plan.days[0] && (
                      <div className="bg-white/80 p-2.5 rounded-xl border border-gray-100 text-[11px] text-gray-600 flex flex-wrap items-center gap-2">
                        <span className="font-bold text-gray-800">اليوم الأول:</span>
                        <span>🌅 {plan.days[0].breakfast.name}</span>
                        <span className="text-gray-300">·</span>
                        <span>🍲 {plan.days[0].lunch.name}</span>
                        <span className="text-gray-300">·</span>
                        <span>🌙 {plan.days[0].dinner.name}</span>
                      </div>
                    )}

                    {/* Plan Actions */}
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        {!isActive && (
                          <button
                            onClick={() => {
                              onSelectPlan(plan.id);
                              onClose();
                            }}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>تفعيل والبدء بالخطة</span>
                          </button>
                        )}

                        <button
                          onClick={() => handleDuplicatePlan(plan)}
                          className="px-2.5 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
                          title="نسخ الخطة"
                        >
                          <Copy className="w-3 h-3" />
                          <span>نسخ</span>
                        </button>

                        {!plan.isCompleted && (
                          <button
                            onClick={() => onCompletePlan(plan.id)}
                            className="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
                            title="تعليم الخطة كمكتملة عند الانتهاء منها"
                          >
                            <CheckCircle2 className="w-3 h-3 text-amber-700" />
                            <span>إنهاء الخطة</span>
                          </button>
                        )}
                      </div>

                      {savedPlans.length > 1 && (
                        <button
                          onClick={() => {
                            if (window.confirm(`واش باغي تحذف "${plan.title}"؟`)) {
                              onDeletePlan(plan.id);
                            }
                          }}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                          title="حذف الخطة"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Tab 2: Create New Plan */}
        {activeTab === 'create' && (
          <form onSubmit={handleCreateSubmit} className="flex-1 overflow-y-auto space-y-4 pr-1 py-1">
            
            <div className="bg-emerald-50/70 p-3 rounded-2xl border border-emerald-200 text-xs text-emerald-950">
              🎯 اختار اسم الخطة، عدد الأيام (مثلاً 3 أو 7 أيام)، ونموذج البداية باش تبدا تعمرها وتعدل الوجبات لي بغيتي.
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                اسم الخطة الجديدة <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="مثال: بلاني الصحي الأسبوعي، خطة التوفير 15 درهم، بلان السردين والبيض..."
                value={planTitle}
                onChange={(e) => setPlanTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:bg-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                الهدف أو وصف مختصر للخطة
              </label>
              <input
                type="text"
                placeholder="مثال: أكل صحي حلال واقتصادي بالغرامات للأسبوع القادم"
                value={planDescription}
                onChange={(e) => setPlanDescription(e.target.value)}
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Duration Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                مدة الخطة بالأيام
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { days: 3, label: '3 أيام' },
                  { days: 7, label: '7 أيام (أسبوع)' },
                  { days: 14, label: '14 يوم' },
                  { days: 30, label: '30 يوم (شهر)' }
                ].map((opt) => (
                  <button
                    key={opt.days}
                    type="button"
                    onClick={() => setDurationDays(opt.days)}
                    className={`py-2 px-1 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${
                      durationDays === opt.days
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Template Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                اختر نموذج الوجبات المبدئي
              </label>
              <div className="space-y-2">
                {PRESET_TEMPLATES.map((tpl) => {
                  const isSelected = selectedTemplateId === tpl.id;
                  return (
                    <div
                      key={tpl.id}
                      onClick={() => {
                        setSelectedTemplateId(tpl.id);
                        setDurationDays(tpl.durationDays);
                      }}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-500/20'
                          : 'bg-gray-50 hover:bg-white border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-gray-300 bg-white'
                          }`}>
                            {isSelected && <Check className="w-2.5 h-2.5" />}
                          </span>
                          <span className="text-xs font-black text-gray-900">
                            {tpl.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-gray-500 bg-white px-2 py-0.5 rounded-md border border-gray-100">
                          {tpl.durationDays} أيام
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 font-medium mt-1 mr-6">
                        {tpl.description}
                      </p>
                    </div>
                  );
                })}

                {/* Empty plan option */}
                <div
                  onClick={() => setSelectedTemplateId('empty')}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                    selectedTemplateId === 'empty'
                      ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-500/20'
                      : 'bg-gray-50 hover:bg-white border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        selectedTemplateId === 'empty' ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-gray-300 bg-white'
                      }`}>
                        {selectedTemplateId === 'empty' && <Check className="w-2.5 h-2.5" />}
                      </span>
                      <span className="text-xs font-black text-gray-900">
                        خطة فارغة (أنا لي غادي نحدد كل وجبة بنفسي) ✍️
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium mt-1 mr-6">
                    تبدأ بجدول فارغ وتختار وجبات الفطور والغداء والعشاء لكل يوم على ذوقك.
                  </p>
                </div>

              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>إنشاء وتفعيل الخطة الآن ✅</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('plans')}
                className="py-3 px-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition-all cursor-pointer"
              >
                رجوع
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

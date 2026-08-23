import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Users, 
  Coins, 
  Bell, 
  Moon, 
  Globe, 
  RotateCcw, 
  Info, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Heart,
  Pill,
  Plus,
  Trash2,
  Edit2,
  Clock,
  ArrowRightLeft,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { AppSettings, UserSupplement } from '../types';
import { DEFAULT_USER_SUPPLEMENTS } from '../data/supplementsData';
import { SupplementModal } from '../components/SupplementModal';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  onResetAllData: () => void;
  onNavigate?: (tab: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onResetAllData,
  onNavigate
}) => {
  const [showNotificationAlert, setShowNotificationAlert] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Supplements state
  const supplements: UserSupplement[] = settings.supplements && settings.supplements.length > 0
    ? settings.supplements
    : DEFAULT_USER_SUPPLEMENTS;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [supplementToEdit, setSupplementToEdit] = useState<UserSupplement | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Toggle active status
  const handleToggleActive = (id: string) => {
    const updated = supplements.map((s) => {
      if (s.id === id) {
        return { ...s, isActive: !s.isActive };
      }
      return s;
    });
    onUpdateSettings({ supplements: updated });
    const target = updated.find((s) => s.id === id);
    showToast(target?.isActive ? `تم تفعيل ${target.name} في التتبع اليومي ✅` : `تم تعطيل ${target?.name} مؤقتاً ⏸️`);
  };

  // Quick switch from Mivolis to A-Z or vice-versa
  const handleSwitchMivolisAZ = (to: 'a_z' | 'mivolis') => {
    const updated = supplements.map((s) => {
      if (s.id === 'mivolis_mg_ca_d3') {
        return { ...s, isActive: to === 'mivolis' };
      }
      if (s.id === 'mivolis_a_z' || s.id === 'doppelherz_a_z') {
        return { ...s, isActive: to === 'a_z' };
      }
      return s;
    });
    onUpdateSettings({ supplements: updated });
    showToast(to === 'a_z' ? 'تم التبديل بنجاح: الآن أتناول حبة A-Z صباحاً 🌅' : 'تم التبديل بنجاح: الآن أتناول حبة Mivolis (Mg+Ca+D3) ليلاً 🌙');
  };

  // Save supplement (Add or Edit)
  const handleSaveSupplement = (saved: UserSupplement) => {
    const exists = supplements.some((s) => s.id === saved.id);
    let updated: UserSupplement[];
    if (exists) {
      updated = supplements.map((s) => (s.id === saved.id ? saved : s));
      showToast(`تم حفظ تعديلات ${saved.name} بنجاح ✅`);
    } else {
      updated = [saved, ...supplements];
      showToast(`تمت إضافة ${saved.name} إلى قائمتك بنجاح 💊`);
    }
    onUpdateSettings({ supplements: updated });
  };

  // Delete supplement
  const handleDeleteSupplement = (id: string) => {
    const updated = supplements.filter((s) => s.id !== id);
    onUpdateSettings({ supplements: updated });
    setDeleteConfirmId(null);
    showToast('تم حذف المكمل من القائمة 🗑️');
  };

  // Quick preset add
  const handleAddPreset = (preset: UserSupplement) => {
    const exists = supplements.some((s) => s.id === preset.id || s.name.toLowerCase() === preset.name.toLowerCase());
    if (exists) {
      // Just activate it
      const updated = supplements.map((s) => (s.id === preset.id ? { ...s, isActive: true } : s));
      onUpdateSettings({ supplements: updated });
      showToast(`تمت إعادة تفعيل ${preset.name} في قائمتك ✅`);
    } else {
      const updated = [...supplements, { ...preset, isActive: true, id: `supp_${Date.now()}` }];
      onUpdateSettings({ supplements: updated });
      showToast(`تمت إضافة ${preset.name} بنجاح 💊`);
    }
  };

  const handleNotificationToggle = async () => {
    if (!settings.notifications) {
      if ('Notification' in window) {
        if (Notification.permission === 'granted') {
          onUpdateSettings({ notifications: true });
          new Notification('✅ تم تفعيل التذكيرات الصحية', {
            body: 'ستصلك تذكيرات عند 07:30 صباحاً وعند 21:00 مساءً للوجبات والمكملات 🌿'
          });
        } else if (Notification.permission !== 'denied') {
          const permission = await Notification.requestPermission();
          if (permission === 'granted') {
            onUpdateSettings({ notifications: true });
            new Notification('✅ تم تفعيل التذكيرات بنجاح', {
              body: 'تذكيرات الوجبات والماء والمكملات مفعلة الآن 🌿'
            });
          } else {
            setShowNotificationAlert(true);
          }
        } else {
          setShowNotificationAlert(true);
        }
      } else {
        onUpdateSettings({ notifications: true });
      }
    } else {
      onUpdateSettings({ notifications: false });
    }
  };

  const isMivolisActive = supplements.find((s) => s.id === 'mivolis_mg_ca_d3')?.isActive;
  const isAZActive = supplements.find((s) => s.id === 'mivolis_a_z' || s.id === 'doppelherz_a_z')?.isActive;

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300" dir="rtl">
      
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 border border-gray-700 animate-in fade-in slide-in-from-top-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-black text-gray-900">
            الإعدادات والمكملات والميزانية ⚙️
          </h1>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
            Paramètres & Compléments
          </span>
        </div>
        <p className="text-xs text-gray-500 font-medium mt-1">
          تخصيص المكملات الغذائية اليومية، حجم الأسرة، والميزانية المستهدفة
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 1. SUPPLEMENTS MANAGEMENT SECTION (CUSTOMIZE, ADD, REMOVE, TOGGLE) */}
      {/* ========================================================================= */}
      <section className="bg-white rounded-3xl border border-purple-100 shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-black">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-black text-gray-900 text-base">
                  إدارة وتخصيص المكملات الغذائية 💊
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                  {supplements.filter((s) => s.isActive).length} نشط حالياً
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                يمكنك زيادة أي مكمل شريتيه، حيد اللي ما بغيتيش، وتعديل الجرعات بحرية تامة
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setSupplementToEdit(null);
              setIsModalOpen(true);
            }}
            className="px-4 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة مكمل جديد ➕</span>
          </button>
        </div>

        {/* Quick Transition Banner: Switch between Mivolis & A-Z */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 border border-purple-200/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-700" />
              <span className="text-xs font-black text-purple-950">
                برنامجك الحالي: {isMivolisActive ? 'حبة Mivolis (ماغنيسيوم + كالسيوم + D3) ليلاً' : isAZActive ? 'حبة A-Z Multivitamins صباحاً' : 'مخصص'}
              </span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-200 text-purple-900">
              تبديل سريع بنقرة واحدة
            </span>
          </div>

          <p className="text-xs text-purple-900 leading-relaxed font-medium">
            {isMivolisActive 
              ? 'أنت الآن تأخذ حبة واحدة من Mivolis Mg+Ca+D3 بعد العشاء. عند انتهاء العلبة، يمكنك الانتقال فوراً إلى A-Z عبر الزر أدناه:'
              : 'أنت تأخذ حالياً الفيتامينات الشاملة A-Z. يمكنك العودة إلى مغنيسيوم Mivolis في أي وقت:'}
          </p>

          <div className="flex gap-2 flex-wrap pt-1">
            {isMivolisActive ? (
              <button
                onClick={() => handleSwitchMivolisAZ('a_z')}
                className="px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-black flex items-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>انتهت علبة المغنيسيوم؟ الانتقال فوراً لـ A-Z 🌅</span>
              </button>
            ) : (
              <button
                onClick={() => handleSwitchMivolisAZ('mivolis')}
                className="px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-black flex items-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>العودة إلى Mivolis (ماغنيسيوم وكالسيوم وD3) 🌙</span>
              </button>
            )}
          </div>
        </div>

        {/* Supplements List */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between text-xs font-bold text-gray-700">
            <span>قائمة المكملات المسجلة:</span>
            <span className="text-gray-400 font-normal">اضغط على المفتاح لتفعيل أو إيقاف المكمل</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {supplements.map((supp) => {
              return (
                <div
                  key={supp.id}
                  className={`p-4 rounded-2xl border transition-all space-y-2.5 ${
                    supp.isActive
                      ? 'bg-purple-50/50 border-purple-300 shadow-2xs'
                      : 'bg-gray-50/70 border-gray-200 opacity-75'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xs sm:text-sm font-black text-gray-900">
                          {supp.name}
                        </h3>
                        {supp.brand && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-gray-100 text-gray-700">
                            {supp.brand}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-gray-600 flex-wrap">
                        <span className="font-bold text-purple-800 bg-purple-100/80 px-2 py-0.5 rounded-md">
                          {supp.timeLabelAr}
                        </span>
                        <span className="bg-gray-100 px-2 py-0.5 rounded-md font-medium">
                          {supp.dosage}
                        </span>
                      </div>
                    </div>

                    {/* Active Toggle */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => handleToggleActive(supp.id)}
                        className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                          supp.isActive ? 'bg-purple-600' : 'bg-gray-300'
                        }`}
                        title={supp.isActive ? 'تعطيل مؤقت' : 'تفعيل'}
                      >
                        <span
                          className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                            supp.isActive ? 'left-1' : 'right-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {supp.purpose && (
                    <p className="text-xs text-gray-600 leading-relaxed font-medium bg-white/70 p-2.5 rounded-xl border border-gray-100">
                      {supp.purpose}
                    </p>
                  )}

                  {/* Actions (Edit / Delete) */}
                  <div className="flex items-center justify-between pt-1 border-t border-gray-200/60 text-xs">
                    <span className={`text-[11px] font-bold ${supp.isActive ? 'text-emerald-700' : 'text-gray-400'}`}>
                      {supp.isActive ? '🟢 يظهر في التتبع اليومي' : '⏸️ متوقف (مخفي من التتبع)'}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setSupplementToEdit(supp);
                          setIsModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-gray-600 hover:text-purple-700 hover:bg-purple-100 transition-colors cursor-pointer"
                        title="تعديل"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => setDeleteConfirmId(supp.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        title="حذف"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Add Presets Shelf */}
        <div className="pt-2 border-t border-gray-100 space-y-2">
          <span className="text-xs font-bold text-gray-700 block">
            مكملات مغربية مشهورة يمكنك إضافتها بنقرة واحدة:
          </span>
          <div className="flex gap-2 flex-wrap">
            {DEFAULT_USER_SUPPLEMENTS.map((preset) => {
              const alreadyInList = supplements.some((s) => s.name === preset.name);
              return (
                <button
                  key={preset.id}
                  onClick={() => handleAddPreset(preset)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                    alreadyInList
                      ? 'bg-purple-50 text-purple-900 border-purple-200 hover:bg-purple-100'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-purple-50 hover:border-purple-200'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5 text-purple-600" />
                  <span>{preset.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. Household Size & Budget Setting */}
      {/* ========================================================================= */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2.5 border-b border-gray-100 pb-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900 text-base">
              الأسرة والميزانية اليومية
            </h2>
            <p className="text-xs text-gray-500">تتكيف المقادير والأسعار تلقائياً حسب عدد الأفراد</p>
          </div>
        </div>

        {/* Household Size Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700 block">
            عدد أفراد الأسرة: <strong className="text-emerald-800 font-black text-sm">{settings.householdSize === 1 ? 'شخص واحد' : `${settings.householdSize} أشخاص`}</strong>
          </label>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
              <button
                key={size}
                onClick={() => onUpdateSettings({ householdSize: size })}
                className={`py-3 rounded-2xl border text-center transition-all cursor-pointer font-bold text-xs ${
                  settings.householdSize === size
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs scale-105'
                    : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Target Daily Budget per person */}
        <div className="space-y-2 pt-2">
          <label className="text-xs font-bold text-gray-700 block">
            الميزانية اليومية للشخص الواحد: <strong className="text-emerald-800 font-black text-sm">{settings.budgetPerPerson} درهم/يوم</strong>
          </label>
          <div className="flex items-center gap-2">
            {[12, 15, 20, 25].map((val) => (
              <button
                key={val}
                onClick={() => onUpdateSettings({ budgetPerPerson: val })}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  settings.budgetPerPerson === val
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {val} درهم
              </button>
            ))}
          </div>
          <p className="text-[11px] text-gray-400">
            النظام مصمم وموزون غذائياً ليعمل بكفاءة على 15 درهم/يوم/شخص (105 درهم أسبوعياً).
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. Notifications & Reminders */}
      {/* ========================================================================= */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900 text-base">
                التذكيرات والإشعارات اليومية
              </h2>
              <p className="text-xs text-gray-500">تذكير الفطور، شرب الماء، والمكملات النشطة</p>
            </div>
          </div>

          <button
            onClick={handleNotificationToggle}
            className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
              settings.notifications ? 'bg-emerald-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                settings.notifications ? 'left-1' : 'right-1'
              }`}
            />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600">
          <div className="p-3 bg-amber-50/60 rounded-2xl border border-amber-100 space-y-1">
            <strong className="text-amber-900 block font-bold">🌅 تذكير الصباح (07:30)</strong>
            <span>فطور صحي (بيصارة/بلبولة/فطور الدرويش) {isAZActive ? '+ حبة A-Z Multivitamins' : '+ شرب كأسين ماء'}</span>
          </div>

          <div className="p-3 bg-purple-50/60 rounded-2xl border border-purple-100 space-y-1">
            <strong className="text-purple-900 block font-bold">🌙 تذكير الليل (21:00)</strong>
            <span>عشاء خفيف {isMivolisActive ? '+ حبة Mivolis (ماغنيسيوم وكالسيوم وD3 لنوم عميق)' : '+ مكمل المساء والماء'}</span>
          </div>
        </div>

        {showNotificationAlert && (
          <div className="p-3 bg-red-50 text-red-800 rounded-2xl border border-red-200 text-xs flex items-center justify-between">
            <span>يرجى تفعيل صلاحية الإشعارات من إعدادات المتصفح.</span>
            <button
              onClick={() => setShowNotificationAlert(false)}
              className="text-red-900 font-bold underline"
            >
              حسناً
            </button>
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* 4. Language & Display */}
      {/* ========================================================================= */}
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2.5 border-b border-gray-100 pb-3">
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900 text-base">
              اللغة والعرض
            </h2>
            <p className="text-xs text-gray-500">اللغة المفضلة لواجهة التطبيق</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'ar', label: 'العربية الفصحى' },
            { id: 'darija', label: 'الدارجة المغربية 🇲🇦' },
            { id: 'fr', label: 'Français' }
          ].map((lang) => (
            <button
              key={lang.id}
              onClick={() => onUpdateSettings({ language: lang.id as any })}
              className={`py-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                settings.language === lang.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. App Info & Philosophy */}
      {/* ========================================================================= */}
      <section className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-3xl border border-emerald-100 p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-emerald-950 font-black text-sm">
          <Heart className="w-4 h-4 text-emerald-700" />
          <span>عن تطبيق طعام الدرويش الصحي والمكملات:</span>
        </div>
        <p className="text-xs text-emerald-900 leading-relaxed font-medium">
          هذا التطبيق يجمع بين أصالة المطبخ المغربي الصحي (البيصارة، حسوة الشعير، السردين، القطاني، البيض، زيت الزيتون) وبين التكميل الغذائي الذكي والمنضبط (كالماغنيسيوم والفيتامينات D3 و A-Z) بأقل تكلفة، لبناء جسم قوي ونوم عميق وصحة حديدية.
        </p>
      </section>

      {/* ========================================================================= */}
      {/* 6. Reset Data Option */}
      {/* ========================================================================= */}
      <div className="pt-2">
        <button
          onClick={() => setShowResetConfirm(true)}
          className="w-full py-3 rounded-2xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>إعادة ضبط كافة البيانات والميزانية</span>
        </button>
      </div>

      {/* Modal: Supplement Add / Edit */}
      <SupplementModal
        isOpen={isModalOpen}
        supplementToEdit={supplementToEdit}
        onClose={() => {
          setIsModalOpen(false);
          setSupplementToEdit(null);
        }}
        onSave={handleSaveSupplement}
      />

      {/* Modal: Delete Confirmation */}
      {deleteConfirmId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setDeleteConfirmId(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xs w-full p-5 text-center space-y-3 shadow-2xl border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center text-xl">
              🗑️
            </div>
            <h3 className="text-sm font-black text-gray-900">
              حذف هذا المكمل من القائمة؟
            </h3>
            <p className="text-xs text-gray-500">
              يمكنك إضافته مجدداً في أي وقت لاحق من قائمة الإعدادات.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => handleDeleteSupplement(deleteConfirmId)}
                className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
              >
                نعم، احذف
              </button>
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setShowResetConfirm(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center text-2xl">
              ⚠️
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-gray-900">
                إعادة ضبط التطبيق بالكامل؟
              </h3>
              <p className="text-xs text-gray-500">
                سيتم مسح سجل الأيام ولائحة المشتريات والعودة للإعدادات الافتراضية.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  onResetAllData();
                  setShowResetConfirm(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all cursor-pointer"
              >
                نعم، إعادة الضبط
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-all cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

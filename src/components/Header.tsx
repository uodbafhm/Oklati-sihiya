import React from 'react';
import { Leaf, Users, Bell, Sparkles, Calendar } from 'lucide-react';
import { AppSettings } from '../types';

interface HeaderProps {
  currentTab: string;
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  onNavigate: (tab: string) => void;
}

const TAB_TITLES: Record<string, { title: string; subtitle: string; icon: string }> = {
  home: { title: 'طعام الدرويش الصحي', subtitle: 'ميزانية وصحة للأسر المغربية 🇲🇦', icon: '🌿' },
  meals: { title: 'جدول الوجبات الأسبوعي', subtitle: 'Planning Alimentaire — 7 أيام · 21 وجبة', icon: '🍽️' },
  scale: { title: 'الميزان الذكي وحاسبة الغرامات', subtitle: 'Balance Digitale — عبار الغرامات والسعرات صباحاً وليلاً ⚖️', icon: '⚖️' },
  grocery: { title: 'لائحة التقضية الأسبوعية', subtitle: 'Liste de Courses — مقادير مُكيَّفة لعائلتك', icon: '🛒' },
  tracker: { title: 'متابعة يومك الصحي', subtitle: 'Suivi Quotidien — وجبات · ماء · مكملات · رياضة', icon: '📋' },
  history: { title: 'السجل الشهري والإنجازات', subtitle: 'Historique & Statistiques — مسار التزامك', icon: '📅' },
  settings: { title: 'الإعدادات والميزانية', subtitle: 'Paramètres — تخصيص حجم الأسرة والتذكيرات', icon: '⚙️' }
};

export const Header: React.FC<HeaderProps> = ({ currentTab, settings, onUpdateSettings, onNavigate }) => {
  const info = TAB_TITLES[currentTab] || TAB_TITLES.home;

  const householdEmojis = ['👤', '👫', '👨‍👩‍👦', '👨‍👩‍👧‍👦', '👨‍👩‍👧‍👦', '👪', '👪', '👪'];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Brand & Page Info */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('home')}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white shadow-sm hover:opacity-95 transition-all text-xl cursor-pointer"
            title="الصفحة الرئيسية"
          >
            {info.icon}
          </button>
          
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-gray-900 text-base sm:text-lg leading-tight tracking-tight">
                {info.title}
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                15 درهم/يوم
              </span>
            </div>
            <p className="text-xs text-gray-500 font-medium">
              {info.subtitle}
            </p>
          </div>
        </div>

        {/* Quick controls */}
        <div className="flex items-center gap-2">
          {/* Quick Household Size Selector */}
          <div className="flex items-center bg-gray-100/90 rounded-xl p-1 border border-gray-200 text-xs">
            <label htmlFor="quick-household" className="sr-only">حجم الأسرة</label>
            <div className="px-2 py-1 flex items-center gap-1 font-bold text-gray-700">
              <span className="text-sm">{householdEmojis[settings.householdSize - 1] || '👨‍👩‍👧‍👦'}</span>
              <select
                id="quick-household"
                value={settings.householdSize}
                onChange={(e) => onUpdateSettings({ householdSize: Number(e.target.value) })}
                className="bg-transparent font-bold text-emerald-800 text-xs focus:outline-none cursor-pointer pr-1"
                aria-label="تغيير عدد أفراد الأسرة"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={num}>
                    {num === 1 ? 'شخص واحد' : num === 2 ? 'شخصان' : `${num} أشخاص`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* History shortcut button */}
          <button
            onClick={() => onNavigate(currentTab === 'history' ? 'tracker' : 'history')}
            className={`p-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              currentTab === 'history'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-200'
            }`}
            title="السجل الشهري"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden md:inline">السجل</span>
          </button>
        </div>

      </div>
    </header>
  );
};

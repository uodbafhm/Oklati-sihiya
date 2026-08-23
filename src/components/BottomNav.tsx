import React from 'react';
import { Home, Utensils, ShoppingCart, CheckSquare, Settings, Scale } from 'lucide-react';

interface BottomNavProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  uncompletedTrackerCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onNavigate, uncompletedTrackerCount }) => {
  const navItems = [
    { id: 'home', label: 'الرئيسية', icon: Home, labelFr: 'Accueil' },
    { id: 'meals', label: 'الوجبات', icon: Utensils, labelFr: 'Repas' },
    { id: 'scale', label: 'الميزان ⚖️', icon: Scale, labelFr: 'Balance' },
    { id: 'grocery', label: 'التقضية', icon: ShoppingCart, labelFr: 'Courses' },
    { id: 'tracker', label: 'متابعتي', icon: CheckSquare, labelFr: 'Suivi', badge: uncompletedTrackerCount },
    { id: 'settings', label: 'الإعدادات', icon: Settings, labelFr: 'Réglages' }
  ];

  return (
    <nav 
      className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200/90 shadow-lg py-1.5 px-3"
      dir="rtl"
      aria-label="شريط التنقل السفلي"
    >
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all relative cursor-pointer ${
                isActive
                  ? 'text-emerald-700 font-bold scale-105'
                  : 'text-gray-500 hover:text-gray-800 font-medium'
              }`}
            >
              {isActive && (
                <span className="absolute -top-1.5 w-6 h-1 bg-emerald-500 rounded-full animate-pulse-subtle" />
              )}
              
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'stroke-[2.5px] scale-110' : 'stroke-[1.8px]'}`} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-500 text-white rounded-full text-[9px] flex items-center justify-center font-bold">
                    !
                  </span>
                )}
              </div>

              <span className={`text-[11px] mt-0.5 tracking-tight ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

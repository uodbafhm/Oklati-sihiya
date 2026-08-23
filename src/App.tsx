/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { MealDetailModal } from './components/MealDetailModal';
import { HomeView } from './views/HomeView';
import { MealsView } from './views/MealsView';
import { GroceryView } from './views/GroceryView';
import { TrackerView } from './views/TrackerView';
import { HistoryView } from './views/HistoryView';
import { SettingsView } from './views/SettingsView';
import { ScaleView } from './views/ScaleView';
import { AppSettings, MealItem, DayHistoryRecord, CustomMealPlan, UserSupplement } from './types';
import { DEFAULT_DARWICH_PLAN } from './data/initialPlans';
import { DEFAULT_USER_SUPPLEMENTS } from './data/supplementsData';

const DEFAULT_SETTINGS: AppSettings = {
  householdSize: 4,
  budgetPerPerson: 15,
  notifications: true,
  darkMode: false,
  language: 'ar',
  supplements: DEFAULT_USER_SUPPLEMENTS
};

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');

  // Load Settings
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem('app_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_SETTINGS,
          ...parsed,
          supplements: Array.isArray(parsed.supplements) && parsed.supplements.length > 0
            ? parsed.supplements
            : DEFAULT_USER_SUPPLEMENTS
        };
      }
      return DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Load Saved Custom Meal Plans
  const [savedPlans, setSavedPlans] = useState<CustomMealPlan[]>(() => {
    try {
      const saved = localStorage.getItem('custom_saved_plans');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((p) => {
            if (p.id === DEFAULT_DARWICH_PLAN.id) {
              return DEFAULT_DARWICH_PLAN;
            }
            return p;
          });
        }
      }
      return [DEFAULT_DARWICH_PLAN];
    } catch {
      return [DEFAULT_DARWICH_PLAN];
    }
  });

  // Active Plan ID
  const [activePlanId, setActivePlanId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('active_plan_id');
      return saved || DEFAULT_DARWICH_PLAN.id;
    } catch {
      return DEFAULT_DARWICH_PLAN.id;
    }
  });

  // Compute current active plan
  const activePlan = useMemo(() => {
    const found = savedPlans.find((p) => p.id === activePlanId);
    return found || savedPlans[0] || DEFAULT_DARWICH_PLAN;
  }, [savedPlans, activePlanId]);

  // Load Monthly History
  const [historyRecords, setHistoryRecords] = useState<DayHistoryRecord[]>(() => {
    try {
      const saved = localStorage.getItem('monthly_history_records');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal State for Meal Recipe Details
  const [activeModalMeal, setActiveModalMeal] = useState<{
    meal: MealItem | null;
    type: 'breakfast' | 'lunch' | 'dinner' | '';
    dayName: string;
  }>({
    meal: null,
    type: '',
    dayName: ''
  });

  // Save Settings
  useEffect(() => {
    try {
      localStorage.setItem('app_settings', JSON.stringify(settings));
    } catch (e) {
      console.error(e);
    }
  }, [settings]);

  // Save Plans
  useEffect(() => {
    try {
      localStorage.setItem('custom_saved_plans', JSON.stringify(savedPlans));
    } catch (e) {
      console.error(e);
    }
  }, [savedPlans]);

  // Save Active Plan ID
  useEffect(() => {
    try {
      localStorage.setItem('active_plan_id', activePlanId);
    } catch (e) {
      console.error(e);
    }
  }, [activePlanId]);

  // Save History
  useEffect(() => {
    try {
      localStorage.setItem('monthly_history_records', JSON.stringify(historyRecords));
    } catch (e) {
      console.error(e);
    }
  }, [historyRecords]);

  const handleUpdateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  // Plan Management Handlers
  const handleSelectPlan = (planId: string) => {
    setActivePlanId(planId);
  };

  const handleCreatePlan = (newPlan: CustomMealPlan) => {
    setSavedPlans((prev) => [newPlan, ...prev]);
    setActivePlanId(newPlan.id);
  };

  const handleDeletePlan = (planId: string) => {
    setSavedPlans((prev) => {
      const filtered = prev.filter((p) => p.id !== planId);
      if (filtered.length === 0) {
        return [DEFAULT_DARWICH_PLAN];
      }
      return filtered;
    });

    if (activePlanId === planId) {
      const remaining = savedPlans.filter((p) => p.id !== planId);
      if (remaining.length > 0) {
        setActivePlanId(remaining[0].id);
      } else {
        setActivePlanId(DEFAULT_DARWICH_PLAN.id);
      }
    }
  };

  const handleCompletePlan = (planId: string) => {
    setSavedPlans((prev) =>
      prev.map((p) => {
        if (p.id === planId) {
          return {
            ...p,
            isCompleted: true,
            completedAt: new Date().toISOString()
          };
        }
        return p;
      })
    );
  };

  const handleUpdatePlanMeals = (updatedPlan: CustomMealPlan) => {
    setSavedPlans((prev) =>
      prev.map((p) => (p.id === updatedPlan.id ? updatedPlan : p))
    );
  };

  const handleSaveHistoryRecord = (record: DayHistoryRecord) => {
    setHistoryRecords((prev) => {
      const existingIdx = prev.findIndex((r) => r.date === record.date);
      if (existingIdx !== -1) {
        const next = [...prev];
        next[existingIdx] = record;
        return next;
      }
      return [record, ...prev];
    });
  };

  const handleClearHistory = () => {
    setHistoryRecords([]);
    localStorage.removeItem('monthly_history_records');
  };

  const handleResetAllData = () => {
    localStorage.clear();
    setSettings(DEFAULT_SETTINGS);
    setSavedPlans([DEFAULT_DARWICH_PLAN]);
    setActivePlanId(DEFAULT_DARWICH_PLAN.id);
    setHistoryRecords([]);
    window.location.reload();
  };

  const handleOpenMealDetail = (
    meal: MealItem,
    type: 'breakfast' | 'lunch' | 'dinner',
    dayName: string
  ) => {
    setActiveModalMeal({ meal, type, dayName });
  };

  const handleCloseMealDetail = () => {
    setActiveModalMeal({ meal: null, type: '', dayName: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans selection:bg-emerald-500 selection:text-white" dir="rtl">
      
      {/* Top Sticky Header */}
      <Header
        currentTab={currentTab}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onNavigate={(tab) => setCurrentTab(tab)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5">
        {currentTab === 'home' && (
          <HomeView
            settings={settings}
            activePlan={activePlan}
            onUpdateSettings={handleUpdateSettings}
            onNavigate={(tab) => setCurrentTab(tab)}
            onOpenMealDetail={handleOpenMealDetail}
          />
        )}

        {currentTab === 'meals' && (
          <MealsView
            householdSize={settings.householdSize}
            activePlan={activePlan}
            savedPlans={savedPlans}
            onSelectPlan={handleSelectPlan}
            onCreatePlan={handleCreatePlan}
            onDeletePlan={handleDeletePlan}
            onCompletePlan={handleCompletePlan}
            onUpdatePlanMeals={handleUpdatePlanMeals}
            onOpenMealDetail={handleOpenMealDetail}
          />
        )}

        {currentTab === 'scale' && (
          <ScaleView
            onNavigate={(tab) => setCurrentTab(tab)}
          />
        )}

        {currentTab === 'grocery' && (
          <GroceryView
            householdSize={settings.householdSize}
            onUpdateHouseholdSize={(size) => handleUpdateSettings({ householdSize: size })}
          />
        )}

        {currentTab === 'tracker' && (
          <TrackerView
            supplements={settings.supplements || DEFAULT_USER_SUPPLEMENTS}
            onNavigate={(tab) => setCurrentTab(tab)}
            onSaveHistoryRecord={handleSaveHistoryRecord}
            onUpdateSupplements={(newSupps) => handleUpdateSettings({ supplements: newSupps })}
          />
        )}

        {currentTab === 'history' && (
          <HistoryView
            historyRecords={historyRecords}
            onClearHistory={handleClearHistory}
            onNavigate={(tab) => setCurrentTab(tab)}
          />
        )}

        {currentTab === 'settings' && (
          <SettingsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onResetAllData={handleResetAllData}
            onNavigate={(tab) => setCurrentTab(tab)}
          />
        )}
      </main>

      {/* Meal Recipe Modal */}
      <MealDetailModal
        meal={activeModalMeal.meal}
        mealType={activeModalMeal.type}
        dayName={activeModalMeal.dayName}
        householdSize={settings.householdSize}
        onClose={handleCloseMealDetail}
      />

      {/* Bottom Floating Navigation */}
      <BottomNav
        currentTab={currentTab}
        onNavigate={(tab) => setCurrentTab(tab)}
      />

    </div>
  );
}

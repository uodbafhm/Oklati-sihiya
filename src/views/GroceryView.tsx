import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingCart, 
  Check, 
  Plus, 
  Minus,
  Trash2, 
  Share2, 
  RotateCcw, 
  Coins, 
  Users, 
  AlertCircle, 
  Sparkles,
  ShoppingBag,
  Search,
  CheckCircle2,
  TrendingDown,
  TrendingUp,
  Percent,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Info,
  PackageCheck,
  Scale
} from 'lucide-react';
import { GroceryCategory, GroceryItem } from '../types';
import { GROCERY_CATEGORIES, DAILY_BUDGET_PER_PERSON, WEEKLY_BUDGET_PER_PERSON } from '../data/groceryData';

interface GroceryViewProps {
  householdSize: number;
  onUpdateHouseholdSize: (size: number) => void;
}

export const GroceryView: React.FC<GroceryViewProps> = ({
  householdSize,
  onUpdateHouseholdSize
}) => {
  // Checked items in cart state
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('grocery_checked_items');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Custom user items
  const [customItems, setCustomItems] = useState<GroceryItem[]>(() => {
    try {
      const saved = localStorage.getItem('grocery_custom_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Quantity overrides (per item custom adjusted quantity)
  const [qtyOverrides, setQtyOverrides] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('grocery_qty_overrides');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewFilter, setViewFilter] = useState<'all' | 'remaining' | 'completed'>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showBudgetBreakdown, setShowBudgetBreakdown] = useState(true);
  const [copiedNotification, setCopiedNotification] = useState(false);

  // Form for new item
  const [newItemName, setNewItemName] = useState('');
  const [newItemQty, setNewItemQty] = useState('1');
  const [newItemUnit, setNewItemUnit] = useState('حبة');
  const [newItemPrice, setNewItemPrice] = useState('5');

  // Persistence effects
  useEffect(() => {
    try {
      localStorage.setItem('grocery_checked_items', JSON.stringify(checkedItems));
    } catch (e) {
      console.error(e);
    }
  }, [checkedItems]);

  useEffect(() => {
    try {
      localStorage.setItem('grocery_custom_items', JSON.stringify(customItems));
    } catch (e) {
      console.error(e);
    }
  }, [customItems]);

  useEffect(() => {
    try {
      localStorage.setItem('grocery_qty_overrides', JSON.stringify(qtyOverrides));
    } catch (e) {
      console.error(e);
    }
  }, [qtyOverrides]);

  // Quantity helper
  const getItemQuantity = (item: GroceryItem) => {
    if (qtyOverrides[item.id] !== undefined) {
      return qtyOverrides[item.id];
    }
    // Default scaled quantity by household size
    const scaled = item.baseQty * householdSize;
    if (item.unit === 'غرام' || item.unit === 'مل') {
      return Math.round(scaled);
    }
    return Math.round(scaled * 10) / 10;
  };

  const handleAdjustQuantity = (item: GroceryItem, delta: number) => {
    const current = getItemQuantity(item);
    let step = 1;
    if (item.unit === 'غرام') step = 50;
    else if (item.unit === 'مل') step = 50;
    else if (item.unit === 'لتر' || item.unit === 'كغ' || item.unit === 'ربطة' || item.unit === 'ربطات') step = 0.5;
    else step = 1;

    const nextVal = Math.max(step, Math.round((current + delta * step) * 100) / 100);
    setQtyOverrides(prev => ({
      ...prev,
      [item.id]: nextVal
    }));
  };

  const handleResetItemQuantity = (item: GroceryItem) => {
    setQtyOverrides(prev => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
  };

  const handleResetAllQuantities = () => {
    setQtyOverrides({});
  };

  const toggleItem = (itemId: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const handleClearChecked = () => {
    setCheckedItems({});
  };

  const handleSelectAll = () => {
    const all: Record<string, boolean> = {};
    GROCERY_CATEGORIES.forEach(cat => {
      cat.items.forEach(item => {
        all[item.id] = true;
      });
    });
    customItems.forEach(item => {
      all[item.id] = true;
    });
    setCheckedItems(all);
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const baseQty = parseFloat(newItemQty) || 1;
    const pricePerUnit = parseFloat(newItemPrice) || 0;

    const newItem: GroceryItem = {
      id: `custom_${Date.now()}`,
      name: newItemName.trim(),
      nameAr: newItemName.trim(),
      baseQty: baseQty,
      unit: newItemUnit,
      unitAr: newItemUnit,
      pricePerUnit: pricePerUnit,
      isCustom: true
    };

    setCustomItems(prev => [...prev, newItem]);
    setNewItemName('');
    setNewItemQty('1');
    setNewItemPrice('5');
    setShowAddForm(false);
  };

  const handleDeleteCustomItem = (id: string) => {
    setCustomItems(prev => prev.filter(item => item.id !== id));
    setCheckedItems(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setQtyOverrides(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  // Calculations
  const {
    totalEstimatedCost,
    checkedEstimatedCost,
    remainingEstimatedCost,
    totalItemsCount,
    checkedItemsCount,
    categoryBreakdown
  } = useMemo(() => {
    let totalCost = 0;
    let checkedCost = 0;
    let totalCount = 0;
    let checkedCount = 0;

    const breakdown: {
      id: string;
      titleAr: string;
      icon: string;
      cost: number;
      itemCount: number;
      checkedCount: number;
    }[] = [];

    // Standard Categories
    GROCERY_CATEGORIES.forEach(cat => {
      let catCost = 0;
      let catChecked = 0;

      cat.items.forEach(item => {
        totalCount++;
        const qty = getItemQuantity(item);
        const itemCost = item.pricePerUnit * qty;
        catCost += itemCost;
        totalCost += itemCost;

        if (checkedItems[item.id]) {
          checkedCount++;
          catChecked++;
          checkedCost += itemCost;
        }
      });

      breakdown.push({
        id: cat.id,
        titleAr: cat.titleAr,
        icon: cat.icon,
        cost: catCost,
        itemCount: cat.items.length,
        checkedCount: catChecked
      });
    });

    // Custom Category if any
    if (customItems.length > 0) {
      let customCost = 0;
      let customChecked = 0;

      customItems.forEach(item => {
        totalCount++;
        const qty = getItemQuantity(item);
        const itemCost = (item.pricePerUnit || 0) * qty;
        customCost += itemCost;
        totalCost += itemCost;

        if (checkedItems[item.id]) {
          checkedCount++;
          customChecked++;
          checkedCost += itemCost;
        }
      });

      breakdown.push({
        id: 'custom',
        titleAr: 'مواد مخصصة',
        icon: '📝',
        cost: customCost,
        itemCount: customItems.length,
        checkedCount: customChecked
      });
    }

    return {
      totalEstimatedCost: Math.round(totalCost * 10) / 10,
      checkedEstimatedCost: Math.round(checkedCost * 10) / 10,
      remainingEstimatedCost: Math.round((totalCost - checkedCost) * 10) / 10,
      totalItemsCount: totalCount,
      checkedItemsCount: checkedCount,
      categoryBreakdown: breakdown
    };
  }, [householdSize, checkedItems, customItems, qtyOverrides]);

  // Budget calculations
  const dailyBudgetForHousehold = householdSize * DAILY_BUDGET_PER_PERSON; // e.g. 4 * 15 = 60 DH
  const weeklyBudgetForHousehold = householdSize * WEEKLY_BUDGET_PER_PERSON; // e.g. 4 * 105 = 420 DH
  const dailyCostPerPersonCalculated = totalEstimatedCost > 0 
    ? (totalEstimatedCost / (7 * householdSize)) 
    : 0;
  
  const budgetDifference = weeklyBudgetForHousehold - totalEstimatedCost;
  const isUnderBudget = budgetDifference >= 0;
  const budgetUsagePercent = weeklyBudgetForHousehold > 0 
    ? Math.round((totalEstimatedCost / weeklyBudgetForHousehold) * 100) 
    : 0;
  const progressPercent = totalItemsCount > 0 
    ? Math.round((checkedItemsCount / totalItemsCount) * 100) 
    : 0;

  // WhatsApp Share Message
  const handleCopyWhatsApp = () => {
    let message = `🛒 *لائحة تقضية الأسبوع — طعام الدرويش الصحي*\n`;
    message += `👨‍👩‍👧‍👦 حجم الأسرة: ${householdSize === 1 ? 'شخص واحد' : `${householdSize} أشخاص`}\n`;
    message += `💰 التكلفة التقديرية الكلية: ${totalEstimatedCost.toFixed(1)} درهم\n`;
    message += `📊 مقارنة بالميزانية (15 درهم/يوم): ${isUnderBudget ? `وفرت ~${budgetDifference.toFixed(1)} درهم ✅` : `فوق الميزانية بـ ~${Math.abs(budgetDifference).toFixed(1)} درهم ⚠️`} (${dailyCostPerPersonCalculated.toFixed(1)} درهم/يوم/فرد)\n\n`;

    GROCERY_CATEGORIES.forEach(cat => {
      message += `*${cat.icon} ${cat.titleAr}:*\n`;
      cat.items.forEach(item => {
        const isDone = checkedItems[item.id] ? '✅' : '⬜';
        const qty = getItemQuantity(item);
        message += `${isDone} ${item.nameAr}: ${qty} ${item.unitAr}\n`;
      });
      message += `\n`;
    });

    if (customItems.length > 0) {
      message += `*📝 مواد إضافية:*\n`;
      customItems.forEach(item => {
        const isDone = checkedItems[item.id] ? '✅' : '⬜';
        const qty = getItemQuantity(item);
        message += `${isDone} ${item.nameAr}: ${qty} ${item.unitAr}\n`;
      });
    }

    if (navigator.clipboard) {
      navigator.clipboard.writeText(message);
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2500);
    }
  };

  // Filter items helper
  const filterItemMatch = (item: GroceryItem) => {
    const isChecked = !!checkedItems[item.id];
    if (viewFilter === 'remaining' && isChecked) return false;
    if (viewFilter === 'completed' && !isChecked) return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return item.nameAr.toLowerCase().includes(q) || item.name.toLowerCase().includes(q);
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300">
      
      {/* 1. Header & Household Quick Switcher */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl p-2 bg-emerald-50 text-emerald-800 rounded-2xl border border-emerald-100 shadow-2xs">
                🛒
              </span>
              <div>
                <h1 className="text-lg sm:text-xl font-black text-gray-900 leading-tight">
                  لائحة التقضية وحاسبة التكلفة
                </h1>
                <p className="text-xs text-gray-500 font-medium">
                  Liste de Courses — حساب دقيق ومقارنة مع سقف 15 درهم/يوم
                </p>
              </div>
            </div>
          </div>

          {/* Quick Family Selector */}
          <div className="flex items-center gap-1.5 bg-gray-50/90 p-1.5 rounded-2xl border border-gray-200/70 overflow-x-auto self-start sm:self-auto">
            <span className="text-[11px] font-bold text-gray-500 px-2 shrink-0">أفراد الأسرة:</span>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(size => (
              <button
                key={size}
                onClick={() => onUpdateHouseholdSize(size)}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                  householdSize === size
                    ? 'bg-emerald-600 text-white shadow-xs scale-105'
                    : 'text-gray-600 hover:bg-gray-200/80'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* 2. THE COMPREHENSIVE BUDGET COMPARISON DASHBOARD */}
        <div className="bg-gradient-to-br from-gray-50 via-emerald-50/30 to-teal-50/40 rounded-3xl border border-emerald-100 p-4 sm:p-5 space-y-4">
          
          {/* Main Comparison Stat Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            
            {/* Card 1: Estimated Total Grocery Cost */}
            <div className="bg-white/95 rounded-2xl p-3.5 border border-emerald-100/80 shadow-2xs space-y-1">
              <div className="flex items-center justify-between text-xs text-gray-500 font-bold">
                <span>إجمالي التقضية المقدر</span>
                <Coins className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-gray-900">
                  {totalEstimatedCost.toFixed(1)}
                </span>
                <span className="text-xs font-bold text-gray-500">درهم / أسبوع</span>
              </div>
              <div className="text-[11px] font-bold text-emerald-800 pt-0.5">
                ≈ {dailyCostPerPersonCalculated.toFixed(1)} درهم/شخص/يوم
              </div>
            </div>

            {/* Card 2: 15 DH/day Standard Budget Benchmark */}
            <div className="bg-white/95 rounded-2xl p-3.5 border border-gray-100 shadow-2xs space-y-1">
              <div className="flex items-center justify-between text-xs text-gray-500 font-bold">
                <span>الميزانية المستهدفة (15 درهم/يوم)</span>
                <Scale className="w-4 h-4 text-teal-600" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-teal-950">
                  {weeklyBudgetForHousehold}
                </span>
                <span className="text-xs font-bold text-gray-500">درهم للأسرة</span>
              </div>
              <div className="text-[11px] font-bold text-gray-600 pt-0.5">
                {dailyBudgetForHousehold} درهم يومياً ({householdSize} أفراد × 15 درهم)
              </div>
            </div>

            {/* Card 3: Difference & Savings Badge */}
            <div className={`rounded-2xl p-3.5 border shadow-2xs space-y-1 ${
              isUnderBudget 
                ? 'bg-emerald-600 text-white border-emerald-700' 
                : 'bg-amber-500 text-white border-amber-600'
            }`}>
              <div className="flex items-center justify-between text-xs font-bold text-white/90">
                <span>{isUnderBudget ? 'وفر أسبوعي ممتاز 🟢' : 'تنبيه الميزانية ⚠️'}</span>
                {isUnderBudget ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-white">
                  {isUnderBudget ? `+${budgetDifference.toFixed(1)}` : `-${Math.abs(budgetDifference).toFixed(1)}`}
                </span>
                <span className="text-xs font-bold text-white/90">درهم</span>
              </div>
              <div className="text-[11px] font-bold text-white/90 pt-0.5">
                {isUnderBudget 
                  ? `أقل من سقف الـ 15 درهم بنسبة ${100 - budgetUsagePercent}%` 
                  : `أعلى من سقف الـ 15 درهم بـ ${(totalEstimatedCost - weeklyBudgetForHousehold).toFixed(1)} درهم`}
              </div>
            </div>
          </div>

          {/* Visual Budget Meter */}
          <div className="space-y-1.5 bg-white/90 p-3 rounded-2xl border border-gray-100">
            <div className="flex items-center justify-between text-xs font-bold text-gray-700">
              <span className="flex items-center gap-1.5">
                <Percent className="w-3.5 h-3.5 text-emerald-600" />
                استهلاك سقف الميزانية الأسبوعية:
              </span>
              <span className={`font-black ${budgetUsagePercent > 100 ? 'text-amber-700' : 'text-emerald-700'}`}>
                {budgetUsagePercent}% ({totalEstimatedCost} / {weeklyBudgetForHousehold} درهم)
              </span>
            </div>

            <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden relative">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  budgetUsagePercent <= 100 
                    ? 'bg-gradient-to-l from-emerald-500 to-teal-500' 
                    : 'bg-gradient-to-l from-amber-500 to-red-500'
                }`}
                style={{ width: `${Math.min(budgetUsagePercent, 100)}%` }}
              />
            </div>
          </div>

          {/* Collapsible Category Cost Breakdown */}
          <div className="space-y-2">
            <button
              onClick={() => setShowBudgetBreakdown(!showBudgetBreakdown)}
              className="w-full flex items-center justify-between text-xs font-bold text-gray-700 hover:text-emerald-800 transition-colors py-1 cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600" />
                تفصيل المصاريف التقديرية حسب أصناف التقضية:
              </span>
              <span className="flex items-center gap-1 text-emerald-700 font-extrabold">
                {showBudgetBreakdown ? 'إخفاء التفاصيل' : 'عرض التفاصيل'}
                {showBudgetBreakdown ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </span>
            </button>

            {showBudgetBreakdown && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 animate-in fade-in duration-200">
                {categoryBreakdown.map(cat => {
                  const percentOfTotal = totalEstimatedCost > 0 
                    ? Math.round((cat.cost / totalEstimatedCost) * 100) 
                    : 0;
                  return (
                    <div 
                      key={cat.id}
                      className="bg-white/90 p-2.5 rounded-xl border border-gray-100 shadow-2xs space-y-1"
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold text-gray-700">
                        <span className="flex items-center gap-1">
                          <span>{cat.icon}</span>
                          <span className="truncate">{cat.titleAr}</span>
                        </span>
                        <span className="text-gray-400 font-semibold">{percentOfTotal}%</span>
                      </div>
                      <div className="text-xs font-black text-gray-900">
                        {cat.cost.toFixed(1)} درهم
                      </div>
                      <div className="text-[10px] text-gray-500 font-medium">
                        {cat.checkedCount} / {cat.itemCount} مواد محددة
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* In-Cart Live Summary & Toolbar */}
          <div className="pt-2 border-t border-emerald-100/70 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs font-bold flex-wrap">
              <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-gray-200 shadow-2xs">
                <PackageCheck className="w-4 h-4 text-emerald-600" />
                <span className="text-gray-700">في السلة:</span>
                <span className="text-emerald-800 font-black">{checkedItemsCount} من {totalItemsCount}</span>
                <span className="text-gray-400">({progressPercent}%)</span>
              </div>

              <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-xl border border-gray-200 shadow-2xs">
                <span className="text-gray-500">قيمة المشترى:</span>
                <span className="text-emerald-800 font-black">{checkedEstimatedCost.toFixed(1)} درهم</span>
              </div>

              {remainingEstimatedCost > 0 && (
                <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-xl border border-gray-200 shadow-2xs">
                  <span className="text-gray-500">المتبقي:</span>
                  <span className="text-amber-800 font-black">{remainingEstimatedCost.toFixed(1)} درهم</span>
                </div>
              )}
            </div>

            {/* Actions: WhatsApp Share + Add Custom */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={handleCopyWhatsApp}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedNotification ? 'تم النسخ بنجاح ✅' : 'مشاركة للواتساب 📱'}</span>
              </button>

              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="px-3.5 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border border-emerald-200"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>إضافة مادة</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Search & Filter Bar */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="ابحث عن مادة في التقضية (عدس، سردين، بيض، خيزو...)"
                className="w-full pr-10 pl-4 py-2 text-xs bg-gray-50 rounded-xl border border-gray-200 focus:outline-emerald-500 font-medium text-gray-800"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* View Filter (All / Remaining / Completed) */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl border border-gray-200 text-xs font-bold shrink-0">
              <button
                onClick={() => setViewFilter('all')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  viewFilter === 'all' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                كل المواد ({totalItemsCount})
              </button>
              <button
                onClick={() => setViewFilter('remaining')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  viewFilter === 'remaining' ? 'bg-white text-amber-900 shadow-2xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                المتبقية ({totalItemsCount - checkedItemsCount})
              </button>
              <button
                onClick={() => setViewFilter('completed')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  viewFilter === 'completed' ? 'bg-white text-emerald-900 shadow-2xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                المشتراة ({checkedItemsCount})
              </button>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 text-xs font-bold">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer shrink-0 border ${
                selectedCategory === 'all'
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              📦 كل الأصناف
            </button>
            {GROCERY_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer shrink-0 border flex items-center gap-1 ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.titleAr}</span>
              </button>
            ))}
            {customItems.length > 0 && (
              <button
                onClick={() => setSelectedCategory('custom')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer shrink-0 border flex items-center gap-1 ${
                  selectedCategory === 'custom'
                    ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>📝</span>
                <span>مواد مخصصة ({customItems.length})</span>
              </button>
            )}
          </div>

          {/* Quick Select / Deselect Bar */}
          <div className="flex items-center justify-between text-xs pt-1 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <button
                onClick={handleSelectAll}
                className="text-emerald-700 hover:text-emerald-900 font-bold underline cursor-pointer"
              >
                تحديد كل المواد في السلة
              </button>
              <span className="text-gray-300">|</span>
              <button
                onClick={handleClearChecked}
                className="text-gray-500 hover:text-red-600 font-bold cursor-pointer"
              >
                إفراغ السلة
              </button>
            </div>

            {Object.keys(qtyOverrides).length > 0 && (
              <button
                onClick={handleResetAllQuantities}
                className="text-amber-700 hover:text-amber-900 font-bold flex items-center gap-1 cursor-pointer"
                title="استعادة المقادير الافتراضية الموصى بها للوصفات"
              >
                <RotateCcw className="w-3 h-3" />
                <span>استعادة المقادير الافتراضية</span>
              </button>
            )}
          </div>
        </div>

        {/* 4. Add Custom Item Collapsible Form */}
        {showAddForm && (
          <form 
            onSubmit={handleAddCustomItem} 
            className="bg-gray-50 p-4 rounded-2xl border border-emerald-200 space-y-3 animate-in fade-in duration-200"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-emerald-600" />
                إضافة مادة تقضية مخصصة للائحة:
              </h3>
              <button 
                type="button" 
                onClick={() => setShowAddForm(false)}
                className="text-xs text-gray-400 hover:text-gray-600 font-bold"
              >
                إلغاء ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input
                type="text"
                value={newItemName}
                onChange={e => setNewItemName(e.target.value)}
                placeholder="اسم المادة (مثال: تمر، نافع، زيتون، كركاع...)"
                className="sm:col-span-2 px-3 py-2 text-xs bg-white rounded-xl border border-gray-200 focus:outline-emerald-500 font-medium"
                required
              />
              <div className="flex gap-1">
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={newItemQty}
                  onChange={e => setNewItemQty(e.target.value)}
                  placeholder="الكمية"
                  className="w-1/2 px-3 py-2 text-xs bg-white rounded-xl border border-gray-200 focus:outline-emerald-500 font-medium"
                />
                <select
                  value={newItemUnit}
                  onChange={e => setNewItemUnit(e.target.value)}
                  className="w-1/2 px-2 py-2 text-xs bg-white rounded-xl border border-gray-200 focus:outline-emerald-500 font-medium cursor-pointer"
                >
                  <option value="حبة">حبة</option>
                  <option value="غرام">غرام</option>
                  <option value="كغ">كغ</option>
                  <option value="لتر">لتر</option>
                  <option value="ربطة">ربطة</option>
                  <option value="حصة">حصة</option>
                </select>
              </div>
              <input
                type="number"
                step="0.5"
                min="0"
                value={newItemPrice}
                onChange={e => setNewItemPrice(e.target.value)}
                placeholder="الثمن التقديري (درهم)"
                className="px-3 py-2 text-xs bg-white rounded-xl border border-gray-200 focus:outline-emerald-500 font-medium"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all cursor-pointer shadow-xs"
            >
              حفظ المادة في لائحة التقضية 🛒
            </button>
          </form>
        )}
      </div>

      {/* 5. Grocery Categories & Item Cards */}
      <div className="space-y-4">
        {GROCERY_CATEGORIES
          .filter(cat => selectedCategory === 'all' || selectedCategory === cat.id)
          .map(category => {
            const matchingItems = category.items.filter(filterItemMatch);
            if (matchingItems.length === 0) return null;

            return (
              <div 
                key={category.id}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-5 space-y-3.5"
              >
                {/* Category Header */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl p-1.5 rounded-xl bg-gray-50 border border-gray-100 shadow-2xs">
                      {category.icon}
                    </span>
                    <div>
                      <h2 className="font-bold text-gray-900 text-base">
                        {category.titleAr}
                      </h2>
                      <span className="text-[11px] text-gray-400">
                        {category.title}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-gray-50 text-gray-700 border border-gray-100">
                    {category.items.filter(i => checkedItems[i.id]).length} / {category.items.length} مواد
                  </span>
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {matchingItems.map(item => {
                    const isChecked = !!checkedItems[item.id];
                    const currentQty = getItemQuantity(item);
                    const isOverridden = qtyOverrides[item.id] !== undefined;
                    const estimatedItemPrice = Math.round(item.pricePerUnit * currentQty * 10) / 10;

                    // Formatted display
                    let displayQty = `${currentQty} ${item.unitAr}`;
                    if (item.unit === 'غرام' && currentQty >= 1000) {
                      displayQty = `${(currentQty / 1000).toFixed(1)} كغ (${currentQty}غ)`;
                    }

                    return (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                          isChecked
                            ? 'bg-emerald-50/40 border-emerald-200/80 text-gray-400 opacity-75'
                            : 'bg-gray-50/70 border-gray-100 hover:bg-white hover:border-gray-200 hover:shadow-2xs text-gray-800'
                        }`}
                      >
                        {/* Checkbox & Details */}
                        <div 
                          onClick={() => toggleItem(item.id)}
                          className="flex items-center gap-3 cursor-pointer flex-1 min-w-0 pr-1"
                        >
                          <div className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all shrink-0 ${
                            isChecked 
                              ? 'bg-emerald-600 border-emerald-600 text-white' 
                              : 'border-gray-300 bg-white'
                          }`}>
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                          </div>

                          <div className="min-w-0">
                            <span className={`text-xs sm:text-sm font-bold block truncate ${isChecked ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                              {item.nameAr}
                            </span>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-[11px] text-gray-500 font-semibold">
                                {displayQty}
                              </span>
                              {isOverridden && (
                                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">
                                  معدلة
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Quantity Stepper & Price Calculation */}
                        <div className="flex items-center gap-2 shrink-0">
                          {/* Stepper (+ / -) */}
                          <div className="flex items-center bg-white rounded-xl border border-gray-200 p-0.5 shadow-2xs">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAdjustQuantity(item, -1);
                              }}
                              className="w-5 h-5 flex items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 text-xs font-black cursor-pointer"
                              title="إنقاص الكمية"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAdjustQuantity(item, 1);
                              }}
                              className="w-5 h-5 flex items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 text-xs font-black cursor-pointer"
                              title="زيادة الكمية"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Item Estimated Price */}
                          <div className="text-left text-xs font-bold text-gray-900 min-w-[55px]">
                            ~{estimatedItemPrice.toFixed(1)} د
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

        {/* Custom User Category */}
        {customItems.length > 0 && (selectedCategory === 'all' || selectedCategory === 'custom') && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl p-1.5 rounded-xl bg-purple-50 border border-purple-100">
                  📝
                </span>
                <div>
                  <h2 className="font-bold text-gray-900 text-base">
                    مواد مخصصة من إضافتك
                  </h2>
                  <span className="text-[11px] text-gray-400">
                    Articles personnalisés
                  </span>
                </div>
              </div>

              <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-purple-50 text-purple-800 border border-purple-100">
                {customItems.filter(i => checkedItems[i.id]).length} / {customItems.length} مواد
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {customItems.filter(filterItemMatch).map(item => {
                const isChecked = !!checkedItems[item.id];
                const currentQty = getItemQuantity(item);
                const estimatedPrice = Math.round((item.pricePerUnit || 0) * currentQty * 10) / 10;

                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                      isChecked
                        ? 'bg-purple-50/40 border-purple-200 text-gray-400 opacity-75'
                        : 'bg-gray-50/70 border-gray-100 text-gray-800'
                    }`}
                  >
                    <div 
                      onClick={() => toggleItem(item.id)}
                      className="flex items-center gap-3 cursor-pointer flex-1 min-w-0 pr-1"
                    >
                      <div className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all shrink-0 ${
                        isChecked 
                          ? 'bg-purple-600 border-purple-600 text-white' 
                          : 'border-gray-300 bg-white'
                      }`}>
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                      </div>

                      <div className="min-w-0">
                        <span className={`text-xs sm:text-sm font-bold block truncate ${isChecked ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                          {item.nameAr}
                        </span>
                        <span className="text-[11px] text-gray-500 font-medium">
                          {currentQty} {item.unitAr}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold text-purple-950">
                        ~{estimatedPrice.toFixed(1)} د
                      </span>

                      <button
                        onClick={() => handleDeleteCustomItem(item.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 transition-colors cursor-pointer"
                        title="حذف المادة"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 6. Moroccan Souk Advice */}
      <section className="bg-amber-50/80 border border-amber-200 rounded-3xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
          <Sparkles className="w-4 h-4 text-amber-700" />
          <span>وصايا التسوق الذكي في السويقة والسوق الأسبوعي:</span>
        </div>
        <ul className="text-xs text-amber-950 space-y-1.5 font-medium leading-relaxed">
          <li>• <strong>السردين الطازج:</strong> اشترِ السردين صباحاً عندما يكون طازجاً (عينه صافية ولونه فضي لامع) وثمنه غالباً ما بين 15 إلى 20 درهم للكيلوغرام.</li>
          <li>• <strong>القطاني البلدية:</strong> العدس والفول واللوبيا البلدية تطبخ أسرع وأغنى بالعناصر الغذائية ولا تتطلب سوى القليل من زيت الزيتون والكمون.</li>
          <li>• <strong>الربيع والكرفس:</strong> اشترِ 3 إلى 4 ربطات دفعة واحدة، اغسلها بالخل وجففها وقطّعها ثم ضعها في أكياس بالمجمد لتحضير الشوربات والطواجن طوال الأسبوع.</li>
        </ul>
      </section>

    </div>
  );
};

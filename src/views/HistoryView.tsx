import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Trophy, 
  Flame, 
  CheckCircle2, 
  TrendingUp, 
  Trash2, 
  ArrowLeft,
  Activity,
  Droplets,
  Pill,
  Utensils,
  ChevronLeft
} from 'lucide-react';
import { DayHistoryRecord } from '../types';

interface HistoryViewProps {
  historyRecords: DayHistoryRecord[];
  onClearHistory: () => void;
  onNavigate: (tab: string) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  historyRecords,
  onClearHistory,
  onNavigate
}) => {
  const [selectedRecord, setSelectedRecord] = useState<DayHistoryRecord | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Compute statistics
  const totalDaysLogged = historyRecords.length;
  const averageScore = totalDaysLogged > 0
    ? Math.round(historyRecords.reduce((acc, r) => acc + r.score, 0) / totalDaysLogged)
    : 0;

  const perfectDaysCount = historyRecords.filter((r) => r.score >= 80).length;

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-gray-900">
              السجل الشهري والإحصائيات 📅
            </h1>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              {totalDaysLogged} يوم موثق
            </span>
          </div>
          <p className="text-xs text-gray-500 font-medium mt-1">
            Historique Mensuel — مسار التزامك بالوجبات الصحية والماء والمكملات
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('tracker')}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
          >
            <span>متابعة اليوم 📋</span>
          </button>

          {totalDaysLogged > 0 && (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-500 text-xs font-bold transition-colors cursor-pointer"
              title="مسح السجل"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 text-center space-y-1">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-1">
            <Flame className="w-4 h-4" />
          </div>
          <span className="text-xs text-gray-500 font-bold block">الأيام الموثقة</span>
          <span className="text-xl sm:text-2xl font-black text-gray-900">{totalDaysLogged}</span>
          <span className="text-[10px] text-gray-400 block">أيام</span>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 text-center space-y-1">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto mb-1">
            <Trophy className="w-4 h-4" />
          </div>
          <span className="text-xs text-gray-500 font-bold block">أيام ممتازة (+80٪)</span>
          <span className="text-xl sm:text-2xl font-black text-amber-900">{perfectDaysCount}</span>
          <span className="text-[10px] text-gray-400 block">أيام تفوق</span>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 text-center space-y-1">
          <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto mb-1">
            <TrendingUp className="w-4 h-4" />
          </div>
          <span className="text-xs text-gray-500 font-bold block">متوسط الالتزام</span>
          <span className="text-xl sm:text-2xl font-black text-teal-900">{averageScore}٪</span>
          <span className="text-[10px] text-gray-400 block">المعدل العام</span>
        </div>
      </div>

      {/* History Log List */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 space-y-4">
        <h2 className="font-bold text-gray-900 text-base flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-emerald-600" />
          <span>سجل الأيام السابقة:</span>
        </h2>

        {historyRecords.length === 0 ? (
          <div className="text-center py-10 space-y-3 bg-gray-50/70 rounded-2xl border border-gray-100">
            <span className="text-4xl block">📝</span>
            <h3 className="font-bold text-gray-700 text-sm">ما زال ما سجلتي حتى يوم</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              ادخل لصفحة "متابعتي" وعلم الوجبات والماء والرياضة اللي قمتي بيها وصادق على يومك ليظهر هنا.
            </p>
            <button
              onClick={() => onNavigate('tracker')}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all cursor-pointer inline-block"
            >
              تسجيل أول يوم الآن ←
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {historyRecords.map((record) => (
              <div
                key={record.date}
                onClick={() => setSelectedRecord(record)}
                className="p-3.5 rounded-2xl border border-gray-100 bg-gray-50/60 hover:bg-white hover:border-emerald-200 hover:shadow-xs transition-all cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-black text-sm text-white ${
                    record.score >= 80 ? 'bg-emerald-600' :
                    record.score >= 50 ? 'bg-amber-500' : 'bg-gray-500'
                  }`}>
                    {record.score}٪
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900 text-sm">
                        {record.dayNameAr} · {record.date}
                      </h3>
                      {record.score >= 80 && <span className="text-xs">🏆</span>}
                    </div>
                    <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                      تم التوثيق الساعة {record.savedAt} · {record.completedItems} مهام مكتملة
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <span className="hidden sm:inline">عرض التفاصيل</span>
                  <ChevronLeft className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Record Details Modal */}
      {selectedRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 space-y-5 shadow-2xl border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                  {selectedRecord.dayNameAr} · {selectedRecord.date}
                </span>
                <h3 className="text-lg font-black text-gray-900 mt-1">
                  تقرير إنجاز اليوم ({selectedRecord.score}٪)
                </h3>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-gray-700">
              {/* Meals summary */}
              <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 space-y-1.5">
                <strong className="text-gray-900 block font-bold">الوجبات:</strong>
                <div className="flex gap-2">
                  <span className={selectedRecord.data.meals.breakfast ? 'text-emerald-700 font-bold' : 'text-gray-400'}>
                    {selectedRecord.data.meals.breakfast ? '✅' : '❌'} الفطور
                  </span>
                  <span className={selectedRecord.data.meals.lunch ? 'text-emerald-700 font-bold' : 'text-gray-400'}>
                    {selectedRecord.data.meals.lunch ? '✅' : '❌'} الغداء
                  </span>
                  <span className={selectedRecord.data.meals.dinner ? 'text-emerald-700 font-bold' : 'text-gray-400'}>
                    {selectedRecord.data.meals.dinner ? '✅' : '❌'} العشاء
                  </span>
                </div>
              </div>

              {/* Water & Supplements */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 bg-blue-50/60 rounded-2xl border border-blue-100">
                  <strong className="text-blue-900 font-bold block">الماء:</strong>
                  <span className="text-blue-800 font-bold">{selectedRecord.data.waterGlasses} / 8 كؤوس (~{selectedRecord.data.waterGlasses * 0.25}L)</span>
                </div>

                <div className="p-3 bg-purple-50/60 rounded-2xl border border-purple-100">
                  <strong className="text-purple-900 font-bold block">المكملات:</strong>
                  <span className="text-purple-800 font-bold">
                    {selectedRecord.data.supplements.morning ? '🌅 الصباح ' : ''}
                    {selectedRecord.data.supplements.evening ? '🌙 الليل' : ''}
                    {!selectedRecord.data.supplements.morning && !selectedRecord.data.supplements.evening ? 'لم تسجل' : ''}
                  </span>
                </div>
              </div>

              {/* Activity */}
              {selectedRecord.data.activity && (
                <div className="p-3 bg-emerald-50/60 rounded-2xl border border-emerald-100">
                  <strong className="text-emerald-900 font-bold block">النشاط الرياضي:</strong>
                  <span className="text-emerald-800 font-bold">{selectedRecord.data.activity}</span>
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedRecord(null)}
              className="w-full py-2.5 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-black transition-all cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* Clear Confirmation Modal */}
      {showClearConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setShowClearConfirm(false)}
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
                هل أنت متأكد من مسح السجل؟
              </h3>
              <p className="text-xs text-gray-500">
                سيتم حذف كافة الأيام والنتائج الموثقة في السجل الشهري.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  onClearHistory();
                  setShowClearConfirm(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all cursor-pointer"
              >
                نعم، امسح السجل
              </button>
              <button
                onClick={() => setShowClearConfirm(false)}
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

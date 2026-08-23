import React, { useState, useEffect } from 'react';
import { Pill, X, Check, Clock, Info, Tag, Plus, Sparkles } from 'lucide-react';
import { UserSupplement } from '../types';
import { TIME_SLOT_OPTIONS } from '../data/supplementsData';

interface SupplementModalProps {
  isOpen: boolean;
  supplementToEdit: UserSupplement | null;
  onClose: () => void;
  onSave: (supplement: UserSupplement) => void;
}

export const SupplementModal: React.FC<SupplementModalProps> = ({
  isOpen,
  supplementToEdit,
  onClose,
  onSave
}) => {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [dosage, setDosage] = useState('حبة واحدة (1 comprimé)');
  const [time, setTime] = useState<'morning' | 'afternoon' | 'evening' | 'bedtime' | 'with_meal'>('evening');
  const [timeString, setTimeString] = useState('21:00');
  const [purpose, setPurpose] = useState('');
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (supplementToEdit) {
      setName(supplementToEdit.name);
      setBrand(supplementToEdit.brand || '');
      setDosage(supplementToEdit.dosage);
      setTime(supplementToEdit.time);
      setTimeString(supplementToEdit.timeString || '21:00');
      setPurpose(supplementToEdit.purpose || '');
      setIsActive(supplementToEdit.isActive);
    } else {
      setName('');
      setBrand('');
      setDosage('حبة واحدة (1 comprimé)');
      setTime('evening');
      setTimeString('21:00');
      setPurpose('');
      setIsActive(true);
    }
  }, [supplementToEdit, isOpen]);

  if (!isOpen) return null;

  const handleTimeChange = (newTime: 'morning' | 'afternoon' | 'evening' | 'bedtime' | 'with_meal') => {
    setTime(newTime);
    const found = TIME_SLOT_OPTIONS.find((t) => t.id === newTime);
    if (found) {
      setTimeString(found.defaultTime);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const timeOption = TIME_SLOT_OPTIONS.find((t) => t.id === time);
    const timeLabelAr = timeOption ? timeOption.labelAr : 'الليل 🌙 21:00';

    const savedItem: UserSupplement = {
      id: supplementToEdit?.id || `supp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim(),
      brand: brand.trim() || undefined,
      dosage: dosage.trim() || 'حبة واحدة (1 comprimé)',
      time,
      timeLabelAr,
      timeString,
      purpose: purpose.trim() || undefined,
      isActive,
      isCustom: true
    };

    onSave(savedItem);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
      dir="rtl"
    >
      <div 
        className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-gray-100 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-gray-900">
                {supplementToEdit ? 'تعديل بيانات المكمل 💊' : 'إضافة مكمل غذائي جديد 💊'}
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                تخصيص الجرعة، الماركة، والتوقيت اليومي
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-medium">
          {/* Supplement Name */}
          <div className="space-y-1">
            <label className="block text-gray-700 font-bold">
              اسم المكمل الغذائي <span className="text-red-500">*</span>:
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: Mivolis Magnesium + Calcium + D3 أو Omega 3"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-purple-600 bg-gray-50/50 text-xs font-bold text-gray-900"
            />
          </div>

          {/* Brand / Type */}
          <div className="space-y-1">
            <label className="block text-gray-700 font-bold">
              الماركة / المصدر (اختياري):
            </label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="مثال: Mivolis (dm) / Doppelherz / صيدلية / بلدي"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-purple-600 bg-gray-50/50 text-xs text-gray-800"
            />
          </div>

          {/* Dosage */}
          <div className="space-y-1">
            <label className="block text-gray-700 font-bold">
              الجرعة المحددة:
            </label>
            <div className="flex gap-2 mb-1.5 flex-wrap">
              {[
                'حبة واحدة (1 comprimé)',
                'نصف حبة (½)',
                'كبسولة واحدة',
                'قرص فوار',
                'حبتان'
              ].map((dose) => (
                <button
                  key={dose}
                  type="button"
                  onClick={() => setDosage(dose)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                    dosage === dose ? 'bg-purple-600 text-white border-purple-600' : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
                  }`}
                >
                  {dose}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              placeholder="مثال: حبة واحدة بعد العشاء"
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-hidden focus:border-purple-600 bg-gray-50/50 text-xs text-gray-800 font-medium"
            />
          </div>

          {/* Time Slot */}
          <div className="space-y-1.5">
            <label className="block text-gray-700 font-bold">
              توقيت التناول اليومي:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TIME_SLOT_OPTIONS.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => handleTimeChange(slot.id as any)}
                  className={`p-2.5 rounded-xl border text-right transition-all cursor-pointer flex items-center justify-between ${
                    time === slot.id 
                      ? 'bg-purple-50 border-purple-600 text-purple-950 font-black shadow-2xs' 
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span>{slot.labelAr}</span>
                  {time === slot.id && <Check className="w-3.5 h-3.5 text-purple-700" />}
                </button>
              ))}
            </div>
          </div>

          {/* Purpose / Why */}
          <div className="space-y-1">
            <label className="block text-gray-700 font-bold">
              الفائدة أو سبب التناول (ملاحظة تظهر في المتابعة):
            </label>
            <textarea
              rows={2}
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="مثال: ماغنيسيوم وكالسيوم لتهدئة الأعصاب والنوم العميق والاستشفاء العضلي..."
              className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-hidden focus:border-purple-600 bg-gray-50/50 text-xs text-gray-800 leading-relaxed"
            />
          </div>

          {/* Active status */}
          <div className="p-3 bg-purple-50/70 rounded-2xl border border-purple-100 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-xs font-black text-purple-950 block">
                الحالة: {isActive ? 'أتناوله حالياً 🟢' : 'متوقف مؤقتاً / انتهت العلبة ⏸️'}
              </span>
              <p className="text-[11px] text-purple-800 font-medium">
                {isActive ? 'سيظهر هذا المكمل في قائمة مهام التتبع اليومي.' : 'لن يظهر في قائمة التتبع حتى تقوم بتفعيله.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsActive(!isActive)}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                isActive ? 'bg-purple-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                  isActive ? 'left-1' : 'right-1'
                }`}
              />
            </button>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2 border-t border-gray-100">
            <button
              type="submit"
              className="flex-1 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              <Check className="w-4 h-4" />
              <span>{supplementToEdit ? 'حفظ التعديلات' : 'إضافة المكمل إلى القائمة'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition-colors cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

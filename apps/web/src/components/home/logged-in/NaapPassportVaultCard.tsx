"use client";

import React from "react";
import { Ruler, ShieldCheck, Truck, ArrowRight, Check } from "lucide-react";

interface NaapPassportVaultCardProps {
  onSchedulePickup: () => void;
}

export const NaapPassportVaultCard: React.FC<NaapPassportVaultCardProps> = ({ onSchedulePickup }) => {
  return (
    <div className="bg-gradient-to-r from-amber-50/80 via-white to-amber-50/50 border border-amber-200/90 rounded-3xl p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left: Explanation & Value */}
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>डिजिटल नाप पासपोर्ट (Your Saved Measurement Vault)</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
            नाप का झंझट हमेशा के लिए खत्म!
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            आपका पसंदीदा नाप हमारे सिस्टम में हमेशा के लिए सुरक्षित रहता है। अब जब भी आप कोई नया सूट, ब्लाउज या कुर्ता खरीदेंगे, आपको दोबारा नाप देने या दर्जी के चक्कर काटने की कोई जरूरत नहीं होगी।
          </p>

          {/* Active Saved Profiles */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-slate-800 shadow-2xs font-medium">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>ब्लाउज: <strong>34B Sweetheart</strong> (वेरिफाइड)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-slate-800 shadow-2xs font-medium">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>कुर्ता: <strong>38 Regular Comfort</strong> (वेरिफाइड)</span>
            </span>
          </div>
        </div>

        {/* Right: Action Box */}
        <div className="bg-white border border-amber-200/80 p-5 rounded-2xl shadow-xs space-y-3 shrink-0 lg:w-80 text-center">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">नया साइज़ जोड़ना चाहते हैं?</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              इंचिटेप की ज़रूरत नहीं—अपना बेस्ट फिटिंग पुराना कपड़ा कूरियर को दें (फ्री डोरस्टेप पिकअप)।
            </p>
          </div>

          <button
            onClick={onSchedulePickup}
            className="w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs active:scale-95 transition-all flex items-center justify-center gap-1.5"
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>पुराना कपड़ा पिकअप शेड्यूल करें</span>
          </button>
        </div>

      </div>
    </div>
  );
};

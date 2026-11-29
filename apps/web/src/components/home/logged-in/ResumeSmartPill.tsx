"use client";

import React, { useState } from "react";
import { Scissors, ArrowRight, X, Sparkles } from "lucide-react";

interface ResumeSmartPillProps {
  onResumeClick: () => void;
}

export const ResumeSmartPill: React.FC<ResumeSmartPillProps> = ({ onResumeClick }) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-amber-50/80 border border-amber-300/90 rounded-2xl p-3.5 sm:p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs">
          <Scissors className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-600" />
              अधूरा डिज़ाइन फिर से शुरू करें (Resume Design)
            </span>
          </div>
          <p className="text-xs font-bold text-slate-900 leading-tight">
            आपने &apos;स्वीटहार्ट नेक ब्लाउज (प्योर कॉटन अस्तर)&apos; कस्टमाइज़ किया था — सिर्फ 1 स्टेप बाकी है!
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
        <button
          onClick={onResumeClick}
          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs active:scale-95 transition-all"
        >
          <span>डिज़ाइन पूरा करें</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => setDismissed(true)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-amber-100/60 transition-colors"
          title="हटाएं"
          aria-label="Dismiss resume banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Scissors, Sparkles, MapPin } from "lucide-react";

export const LiveAtelierTicker: React.FC = () => {
  const events = [
    {
      city: "जयपुर",
      user: "अनीता जी (मालवीय नगर)",
      action: "ने 'Designer Princess Cut Blouse' सिलाई बुक की",
      time: "10 मिनट पहले",
      icon: Scissors,
      iconColor: "text-amber-600",
    },
    {
      city: "दिल्ली",
      user: "मास्टर अकरम (चांदनी चौक)",
      action: "ने 'चंदेरी सूट' की कटिंग पूरी करके सिलाई शुरू की",
      time: "18 मिनट पहले",
      icon: Sparkles,
      iconColor: "text-emerald-600",
    },
    {
      city: "लखनऊ",
      user: "प्रिया शर्मा (हजरतगंज)",
      action: "को 'अनारकली सूट' 100% फिटिंग के साथ डिलीवर हुआ",
      time: "24 मिनट पहले",
      icon: CheckCircle2,
      iconColor: "text-emerald-600",
    },
    {
      city: "मुंबई",
      user: "राहुल मेहता (बांद्रा)",
      action: "ने 'Raymond Wool Suit' का डोरस्टेप नाप शेड्यूल किया",
      time: "32 मिनट पहले",
      icon: MapPin,
      iconColor: "text-sky-600",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % events.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [events.length]);

  const current = events[currentIndex];
  const Icon = current.icon;

  return (
    <div className="flex items-center justify-center my-3">
      <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-stone-200/90 shadow-xs text-xs text-slate-700 transition-all duration-500">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
        <Icon className={`w-3.5 h-3.5 shrink-0 ${current.iconColor}`} />
        <span className="truncate max-w-xs sm:max-w-md">
          <strong className="text-slate-900 font-semibold">{current.user}</strong> {current.action}
        </span>
        <span className="text-[10px] text-slate-400 shrink-0 font-medium font-mono">
          ({current.time})
        </span>
      </div>
    </div>
  );
};

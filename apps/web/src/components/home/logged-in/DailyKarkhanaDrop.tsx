"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Sparkles, Clock, Flame, ArrowRight, ShieldCheck } from "lucide-react";

interface DailyKarkhanaDropProps {
  onSelectDrop: (dropId: string) => void;
}

export const DailyKarkhanaDrop: React.FC<DailyKarkhanaDropProps> = ({ onSelectDrop }) => {
  // Countdown to 11 AM Next Day
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 22, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dropItems = [
    {
      id: "drop_01",
      title: "Pure Chanderi Silk Suit + अफगानी सलवार",
      tailorName: "Master Jagdish (Jaipur)",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
      bundlePrice: 1699,
      regularPrice: 2899,
      slotsLeft: 1,
      badge: "सिर्फ 1 स्लॉट बाकी",
    },
    {
      id: "drop_02",
      title: "बनारसी ब्रोकेड ब्लाउज + पैडेड प्रिंसेस कट",
      tailorName: "Master Zakir (Delhi)",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      bundlePrice: 699,
      regularPrice: 1299,
      slotsLeft: 2,
      badge: "हॉट ट्रेंडिंग",
    },
    {
      id: "drop_03",
      title: "Linen Club प्योर लिनन शर्ट + फ्रेंच कॉलर",
      tailorName: "Bespoke Sartor (Jaipur)",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
      bundlePrice: 1499,
      regularPrice: 2499,
      slotsLeft: 2,
      badge: "प्रीमियम लिनन",
    },
  ];

  return (
    <section className="bg-gradient-to-br from-white via-amber-50/30 to-white border border-amber-300/80 rounded-3xl p-5 sm:p-7 shadow-md">
      {/* Header with Urgency Timer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-amber-200/70">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-1.5 border border-amber-300">
            <Flame className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
            <span>आज का स्पेशल कारीगरी ड्रॉप (Daily 11 AM Drop)</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            कपड़ा + मास्टरजी सिलाई कॉम्बो (सीमित स्लॉट्स)
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            हर दिन सुबह 11 बजे चुनिंदा फैब्रिक्स और मास्टरजी की सिलाई पर विशेष बंडल छूट।
          </p>
        </div>

        {/* Live Timer Box */}
        <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-2xl border border-amber-200 shadow-xs shrink-0 self-start sm:self-auto">
          <Clock className="w-4 h-4 text-amber-600" />
          <div className="text-right">
            <span className="text-[10px] text-slate-500 font-semibold uppercase block">अगला ड्रॉप रिफ्रेश</span>
            <span className="text-xs font-black font-mono tabular-nums text-slate-900">
              {String(timeLeft.hours).padStart(2, "0")}h : {String(timeLeft.minutes).padStart(2, "0")}m : {String(timeLeft.seconds).padStart(2, "0")}s
            </span>
          </div>
        </div>
      </div>

      {/* 3 Featured Drop Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5">
        {dropItems.map((drop) => (
          <div
            key={drop.id}
            className="group relative bg-white border border-stone-200/90 rounded-2xl p-4 shadow-xs hover:border-amber-400 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Image Container with Badge */}
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 mb-3">
                <Image
                  src={drop.image}
                  alt={drop.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-sm text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-200 shadow-xs">
                  {drop.badge}
                </span>
                <span className="absolute bottom-2.5 right-2.5 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                  {drop.slotsLeft === 1 ? "⚠️ सिर्फ 1 स्लॉट बाकी" : `${drop.slotsLeft} स्लॉट उपलब्ध`}
                </span>
              </div>

              {/* Title & Tailor */}
              <h4 className="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-amber-700 transition-colors">
                {drop.title}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                सिलावट: <strong className="text-slate-700">{drop.tailorName}</strong>
              </p>
            </div>

            {/* Price & Action */}
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-semibold">कपड़ा + सिलाई कॉम्बो</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-black text-amber-700 font-mono tabular-nums">
                    ₹{drop.bundlePrice}
                  </span>
                  <span className="text-xs text-slate-400 line-through font-mono">
                    ₹{drop.regularPrice}
                  </span>
                </div>
              </div>

              <button
                onClick={() => onSelectDrop(drop.id)}
                className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs active:scale-95 transition-all"
              >
                <span>स्लॉट बुक करें</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

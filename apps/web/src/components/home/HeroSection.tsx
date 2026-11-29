"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Scissors,
  ArrowRight,
  Truck,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  MapPin,
  CheckCircle2,
  Clock,
  Shirt,
  Ruler,
} from "lucide-react";
import { StitchingServiceItem } from "@ecom/types";

interface HeroSectionProps {
  onQuickBook: (category: string, city: string) => void;
  onExploreClick: () => void;
}

export function HeroSection({ onQuickBook, onExploreClick }: HeroSectionProps) {
  // Quick-Match Estimator interactive states
  const [selectedGarment, setSelectedGarment] = useState<string>("blouse");
  const [selectedCity, setSelectedCity] = useState<string>("Jaipur");
  const [selectedNaapMethod, setSelectedNaapMethod] = useState<"pickup" | "online">("pickup");

  const garments = [
    { id: "blouse", name: "Designer Blouse", price: 499, days: "3-4 Days", icon: "👗" },
    { id: "suit", name: "Bespoke Suit", price: 2499, days: "5-7 Days", icon: "👔" },
    { id: "kurta", name: "Festive Kurta Set", price: 699, days: "4-5 Days", icon: "🥻" },
    { id: "alteration", name: "Express Alteration", price: 149, days: "48 Hours", icon: "✂️" },
  ];

  const currentGarment = garments.find((g) => g.id === selectedGarment) || garments[0];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fffdfa] via-amber-50/35 to-stone-50 text-slate-900 pt-12 pb-20 lg:pt-16 lg:pb-24 border-b border-amber-100/70">
      {/* Ambient warm background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-200/25 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-orange-200/20 blur-[120px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column: Value Proposition & Hook */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-xs font-semibold text-amber-800 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>भारत का पहला वेरिफाइड मास्टरजी व बुटीक मार्केटप्लेस</span>
            </div>

            {/* Main Punchline Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] text-slate-900">
              नाप का झंझट खत्म, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700">
                दर्जी के चक्कर बंद!
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl font-normal leading-relaxed">
              आपके शहर के मशहूर मास्टरजी और बुटीक अब आपके घर से सिलेंगे कपड़े। नाप के लिए सिर्फ अपना सबसे सही फिटिंग वाला पुराना कपड़ा कूरियर को दें।
            </p>

            {/* Key Assurance Points */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-200 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% परफेक्ट फिट गारंटी</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-200 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>7-दिन फ्री अल्टरेशन</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-200 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>घर से पुराना कपड़ा पिकअप</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-sm transition-all duration-200 shadow-lg shadow-amber-600/25 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                <span>अपने शहर के टेलर देखें</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[44px] rounded-xl bg-white hover:bg-stone-50 text-slate-800 border border-stone-200 font-semibold text-sm transition-all duration-200 shadow-xs active:scale-[0.98]"
              >
                <span>यह कैसे काम करता है? (3 स्टेप्स)</span>
              </a>
            </div>

            {/* 4 Feature Badges */}
            <div className="pt-6 border-t border-stone-200 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-white border border-stone-200 shadow-xs flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-amber-600 shrink-0" />
                <div className="overflow-hidden">
                  <p className="text-slate-900 text-xs font-bold truncate">Doorstep Pickup</p>
                  <p className="text-[10px] text-slate-500 truncate">पुराना कपड़ा पिकअप</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-stone-200 shadow-xs flex items-center gap-2.5">
                <Scissors className="w-4 h-4 text-amber-600 shrink-0" />
                <div className="overflow-hidden">
                  <p className="text-slate-900 text-xs font-bold truncate">Custom Cut</p>
                  <p className="text-[10px] text-slate-500 truncate">गला, स्लीव व अस्तर</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-stone-200 shadow-xs flex items-center gap-2.5">
                <RefreshCw className="w-4 h-4 text-emerald-600 shrink-0" />
                <div className="overflow-hidden">
                  <p className="text-slate-900 text-xs font-bold truncate">Free Alterations</p>
                  <p className="text-[10px] text-slate-500 truncate">7 दिनों की गारंटी</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-stone-200 shadow-xs flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
                <div className="overflow-hidden">
                  <p className="text-slate-900 text-xs font-bold truncate">Top Masterjis</p>
                  <p className="text-[10px] text-slate-500 truncate">15+ वर्षों का हुनर</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quick-Match Estimator (Hook & Engage) */}
          <div className="lg:col-span-5">
            <div className="relative bg-white border border-amber-200/80 rounded-3xl p-6 sm:p-7 shadow-xl shadow-amber-900/5">
              {/* Badge */}
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-stone-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center text-sm font-bold">
                    ⚡
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                      सिलाई अनुमानक (Quick Stitch Estimator)
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      10 सेकंड में कीमत व डिलीवरी टाइम जानें
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  लाइव रेट
                </span>
              </div>

              {/* Step A: Select Garment */}
              <div className="space-y-2 mb-4">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  1. कपड़ा चुनें (Select Garment)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {garments.map((g) => {
                    const isSelected = selectedGarment === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setSelectedGarment(g.id)}
                        className={`p-2.5 rounded-xl text-left border transition-all duration-200 active:scale-[0.98] ${
                          isSelected
                            ? "bg-amber-50/90 border-amber-500 text-slate-900 shadow-xs ring-1 ring-amber-400/40"
                            : "bg-stone-50 border-stone-200 text-slate-700 hover:bg-white hover:border-stone-300"
                        }`}
                      >
                        <span className="text-base block mb-0.5">{g.icon}</span>
                        <p className="text-xs font-bold text-slate-900 truncate">{g.name}</p>
                        <p className="text-[10px] text-amber-700 font-mono font-semibold">
                          ₹{g.price} से शुरू
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step B: Select City */}
              <div className="space-y-2 mb-4">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  2. आपका शहर (Your City)
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {["Jaipur", "Delhi", "Lucknow", "Mumbai"].map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setSelectedCity(city)}
                      className={`py-2 px-2 text-center rounded-xl text-xs font-semibold border transition-all ${
                        selectedCity === city
                          ? "bg-amber-600 text-white border-amber-600 shadow-xs"
                          : "bg-stone-50 text-slate-700 border-stone-200 hover:bg-white hover:border-stone-300"
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step C: Measurement Method */}
              <div className="space-y-2 mb-5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  3. नाप का तरीका (Measurement Method)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedNaapMethod("pickup")}
                    className={`p-2.5 rounded-xl text-left border transition-all ${
                      selectedNaapMethod === "pickup"
                        ? "bg-amber-50/90 border-amber-500 text-slate-900 ring-1 ring-amber-400/40"
                        : "bg-stone-50 border-stone-200 text-slate-700 hover:bg-white hover:border-stone-300"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <Truck className="w-3.5 h-3.5 text-amber-600" />
                      <span className="text-xs font-bold text-slate-900">पुराना कपड़ा पिकअप</span>
                    </div>
                    <p className="text-[10px] text-slate-500">
                      इंचिटेप की ज़रूरत नहीं (फ्री पिकअप)
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedNaapMethod("online")}
                    className={`p-2.5 rounded-xl text-left border transition-all ${
                      selectedNaapMethod === "online"
                        ? "bg-amber-50/90 border-amber-500 text-slate-900 ring-1 ring-amber-400/40"
                        : "bg-stone-50 border-stone-200 text-slate-700 hover:bg-white hover:border-stone-300"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <Ruler className="w-3.5 h-3.5 text-amber-600" />
                      <span className="text-xs font-bold text-slate-900">ऑनलाइन नाप दर्ज करें</span>
                    </div>
                    <p className="text-[10px] text-slate-500">
                      2 मिनट में साइज़ प्रोफाइल सेव करें
                    </p>
                  </button>
                </div>
              </div>

              {/* Summary & Price Calculated Card */}
              <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between mb-4">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-semibold block">
                    अनुमानित सिलाई शुल्क ({selectedCity})
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-amber-700 font-mono tabular-nums">
                      ₹{currentGarment.price}
                    </span>
                    <span className="text-xs text-slate-500 font-normal">शुरुआती कीमत</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block font-medium">डिलीवरी समय</span>
                  <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 justify-end">
                    <Clock className="w-3 h-3" />
                    {currentGarment.days}
                  </span>
                </div>
              </div>

              {/* Instant Action CTA */}
              <button
                type="button"
                onClick={() => onQuickBook(selectedGarment, selectedCity)}
                className="w-full py-3.5 px-4 min-h-[44px] rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-sm transition-all duration-200 shadow-md shadow-amber-600/20 active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span>{currentGarment.name} की सिलाई बुक करें</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-[10px] text-slate-500 mt-2.5">
                🔒 7-दिन फ्री अल्टरेशन पॉलिसी • कोई अग्रिम रिस्क नहीं
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

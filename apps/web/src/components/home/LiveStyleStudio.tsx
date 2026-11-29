"use client";

import React, { useState } from "react";
import { Scissors, Sparkles, Check, ArrowRight, ShieldCheck, Heart, Eye } from "lucide-react";

interface LiveStyleStudioProps {
  onCustomizeFinish: (config: {
    category: string;
    neckline: string;
    sleeve: string;
    lining: string;
    totalPrice: number;
  }) => void;
}

export function LiveStyleStudio({ onCustomizeFinish }: LiveStyleStudioProps) {
  const [selectedCategory, setSelectedCategory] = useState<"blouse" | "kurta" | "suit">("blouse");
  const [neckline, setNeckline] = useState<string>("Sweetheart Neck");
  const [sleeve, setSleeve] = useState<string>("Elbow Length (10\")");
  const [lining, setLining] = useState<string>("pure_cotton");
  const [hasPads, setHasPads] = useState<boolean>(true);

  // Price Calculation Engine
  const basePrices = {
    blouse: 499,
    kurta: 649,
    suit: 2499,
  };

  const liningPrices: Record<string, number> = {
    pure_cotton: 150,
    crepe: 80,
    none: 0,
  };

  const padsPrice = hasPads && selectedCategory === "blouse" ? 100 : 0;
  const totalPrice = basePrices[selectedCategory] + (liningPrices[lining] || 0) + padsPrice;

  const necklines = [
    "Sweetheart Neck",
    "Boat Neck",
    "Deep U with Dori",
    "Square Neck",
    "High Collar / Chinese",
  ];

  const sleeves = [
    "Sleeveless",
    "Cap Sleeves (4\")",
    "Elbow Length (10\")",
    "Full Length (22\")",
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 via-amber-50/30 to-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-bold text-amber-900">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>इंटरैक्टिव स्टाइल स्टूडियो (Try Designing Now)</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            खुद कस्टमाइज़ करें अपना पसंदीदा डिज़ाइन
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            गले का स्टाइल, बाजू की लंबाई और अस्तर का कपड़ा चुनें—मास्टरजी आपके मनमुताबिक सिलाई करेंगे।
          </p>
        </div>

        {/* Studio Box */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Style Controls */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Category Selector Tabs */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                कपड़े का प्रकार चुनें
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "blouse", name: "डिज़ाइनर ब्लाउज", icon: "👗" },
                  { id: "kurta", name: "कुर्ता / कुर्ती सेट", icon: "🥻" },
                  { id: "suit", name: "मेंस कोट-पैंट / सूट", icon: "👔" },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCategory(c.id as any)}
                    className={`p-3 rounded-2xl text-center border transition-all duration-200 active:scale-[0.98] ${
                      selectedCategory === c.id
                        ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span className="text-lg block mb-1">{c.icon}</span>
                    <span className="text-xs font-bold block">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Neckline Selector */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                गले का डिज़ाइन (Neckline Style)
              </span>
              <div className="flex flex-wrap gap-2">
                {necklines.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setNeckline(n)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all active:scale-[0.98] ${
                      neckline === n
                        ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Sleeves Selector */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                बाजू / आस्तीन की लंबाई (Sleeve Length)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {sleeves.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSleeve(s)}
                    className={`py-2 px-3 text-center rounded-xl text-xs font-semibold border transition-all active:scale-[0.98] ${
                      sleeve === s
                        ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Lining / Astar Options */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                अस्तर (Lining Fabric)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: "pure_cotton", label: "प्योर कॉटन अस्तर", price: "+₹150" },
                  { id: "crepe", label: "सॉफ्ट क्रेप अस्तर", price: "+₹80" },
                  { id: "none", label: "बिना अस्तर", price: "₹0" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLining(item.id)}
                    className={`p-2.5 rounded-xl text-left border transition-all active:scale-[0.98] ${
                      lining === item.id
                        ? "bg-amber-500/10 border-amber-500 text-amber-950 font-semibold"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] font-bold text-amber-700">{item.price}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Padding toggle for Blouse */}
            {selectedCategory === "blouse" && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">
                    सॉफ्ट कप्स / पैडिंग (Padded Blouse)
                  </span>
                  <span className="text-[11px] text-slate-500">
                    बेहतर शेप और कम्फर्ट के लिए इन-बिल्ट पैड्स
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setHasPads(!hasPads)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    hasPads
                      ? "bg-amber-600 text-white"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {hasPads ? "पैडेड शामिल (+₹100)" : "नॉर्मल (नो पैड)"}
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Live Calculated Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-b from-amber-50/70 via-white to-amber-50/40 text-slate-900 rounded-2xl p-6 sm:p-7 space-y-5 border border-amber-200/90 shadow-xl">
              <div className="flex items-center justify-between border-b border-amber-200/70 pb-3">
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Scissors className="w-3.5 h-3.5 text-amber-600" /> आपका कस्टमाइज़्ड डिज़ाइन
                </span>
                <span className="text-[11px] text-amber-700/80 font-medium font-mono">100% Fit Guarantee</span>
              </div>

              {/* Specs Summary Table */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-amber-100">
                  <span className="text-slate-500">कपड़ा / टाइप:</span>
                  <span className="font-bold text-slate-900 capitalize">{selectedCategory}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-amber-100">
                  <span className="text-slate-500">गले का स्टाइल:</span>
                  <span className="font-bold text-amber-700">{neckline}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-amber-100">
                  <span className="text-slate-500">बाजू (Sleeves):</span>
                  <span className="font-bold text-amber-700">{sleeve}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-amber-100">
                  <span className="text-slate-500">अस्तर फैब्रिक:</span>
                  <span className="font-bold text-slate-900 capitalize">
                    {lining === "pure_cotton" ? "प्योर कॉटन" : lining === "crepe" ? "क्रेप" : "नो अस्तर"}
                  </span>
                </div>
                {selectedCategory === "blouse" && (
                  <div className="flex justify-between py-1 border-b border-amber-100">
                    <span className="text-slate-500">पैडिंग कप्स:</span>
                    <span className="font-bold text-slate-900">{hasPads ? "शामिल (Yes)" : "नहीं (No)"}</span>
                  </div>
                )}
              </div>

              {/* Total Price */}
              <div className="pt-2 border-t border-amber-200/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-semibold">
                    सिलाई + फैब्रिक चार्ज
                  </span>
                  <span className="text-2xl font-black text-amber-700 font-mono tabular-nums">
                    ₹{totalPrice}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500">
                  डिलीवरी: <strong className="text-slate-800">3-4 दिन</strong>
                </span>
              </div>

              {/* Finish & Book CTA */}
              <button
                type="button"
                onClick={() =>
                  onCustomizeFinish({
                    category: selectedCategory,
                    neckline,
                    sleeve,
                    lining,
                    totalPrice,
                  })
                }
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-sm transition-all duration-200 active:scale-[0.98] shadow-md shadow-amber-600/25 flex items-center justify-center gap-2"
              >
                <span>यह डिज़ाइन मास्टरजी को भेजें</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-4 text-[11px] text-slate-600 pt-1">
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> पुराना नाप पिकअप
                </span>
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> 7-दिन फ्री अल्टरेशन
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

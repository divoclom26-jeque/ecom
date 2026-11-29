"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Check, Sparkles, Scissors, ShoppingBag, ArrowRight } from "lucide-react";
import { Product } from "@ecom/types";

export interface TailoringBundle {
  id: string;
  badge: string;
  title: string;
  fabricName: string;
  fabricImage: string;
  fabricPrice: number;
  liningName: string;
  liningImage: string;
  liningPrice: number;
  tailorName: string;
  tailorAvatar: string;
  stitchingTitle: string;
  stitchingPrice: number;
  totalRegularPrice: number;
  bundlePrice: number;
  savings: number;
}

export const SMART_BUNDLES: TailoringBundle[] = [
  {
    id: "bundle-chanderi-jagdish",
    badge: "🔥 84% ग्राहक इसे साथ में बनवाते हैं",
    title: "प्योर चंदेरी अनारकली सूट + कॉटन अस्तर + मास्टर जगदीश सिलाई",
    fabricName: "प्योर चंदेरी सिल्क (2.5 मीटर)",
    fabricImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
    fabricPrice: 2899,
    liningName: "मैचिंग प्री-श्रंक मलमल कॉटन अस्तर",
    liningImage: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=300&q=80",
    liningPrice: 350,
    tailorName: "मास्टर जगदीश (38 वर्ष अनुभव)",
    tailorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    stitchingTitle: "अनारकली पैडेड कटिंग व फिटिंग",
    stitchingPrice: 850,
    totalRegularPrice: 4099,
    bundlePrice: 3599,
    savings: 500,
  },
  {
    id: "bundle-banarasi-blouse",
    badge: "✨ ब्राइडल फेवरेट बंडल",
    title: "बनारसी ब्रोकेड फैब्रिक + बटर क्रेप अस्तर + प्रिंसेस कट ब्लाउज",
    fabricName: "बनारसी जरी ब्रोकेड (1 मीटर)",
    fabricImage: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
    fabricPrice: 1299,
    liningName: "प्योर बटर क्रेप स्मूथ लाइनिंग",
    liningImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&q=80",
    liningPrice: 200,
    tailorName: "रॉयल राजपूताना बुटीक",
    tailorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    stitchingTitle: "पैडेड प्रिंसेस कट ब्लाउज स्टिचिंग",
    stitchingPrice: 750,
    totalRegularPrice: 2249,
    bundlePrice: 1849,
    savings: 400,
  },
  {
    id: "bundle-sanganeri-daily",
    badge: "🌿 डेली ऑफिस व समर कम्फर्ट",
    title: "सांगानेरी हैंडब्लॉक कॉटन + मलमल लाइनिंग + स्ट्रेट कुर्ता स्टिच",
    fabricName: "सांगानेरी प्योर कॉटन (2.5 मीटर)",
    fabricImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
    fabricPrice: 1899,
    liningName: "सॉफ्ट समर मलमल कॉटन",
    liningImage: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=300&q=80",
    liningPrice: 250,
    tailorName: "मास्टर रमेश शर्मा",
    tailorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    stitchingTitle: "स्ट्रेट कट कॉटन कुर्ता सिलाई",
    stitchingPrice: 500,
    totalRegularPrice: 2649,
    bundlePrice: 2249,
    savings: 400,
  },
];

interface SmartBundleCarouselProps {
  onAddBundleToCart: (bundle: TailoringBundle) => void;
  onCustomizeBundle: (bundle: TailoringBundle) => void;
}

export const SmartBundleCarousel: React.FC<SmartBundleCarouselProps> = ({
  onAddBundleToCart,
  onCustomizeBundle,
}) => {
  const [addedBundleId, setAddedBundleId] = useState<string | null>(null);

  const handleAdd = (bundle: TailoringBundle) => {
    onAddBundleToCart(bundle);
    setAddedBundleId(bundle.id);
    setTimeout(() => setAddedBundleId(null), 2000);
  };

  return (
    <section className="bg-gradient-to-br from-amber-50/70 via-stone-50 to-orange-50/40 border border-amber-200/80 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-md shadow-amber-600/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                अक्सर साथ में सिलाए गए कॉम्बो (Smart Stitching Bundles)
              </h3>
              <span className="hidden sm:inline-flex text-[11px] font-black text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-md border border-amber-300">
                फ्लैट ₹500 तक बचत
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              कपड़ा + मैचिंग कॉटन अस्तर + विशेषज्ञ मास्टरजी सिलाई का संपूर्ण पैकेज। अलग-अलग खरीदने की झंझट समाप्त।
            </p>
          </div>
        </div>
      </div>

      {/* Bundle Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {SMART_BUNDLES.map((bundle) => {
          const isAdded = addedBundleId === bundle.id;
          return (
            <div
              key={bundle.id}
              className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-amber-400 hover:shadow-xl transition-all duration-300 group"
            >
              {/* Badge & Title */}
              <div className="space-y-2">
                <span className="inline-block text-[10px] font-black uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                  {bundle.badge}
                </span>
                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  {bundle.title}
                </h4>
              </div>

              {/* 3 Visual Components Joined Together */}
              <div className="my-4 p-3 bg-stone-50 rounded-2xl border border-stone-100 space-y-2.5">
                
                {/* 1. Fabric Item */}
                <div className="flex items-center gap-2.5">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-stone-200">
                    <Image
                      src={bundle.fabricImage}
                      alt={bundle.fabricName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {bundle.fabricName}
                    </p>
                    <p className="text-[11px] text-slate-500 font-mono">₹{bundle.fabricPrice.toLocaleString("en-IN")}</p>
                  </div>
                </div>

                <div className="flex items-center justify-center -my-1 text-slate-400">
                  <Plus className="w-3.5 h-3.5" />
                </div>

                {/* 2. Lining Item */}
                <div className="flex items-center gap-2.5">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-stone-200">
                    <Image
                      src={bundle.liningImage}
                      alt={bundle.liningName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {bundle.liningName}
                    </p>
                    <p className="text-[11px] text-slate-500 font-mono">₹{bundle.liningPrice.toLocaleString("en-IN")}</p>
                  </div>
                </div>

                <div className="flex items-center justify-center -my-1 text-slate-400">
                  <Plus className="w-3.5 h-3.5" />
                </div>

                {/* 3. Tailor Stitching Item */}
                <div className="flex items-center gap-2.5">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-stone-200">
                    <Image
                      src={bundle.tailorAvatar}
                      alt={bundle.tailorName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {bundle.stitchingTitle}
                    </p>
                    <p className="text-[11px] text-amber-700 font-semibold truncate">
                      {bundle.tailorName} (₹{bundle.stitchingPrice})
                    </p>
                  </div>
                </div>

              </div>

              {/* Price & Savings */}
              <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-black text-slate-900 font-mono">
                      ₹{bundle.bundlePrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-slate-400 line-through font-mono">
                      ₹{bundle.totalRegularPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                    बचत: ₹{bundle.savings} (कॉम्बो छूट)
                  </span>
                </div>
              </div>

              {/* Dual Actions */}
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => handleAdd(bundle)}
                  disabled={isAdded}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 ${
                    isAdded
                      ? "bg-emerald-600 text-white shadow-emerald-600/20"
                      : "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/20"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>कार्ट में जुड़ा!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>पूरा बंडल जोड़ें</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => onCustomizeBundle(bundle)}
                  className="p-2.5 rounded-xl border border-stone-200 hover:border-amber-400 hover:bg-amber-50 text-slate-700 text-xs font-bold transition-all"
                  title="नाप व डिज़ाइन कस्टमाइज़ करें"
                >
                  <Scissors className="w-4 h-4 text-amber-600" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
};

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Plus, Check, Sparkles, Scissors, ShoppingBag } from "lucide-react";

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

interface SmartBundleCarouselProps {
  onAddBundleToCart: (bundle: TailoringBundle) => void;
  onCustomizeBundle: (bundle: TailoringBundle) => void;
}

export const SmartBundleCarousel: React.FC<SmartBundleCarouselProps> = ({
  onAddBundleToCart,
  onCustomizeBundle,
}) => {
  const [bundles, setBundles] = useState<TailoringBundle[]>([]);
  const [loading, setLoading] = useState(true);
  const [addedBundleId, setAddedBundleId] = useState<string | null>(null);

  // Fetch real smart bundles from PostgreSQL database via API
  useEffect(() => {
    let isMounted = true;
    fetch("/api/bundles")
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data.success && Array.isArray(data.bundles) && data.bundles.length > 0) {
          setBundles(data.bundles);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch bundles:", err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAdd = (bundle: TailoringBundle) => {
    onAddBundleToCart(bundle);
    setAddedBundleId(bundle.id);
    setTimeout(() => setAddedBundleId(null), 2000);
  };

  if (!loading && bundles.length === 0) return null;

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

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 animate-pulse">
          <div className="h-72 bg-amber-100/40 rounded-2xl" />
          <div className="h-72 bg-amber-100/40 rounded-2xl" />
          <div className="h-72 bg-amber-100/40 rounded-2xl" />
        </div>
      ) : (
        /* Bundle Cards Grid */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {bundles.map((bundle) => {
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
      )}

    </section>
  );
};

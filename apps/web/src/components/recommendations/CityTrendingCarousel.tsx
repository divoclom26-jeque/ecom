"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, Flame, Star, Scissors, ShoppingBag } from "lucide-react";
import { Product } from "@ecom/types";

interface CityTrendingItem {
  id: string;
  cityKey: "jaipur" | "delhi" | "lucknow" | "mumbai";
  cityName: string;
  weeklyOrdersCount: number;
  product: Product;
  highlightBadge: string;
}

interface CityTrendingCarouselProps {
  currentCityName?: string;
  products?: Product[];
  onAddToCart: (product: Product) => void;
  onCustomize: (product: Product) => void;
}

export const CityTrendingCarousel: React.FC<CityTrendingCarouselProps> = ({
  currentCityName = "Jaipur",
  products = [],
  onAddToCart,
  onCustomize,
}) => {
  // Normalize city
  const cityKey = currentCityName.toLowerCase().includes("delhi")
    ? "delhi"
    : currentCityName.toLowerCase().includes("lucknow")
    ? "lucknow"
    : currentCityName.toLowerCase().includes("mumbai")
    ? "mumbai"
    : "jaipur";

  const [activeCity, setActiveCity] = useState<"jaipur" | "delhi" | "lucknow" | "mumbai">(cityKey);

  // Dynamically map real products from database to regional trends
  const displayedItems = React.useMemo<CityTrendingItem[]>(() => {
    if (!products || products.length === 0) return [];

    const jaipurProducts = products.filter(
      (p) =>
        p.name.toLowerCase().includes("chanderi") ||
        p.name.toLowerCase().includes("sanganeri") ||
        p.categorySlug === "unstitched-suits"
    );

    const delhiProducts = products.filter(
      (p) =>
        p.name.toLowerCase().includes("banarasi") ||
        p.name.toLowerCase().includes("raymond") ||
        p.categorySlug === "sarees-blouses" ||
        p.categorySlug === "mens-suiting"
    );

    const lucknowProducts = products.filter(
      (p) =>
        p.name.toLowerCase().includes("chikankari") ||
        p.name.toLowerCase().includes("cotton") ||
        p.categorySlug === "fabrics-by-meter"
    );

    const mumbaiProducts = products.filter(
      (p) =>
        p.name.toLowerCase().includes("linen") ||
        p.categorySlug === "mens-suiting"
    );

    const cityMap: Record<string, { name: string; items: Product[]; badge: string }> = {
      jaipur: {
        name: "जयपुर",
        items: jaipurProducts.length > 0 ? jaipurProducts : products.slice(0, 2),
        badge: "सांगानेरी व चंदेरी हेरिटेज",
      },
      delhi: {
        name: "दिल्ली एनसीआर",
        items: delhiProducts.length > 0 ? delhiProducts : products.slice(2, 4),
        badge: "चांदनी चौक ब्राइडल कट",
      },
      lucknow: {
        name: "लखनऊ",
        items: lucknowProducts.length > 0 ? lucknowProducts : products.slice(0, 2),
        badge: "अवध चिकनकारी हैंडवर्क",
      },
      mumbai: {
        name: "मुंबई",
        items: mumbaiProducts.length > 0 ? mumbaiProducts : products.slice(1, 3),
        badge: "साउथ बॉम्बे लग्ज़री लिनेन",
      },
    };

    const target = cityMap[activeCity];
    return target.items.slice(0, 2).map((prod, idx) => ({
      id: `trend-${activeCity}-${idx}`,
      cityKey: activeCity,
      cityName: target.name,
      weeklyOrdersCount: 38 + (idx * 14),
      product: prod,
      highlightBadge: target.badge,
    }));
  }, [products, activeCity]);

  if (displayedItems.length === 0) return null;

  return (
    <section className="bg-white border border-stone-200/90 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
      
      {/* Header with City Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-md shadow-amber-600/20">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                आपके शहर में सबसे ज्यादा सिलाए गए परिधान
              </h3>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                लाइव सोशल ट्रेंड्स
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              लोकल ट्रेंड्स और क्षेत्रीय शादियों के लिए सबसे ज्यादा पसंद किए गए कपड़े
            </p>
          </div>
        </div>

        {/* City Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-2xl self-start md:self-auto overflow-x-auto no-scrollbar">
          {[
            { key: "jaipur", label: "📍 जयपुर" },
            { key: "delhi", label: "📍 दिल्ली" },
            { key: "lucknow", label: "📍 लखनऊ" },
            { key: "mumbai", label: "📍 मुंबई" },
          ].map((c) => {
            const isActive = activeCity === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setActiveCity(c.key as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Trending Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
        {displayedItems.map((item) => {
          const p = item.product;
          if (!p) return null;
          return (
            <div
              key={item.id}
              className="bg-stone-50/60 border border-stone-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 hover:border-amber-300 hover:bg-white hover:shadow-lg transition-all duration-300"
            >
              {/* Product Thumbnail */}
              <div className="relative w-full sm:w-44 h-48 sm:h-auto rounded-xl overflow-hidden shrink-0 border border-stone-200">
                <Image
                  src={p.images[0]}
                  alt={p.name}
                  fill
                  className="object-cover"
                />
                <span className="absolute top-2 left-2 text-[10px] font-black text-white bg-slate-900/80 backdrop-blur-xs px-2 py-0.5 rounded-md">
                  {item.highlightBadge}
                </span>
              </div>

              {/* Product Details */}
              <div className="flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-amber-700 font-bold mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{item.cityName} में इस हफ्ते {item.weeklyOrdersCount}+ सूट सिलाए गए</span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                    {p.name}
                  </h4>

                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-900 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{p.rating}</span>
                      <span className="text-[10px] text-slate-400">({p.reviewCount})</span>
                    </div>
                    <span className="text-xs text-slate-500">
                      • {Array.isArray(p.attributes?.material) ? p.attributes.material[0] : (p.attributes?.material || "प्योर फैब्रिक")}
                    </span>
                  </div>
                </div>

                {/* Price & Actions */}
                <div className="pt-2 border-t border-stone-200">
                  <div className="flex items-baseline justify-between mb-3">
                    <div>
                      <span className="text-base font-black text-slate-900 font-mono">
                        ₹{p.price.toLocaleString("en-IN")}
                      </span>
                      {p.originalPrice && (
                        <span className="text-xs text-slate-400 line-through font-mono ml-2">
                          ₹{p.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-bold text-amber-800">
                      + सिलाई केवल ₹499
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => onAddToCart(p)}
                      className="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-stone-100 text-slate-800 border border-stone-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-slate-600" />
                      <span>सिर्फ कपड़ा लें</span>
                    </button>
                    <button
                      onClick={() => onCustomize(p)}
                      className="flex-1 py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-amber-600/20"
                    >
                      <Scissors className="w-3.5 h-3.5" />
                      <span>सिलाई जोड़ें</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};

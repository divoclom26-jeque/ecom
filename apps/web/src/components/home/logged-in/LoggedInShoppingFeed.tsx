"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AuthUser } from "@/services/client/auth.client";
import { Product, TailorProfile, StitchingServiceItem } from "@ecom/types";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/data/mockProducts";
import { MOCK_TAILORS, MOCK_STITCHING_SERVICES } from "@/data/mockTailors";
import { MemberDopamineHeader } from "./MemberDopamineHeader";
import { ResumeSmartPill } from "./ResumeSmartPill";
import { DailyKarkhanaDrop } from "./DailyKarkhanaDrop";
import { LiveAtelierTicker } from "./LiveAtelierTicker";
import { NaapPassportVaultCard } from "./NaapPassportVaultCard";
import { TailorCard } from "@/components/tailor/TailorCard";
import {
  Scissors,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  Filter,
  Check,
  Star,
  MapPin,
  Clock,
} from "lucide-react";

interface LoggedInShoppingFeedProps {
  user: AuthUser;
  onAddToCart: (product: Product) => void;
  onCustomizeFabric: (product: Product) => void;
  onBookTailor: (tailor: TailorProfile) => void;
  onOpenTailorService: (service: StitchingServiceItem, tailorName: string) => void;
}

export const LoggedInShoppingFeed: React.FC<LoggedInShoppingFeedProps> = ({
  user,
  onAddToCart,
  onCustomizeFabric,
  onBookTailor,
  onOpenTailorService,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const handleQuickAdd = (p: Product) => {
    onAddToCart(p);
    setJustAddedId(p.id);
    setTimeout(() => setJustAddedId(null), 1500);
  };

  const filteredProducts = MOCK_PRODUCTS.filter((p) => {
    if (selectedCategory === "all") return true;
    return p.categorySlug === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-[#fffdfa] text-slate-900 pb-20">
      
      {/* 1. VIP Reception & Sticky Wallet Header */}
      <MemberDopamineHeader user={user} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-6">
        
        {/* 2. The Zeigarnik Resume Journey Pill */}
        <ResumeSmartPill
          onResumeClick={() => {
            const blouseService = MOCK_STITCHING_SERVICES.find((s) => s.garmentType === "blouse") || MOCK_STITCHING_SERVICES[0];
            onOpenTailorService(blouseService, "Royal Rajputana Boutique");
          }}
        />

        {/* 3. Daily 11 AM Atelier Drop & Real-Time Slot Scarcity */}
        <DailyKarkhanaDrop
          onSelectDrop={(dropId) => {
            const matchingService = MOCK_STITCHING_SERVICES[0];
            onOpenTailorService(matchingService, "Master Jagdish");
          }}
        />

        {/* 4. Live Social Proof Ticker */}
        <LiveAtelierTicker />

        {/* 5. Sticky Category Micro-Pills Navigation */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                एक्सक्लूसिव फ़ैब्रिक्स व परिधान कैटलॉग
              </h3>
              <p className="text-xs text-slate-500">
                सीधे कारीगरों से अनस्टिच्ड कपड़े चुनें और 1-क्लिक में मास्टरजी सिलाई जोड़ें।
              </p>
            </div>

            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              {filteredProducts.length} उपलब्ध वस्त्र
            </span>
          </div>

          {/* Micro-Pill Horizontal Scroller */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {MOCK_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                    isSelected
                      ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                      : "bg-white text-slate-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50"
                  }`}
                >
                  {cat.name}
                  {cat.itemCount && (
                    <span
                      className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] ${
                        isSelected ? "bg-amber-700 text-amber-100" : "bg-stone-100 text-stone-600"
                      }`}
                    >
                      {cat.itemCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6. The "Infinite Binge" Dense Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => {
            const isJustAdded = justAddedId === product.id;
            const stitchingBundleOffer = product.attributes?.StitchingBundle || "+ सिलाई केवल ₹499";

            return (
              <div
                key={product.id}
                className="group relative bg-white border border-stone-200/90 hover:border-amber-400 rounded-2xl p-4 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image with Aspect ratio */}
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-stone-100 mb-3">
                    <Image
                      src={product.thumbnail}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Tag badge */}
                    {product.brand && (
                      <span className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-sm text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-full border border-stone-200/80 shadow-xs">
                        {product.brand}
                      </span>
                    )}

                    {product.discountPercentage && (
                      <span className="absolute top-2.5 right-2.5 bg-amber-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-xs">
                        {product.discountPercentage}% OFF
                      </span>
                    )}
                  </div>

                  {/* Title & Category */}
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors line-clamp-2 leading-snug">
                    {product.name}
                  </h4>

                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                    {product.shortDescription || product.description}
                  </p>

                  {/* Rating snippet */}
                  <div className="flex items-center gap-1.5 text-xs text-amber-500 font-bold mt-2">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{product.rating}</span>
                    <span className="text-slate-400 font-normal text-[11px]">
                      ({product.reviewCount} खरीदार)
                    </span>
                  </div>

                  {/* Bundled Stitching Banner */}
                  <div className="mt-2.5 p-2 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between text-[11px]">
                    <span className="text-amber-900 font-semibold flex items-center gap-1">
                      <Scissors className="w-3 h-3 text-amber-700" />
                      <span>{stitchingBundleOffer}</span>
                    </span>
                    <span className="text-[10px] text-emerald-700 font-bold">100% फिट गारंटी</span>
                  </div>
                </div>

                {/* Price & Action Buttons */}
                <div className="mt-4 pt-3 border-t border-stone-100 space-y-2">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-semibold">कपड़े का मूल्य</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-black text-slate-900 font-mono tabular-nums">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-slate-400 line-through font-mono">
                            ₹{product.originalPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 2 Action Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleQuickAdd(product)}
                      className={`py-2 px-2.5 min-h-[40px] rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 border ${
                        isJustAdded
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white text-slate-800 border-stone-200 hover:bg-stone-50"
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>जुड़ गया</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5 text-slate-500" />
                          <span>सिर्फ कपड़ा</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => onCustomizeFabric(product)}
                      className="py-2 px-2.5 min-h-[40px] rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-xs active:scale-95 flex items-center justify-center gap-1"
                    >
                      <Scissors className="w-3.5 h-3.5" />
                      <span>+ सिलाई जोड़ें</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* 7. The Naap Passport Vault Card */}
        <NaapPassportVaultCard
          onSchedulePickup={() => {
            const defaultTailor = MOCK_TAILORS[0];
            onBookTailor(defaultTailor);
          }}
        />

        {/* 8. Top Masterjis Near You Carousel */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                आपके शहर के टॉप रेटेड मास्टरजी व बुटीक
              </h3>
              <p className="text-xs text-slate-500">
                15+ वर्षों का हुनर • 2-इंच इनर मार्जिन सिलाई • 100% फिटिंग की गारंटी
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {MOCK_TAILORS.map((tailor) => (
              <TailorCard
                key={tailor.id}
                tailor={tailor}
                onBookService={onBookTailor}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

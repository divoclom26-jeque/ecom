"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { AuthUser } from "@/services/client/auth.client";
import { Product, TailorProfile, StitchingServiceItem } from "@ecom/types";
import { ProductClient } from "@/services/client/product.client";
import { TailorClient } from "@/services/client/tailor.client";
import { MemberDopamineHeader } from "./MemberDopamineHeader";
import { ResumeSmartPill } from "./ResumeSmartPill";
import { LiveAtelierTicker } from "./LiveAtelierTicker";
import {
  FacetedSidebarFilters,
  CatalogFilterState,
  DEFAULT_FILTER_STATE,
} from "@/components/catalog/FacetedSidebarFilters";
import { ActiveFilterTags } from "@/components/catalog/ActiveFilterTags";
import { CatalogSortBar, SortOption } from "@/components/catalog/CatalogSortBar";
import { SmartBundleCarousel, TailoringBundle } from "@/components/recommendations/SmartBundleCarousel";
import { CityTrendingCarousel } from "@/components/recommendations/CityTrendingCarousel";
import { OpenSlotMasterjiCard } from "@/components/recommendations/OpenSlotMasterjiCard";
import {
  Scissors,
  ShoppingBag,
  Star,
  Check,
  RotateCcw,
  Sparkles,
  Heart,
} from "lucide-react";

interface LoggedInShoppingFeedProps {
  user: AuthUser;
  searchQuery?: string;
  activeCategory?: string;
  onSelectCategory?: (category: string) => void;
  onAddToCart: (product: Product) => void;
  onCustomizeFabric: (product: Product) => void;
  onBookTailor: (tailor: TailorProfile) => void;
  onOpenTailorService: (service: StitchingServiceItem, tailorName: string) => void;
}

export const LoggedInShoppingFeed: React.FC<LoggedInShoppingFeedProps> = ({
  user,
  searchQuery = "",
  activeCategory = "all",
  onSelectCategory,
  onAddToCart,
  onCustomizeFabric,
  onBookTailor,
  onOpenTailorService,
}) => {
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [dbTailors, setDbTailors] = useState<TailorProfile[]>([]);
  const [dbServices, setDbServices] = useState<StitchingServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [filters, setFilters] = useState<CatalogFilterState>({
    ...DEFAULT_FILTER_STATE,
    category: activeCategory !== "all" ? activeCategory : "all",
  });

  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  // Fetch real database records on mount
  useEffect(() => {
    let isMounted = true;
    Promise.all([
      ProductClient.getProducts(),
      TailorClient.getTailors(),
    ])
      .then(([products, tailorData]) => {
        if (isMounted) {
          setDbProducts(products);
          setDbTailors(tailorData.tailors);
          setDbServices(tailorData.services);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error loading database records:", err);
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Sync category when parent ribbon updates
  useEffect(() => {
    if (activeCategory) {
      setFilters((prev) => ({ ...prev, category: activeCategory }));
    }
  }, [activeCategory]);

  const handleQuickAdd = (p: Product) => {
    onAddToCart(p);
    setJustAddedId(p.id);
    setTimeout(() => setJustAddedId(null), 1500);
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const getMaterialString = (mat?: string | string[]): string => {
    if (!mat) return "";
    return Array.isArray(mat) ? mat.join(" ") : mat;
  };

  // Filter & Sort Logic against Live Database Records
  const filteredProducts = useMemo(() => {
    let result = [...dbProducts];

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q) ||
          (p.attributes?.material && getMaterialString(p.attributes.material).toLowerCase().includes(q))
      );
    }

    // Category
    if (filters.category && filters.category !== "all") {
      result = result.filter((p) => {
        if (filters.category === "unstitched-suits") {
          return p.categorySlug === "suit" || p.categorySlug === "unstitched-suits";
        }
        if (filters.category === "sarees-blouses") {
          return p.categorySlug === "blouse" || p.categorySlug === "saree" || p.categorySlug === "sarees-blouses";
        }
        if (filters.category === "mens-suiting") {
          return p.categorySlug === "men" || p.categorySlug === "suiting" || p.categorySlug === "mens-suiting";
        }
        if (filters.category === "fabrics-by-meter") {
          return p.categorySlug === "fabric" || p.categorySlug === "fabrics-by-meter";
        }
        return p.categorySlug === filters.category;
      });
    }

    // Materials
    if (filters.selectedMaterials.length > 0) {
      result = result.filter((p) => {
        const mat = getMaterialString(p.attributes?.material).toLowerCase();
        return filters.selectedMaterials.some((selectedMat) => {
          if (selectedMat === "chanderi") return mat.includes("chanderi") || p.name.includes("चंदेरी");
          if (selectedMat === "cotton") return mat.includes("cotton") || p.name.includes("कॉटन") || p.name.includes("सांगानेरी");
          if (selectedMat === "banarasi") return mat.includes("banarasi") || p.name.includes("बनारसी") || mat.includes("brocade");
          if (selectedMat === "wool-linen") return mat.includes("wool") || p.name.includes("रेमंड");
          if (selectedMat === "linen") return mat.includes("linen") || p.name.includes("लिनेन");
          if (selectedMat === "chikankari") return mat.includes("georgette") || p.name.includes("चिकनकारी");
          return false;
        });
      });
    }

    // Price Band
    if (filters.priceBand !== "all") {
      result = result.filter((p) => {
        if (filters.priceBand === "under-999") return p.price < 999;
        if (filters.priceBand === "1000-2499") return p.price >= 1000 && p.price <= 2499;
        if (filters.priceBand === "2500-4999") return p.price >= 2500 && p.price <= 4999;
        if (filters.priceBand === "5000-plus") return p.price >= 5000;
        return true;
      });
    }

    // Stitching Combo Toggle
    if (filters.stitchingComboOnly) {
      result = result.filter((p) => p.categorySlug !== "accessory");
    }

    // Min Rating
    if (filters.minRating > 0) {
      result = result.filter((p) => p.rating >= filters.minRating);
    }

    // City Relevance
    if (filters.selectedCity !== "all") {
      result = result.filter((p) => {
        const text = (p.name + " " + p.description).toLowerCase();
        if (filters.selectedCity === "jaipur") return text.includes("jaipur") || text.includes("sanganer") || text.includes("chanderi");
        if (filters.selectedCity === "delhi") return text.includes("delhi") || text.includes("banarasi") || text.includes("raymond");
        if (filters.selectedCity === "lucknow") return text.includes("lucknow") || text.includes("chikankari");
        if (filters.selectedCity === "mumbai") return text.includes("mumbai") || text.includes("linen");
        return true;
      });
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "fastest") return (b.reviewCount || 0) - (a.reviewCount || 0);
      return 0; // recommended
    });

    return result;
  }, [dbProducts, filters, sortBy, searchQuery]);

  // Count active filters
  const activeFilterCount =
    (filters.category !== "all" ? 1 : 0) +
    filters.selectedMaterials.length +
    (filters.priceBand !== "all" ? 1 : 0) +
    (filters.deliverySpeed !== "all" ? 1 : 0) +
    (filters.selectedCity !== "all" ? 1 : 0) +
    (filters.stitchingComboOnly ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0);

  const resetAllFilters = () => {
    setFilters(DEFAULT_FILTER_STATE);
    onSelectCategory?.("all");
  };

  return (
    <div className="min-h-screen bg-[#fffdfa] text-slate-900 pb-24">
      
      {/* 1. VIP Welcome & Balance Strip */}
      <MemberDopamineHeader user={user} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-6">
        
        {/* 2. Incomplete Journey Resume Pill */}
        <ResumeSmartPill
          onResumeClick={() => {
            const defaultService = dbServices[0];
            if (defaultService) {
              onOpenTailorService(defaultService, "Royal Rajputana Boutique");
            }
          }}
        />

        {/* 3. Recommendation Module 1: Smart Bundles from Live Database */}
        <SmartBundleCarousel
          onAddBundleToCart={(bundle: TailoringBundle) => {
            const matchingProduct =
              dbProducts.find((p) => p.name.includes(bundle.fabricName.slice(0, 8))) ||
              dbProducts[0];
            if (matchingProduct) onAddToCart(matchingProduct);
          }}
          onCustomizeBundle={(bundle: TailoringBundle) => {
            const matchingProduct =
              dbProducts.find((p) => p.name.includes(bundle.fabricName.slice(0, 8))) ||
              dbProducts[0];
            if (matchingProduct) onCustomizeFabric(matchingProduct);
          }}
        />

        {/* 4. Live Social Proof Ticker */}
        <LiveAtelierTicker />

        {/* 5. Main Commerce Section: 2-Column Desktop Grid / Drawer on Mobile */}
        <div className="pt-2">
          
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Left 280px Faceted Sidebar Filters */}
            <FacetedSidebarFilters
              filters={filters}
              onChange={(updated) => {
                setFilters(updated);
                if (updated.category !== activeCategory) {
                  onSelectCategory?.(updated.category);
                }
              }}
              onReset={resetAllFilters}
              isOpenMobile={mobileFiltersOpen}
              onCloseMobile={() => setMobileFiltersOpen(false)}
              totalResultsCount={filteredProducts.length}
            />

            {/* Right Main Catalog Grid */}
            <div className="flex-1 min-w-0 w-full space-y-4">
              
              {/* Sort Bar */}
              <CatalogSortBar
                totalCount={filteredProducts.length}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onOpenMobileFilters={() => setMobileFiltersOpen(true)}
                activeFilterCount={activeFilterCount}
              />

              {/* Active Filter Tags */}
              <ActiveFilterTags
                filters={filters}
                onRemoveCategory={() => {
                  setFilters((prev) => ({ ...prev, category: "all" }));
                  onSelectCategory?.("all");
                }}
                onRemoveMaterial={(matId) =>
                  setFilters((prev) => ({
                    ...prev,
                    selectedMaterials: prev.selectedMaterials.filter((m) => m !== matId),
                  }))
                }
                onRemovePriceBand={() => setFilters((prev) => ({ ...prev, priceBand: "all" }))}
                onRemoveDeliverySpeed={() => setFilters((prev) => ({ ...prev, deliverySpeed: "all" }))}
                onRemoveCity={() => setFilters((prev) => ({ ...prev, selectedCity: "all" }))}
                onRemoveStitchingCombo={() => setFilters((prev) => ({ ...prev, stitchingComboOnly: false }))}
                onRemoveRating={() => setFilters((prev) => ({ ...prev, minRating: 0 }))}
                onResetAll={resetAllFilters}
              />

              {/* Shimmer Skeleton during Database Load */}
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 animate-pulse">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="h-80 bg-stone-100 rounded-2xl" />
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                /* Empty State */
                <div className="bg-white border border-stone-200 rounded-3xl p-12 text-center space-y-4 shadow-xs">
                  <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      चयनित फ़िल्टर के अनुसार कोई परिधान नहीं मिला
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                      कृपया फ़िल्टर रीसेट करें या कोई अन्य श्रेणी या कपड़ा सामग्री चुनें।
                    </p>
                  </div>
                  <button
                    onClick={resetAllFilters}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-amber-600/20"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>सभी फ़िल्टर साफ़ करें</span>
                  </button>
                </div>
              ) : (
                /* Dense Product Cards Grid (3 Columns on Desktop) */
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredProducts.map((p) => {
                    const isAdded = justAddedId === p.id;
                    const isWishlisted = wishlistIds.includes(p.id);
                    const discountPercent = p.originalPrice
                      ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
                      : null;

                    return (
                      <div
                        key={p.id}
                        className="bg-white border border-stone-200/90 rounded-2xl p-4 flex flex-col justify-between hover:border-amber-400 hover:shadow-xl transition-all duration-300 group"
                      >
                        {/* Top Image Section */}
                        <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-stone-100 border border-stone-100">
                          <Image
                            src={p.images[0]}
                            alt={p.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />

                          {/* Origin / Special Craft Pill */}
                          <div className="absolute top-2.5 left-2.5">
                            <span className="text-[10px] font-black text-amber-950 bg-amber-100/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-amber-300/60 shadow-2xs">
                              {Array.isArray(p.attributes?.material)
                                ? p.attributes.material[0]
                                : p.attributes?.material || "हस्तकला"}
                            </span>
                          </div>

                          {/* Wishlist Heart Button */}
                          <button
                            onClick={() => toggleWishlist(p.id)}
                            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-slate-600 hover:text-amber-600 shadow-xs transition-colors"
                            title="विशलिस्ट में जोड़ें"
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                isWishlisted ? "fill-rose-500 text-rose-500" : ""
                              }`}
                            />
                          </button>

                          {/* Discount Pill */}
                          {discountPercent && (
                            <span className="absolute bottom-2.5 left-2.5 text-[10px] font-black text-white bg-emerald-600 px-2 py-0.5 rounded-md shadow-2xs">
                              {discountPercent}% छूट
                            </span>
                          )}
                        </div>

                        {/* Middle Details Section */}
                        <div className="pt-3.5 space-y-2">
                          <div className="flex items-center gap-1.5">
                            <div className="flex items-center gap-1 text-[11px] font-bold text-amber-900 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                              <span>{p.rating}</span>
                              <span className="text-[10px] text-slate-400">({p.reviewCount})</span>
                            </div>
                            <span className="text-[11px] text-slate-500 truncate">
                              • 100% ऑथेंटिक
                            </span>
                          </div>

                          <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-amber-700 transition-colors">
                            {p.name}
                          </h4>

                          {/* Dual Pricing */}
                          <div className="pt-2 border-t border-stone-100">
                            <div className="flex items-baseline gap-2">
                              <span className="text-base font-black text-slate-900 font-mono">
                                ₹{p.price.toLocaleString("en-IN")}
                              </span>
                              {p.originalPrice && (
                                <span className="text-xs text-slate-400 line-through font-mono">
                                  ₹{p.originalPrice.toLocaleString("en-IN")}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] font-bold text-amber-800 mt-0.5">
                              ✂️ + सिलाई केवल ₹499 (100% फिट गारंटी)
                            </p>
                          </div>
                        </div>

                        {/* Dual Action Buttons */}
                        <div className="mt-4 pt-3 border-t border-stone-100 flex gap-2">
                          {/* Option 1: Unstitched Fabric */}
                          <button
                            onClick={() => handleQuickAdd(p)}
                            disabled={isAdded}
                            className={`flex-1 py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all border ${
                              isAdded
                                ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                : "bg-white hover:bg-stone-50 text-slate-800 border-stone-200 hover:border-stone-300"
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>जुड़ा!</span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="w-3.5 h-3.5 text-slate-600" />
                                <span>कपड़ा लें</span>
                              </>
                            )}
                          </button>

                          {/* Option 2: Stitching Bundle */}
                          <button
                            onClick={() => onCustomizeFabric(p)}
                            className="flex-1 py-2 px-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 active:scale-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-amber-600/20"
                          >
                            <Scissors className="w-3.5 h-3.5" />
                            <span>सिलाई जोड़ें</span>
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          </div>

        </div>

        {/* 6. Recommendation Module 2: Trending in your City with Real Database Products */}
        <CityTrendingCarousel
          currentCityName={filters.selectedCity !== "all" ? filters.selectedCity : "Jaipur"}
          products={dbProducts}
          onAddToCart={onAddToCart}
          onCustomize={onCustomizeFabric}
        />

        {/* 7. Recommendation Module 3: Masterjis Open Capacity Slots with Real Tailors */}
        <OpenSlotMasterjiCard
          tailors={dbTailors}
          onSelectTailor={onBookTailor}
        />

      </div>
    </div>
  );
};

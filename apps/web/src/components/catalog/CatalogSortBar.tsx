"use client";

import React from "react";
import { SlidersHorizontal, ArrowUpDown } from "lucide-react";

export type SortOption =
  | "recommended"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "fastest";

interface CatalogSortBarProps {
  totalCount: number;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onOpenMobileFilters: () => void;
  activeFilterCount: number;
}

export const CatalogSortBar: React.FC<CatalogSortBarProps> = ({
  totalCount,
  sortBy,
  onSortChange,
  onOpenMobileFilters,
  activeFilterCount,
}) => {
  return (
    <div className="bg-white border border-stone-200/90 rounded-2xl p-3 sm:px-5 sm:py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
      
      {/* Left: Results Count */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-extrabold text-slate-900 tracking-tight">
          {totalCount} वस्त्र व परिधान उपलब्ध
        </span>
        <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-amber-500" />
        <span className="hidden sm:inline-block text-xs text-slate-500 font-medium">
          सीधे ऑथेंटिक बुनकरों व मास्टर टेलर्स से
        </span>
      </div>

      {/* Right: Controls & Sorting */}
      <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
        
        {/* Mobile Filter Trigger Button */}
        <button
          onClick={onOpenMobileFilters}
          className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 text-xs font-bold border border-stone-200"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" />
          <span>फ़िल्टर</span>
          {activeFilterCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-amber-600 text-white text-[10px] font-black flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-1.5 text-xs text-slate-600">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="hidden md:inline font-semibold">क्रमबद्ध करें:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="px-2.5 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold text-slate-900 focus:bg-white focus:border-amber-500 focus:outline-none cursor-pointer"
          >
            <option value="recommended">बेस्ट मैच (Recommended)</option>
            <option value="price-asc">कीमत: कम से ज्यादा (Price Low-High)</option>
            <option value="price-desc">कीमत: ज्यादा से कम (Price High-Low)</option>
            <option value="rating">कस्टमर रेटिंग (Top Rated)</option>
            <option value="fastest">सबसे तेज़ डिलीवरी (Fastest)</option>
          </select>
        </div>

      </div>
    </div>
  );
};

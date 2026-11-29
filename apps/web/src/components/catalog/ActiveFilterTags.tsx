"use client";

import React from "react";
import { X, RotateCcw } from "lucide-react";
import { CatalogFilterState } from "./FacetedSidebarFilters";

interface ActiveFilterTagsProps {
  filters: CatalogFilterState;
  onRemoveCategory: () => void;
  onRemoveMaterial: (matId: string) => void;
  onRemovePriceBand: () => void;
  onRemoveDeliverySpeed: () => void;
  onRemoveCity: () => void;
  onRemoveStitchingCombo: () => void;
  onRemoveRating: () => void;
  onResetAll: () => void;
}

const MATERIAL_LABELS: Record<string, string> = {
  chanderi: "चंदेरी सिल्क",
  cotton: "सांगानेरी कॉटन",
  banarasi: "बनारसी कातान",
  "wool-linen": "वूल-लिनेन",
  linen: "प्योर लिनेन",
  chikankari: "लखनवी चिकनकारी",
};

const CATEGORY_LABELS: Record<string, string> = {
  "unstitched-suits": "अनस्टिच्ड सूट्स",
  "sarees-blouses": "साड़ियां व ब्लाउज",
  "mens-suiting": "मेंस सूटिंग",
  "fabrics-by-meter": "थान फैब्रिक",
};

const PRICE_LABELS: Record<string, string> = {
  "under-999": "< ₹999",
  "1000-2499": "₹1,000–₹2,499",
  "2500-4999": "₹2,500–₹4,999",
  "5000-plus": "₹5,000+",
};

const CITY_LABELS: Record<string, string> = {
  jaipur: "जयपुर",
  delhi: "दिल्ली",
  lucknow: "लखनऊ",
  mumbai: "मुंबई",
};

export const ActiveFilterTags: React.FC<ActiveFilterTagsProps> = ({
  filters,
  onRemoveCategory,
  onRemoveMaterial,
  onRemovePriceBand,
  onRemoveDeliverySpeed,
  onRemoveCity,
  onRemoveStitchingCombo,
  onRemoveRating,
  onResetAll,
}) => {
  const hasActiveFilters =
    filters.category !== "all" ||
    filters.selectedMaterials.length > 0 ||
    filters.priceBand !== "all" ||
    filters.deliverySpeed !== "all" ||
    filters.selectedCity !== "all" ||
    filters.stitchingComboOnly ||
    filters.minRating > 0;

  if (!hasActiveFilters) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 py-2">
      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
        सक्रिय फ़िल्टर:
      </span>

      {/* Category Tag */}
      {filters.category !== "all" && (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 shadow-2xs">
          <span>{CATEGORY_LABELS[filters.category] || filters.category}</span>
          <button
            onClick={onRemoveCategory}
            className="hover:text-rose-600 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      )}

      {/* Materials Tags */}
      {filters.selectedMaterials.map((mat) => (
        <span
          key={mat}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 shadow-2xs"
        >
          <span>{MATERIAL_LABELS[mat] || mat}</span>
          <button
            onClick={() => onRemoveMaterial(mat)}
            className="hover:text-rose-600 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      ))}

      {/* Price Band Tag */}
      {filters.priceBand !== "all" && (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 shadow-2xs">
          <span>कीमत: {PRICE_LABELS[filters.priceBand] || filters.priceBand}</span>
          <button
            onClick={onRemovePriceBand}
            className="hover:text-rose-600 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      )}

      {/* City Tag */}
      {filters.selectedCity !== "all" && (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 shadow-2xs">
          <span>शहर: {CITY_LABELS[filters.selectedCity] || filters.selectedCity}</span>
          <button
            onClick={onRemoveCity}
            className="hover:text-rose-600 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      )}

      {/* Stitching Combo Tag */}
      {filters.stitchingComboOnly && (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-100/80 border border-orange-300 text-xs font-bold text-orange-950 shadow-2xs">
          <span>सिलाई कॉम्बो उपलब्ध</span>
          <button
            onClick={onRemoveStitchingCombo}
            className="hover:text-rose-600 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      )}

      {/* Turnaround Tag */}
      {filters.deliverySpeed !== "all" && (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 shadow-2xs">
          <span>स्पीड: {filters.deliverySpeed}</span>
          <button
            onClick={onRemoveDeliverySpeed}
            className="hover:text-rose-600 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      )}

      {/* Rating Tag */}
      {filters.minRating > 0 && (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 shadow-2xs">
          <span>{filters.minRating}★ और अधिक</span>
          <button
            onClick={onRemoveRating}
            className="hover:text-rose-600 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      )}

      {/* Clear All Button */}
      <button
        onClick={onResetAll}
        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-full transition-colors ml-1"
      >
        <RotateCcw className="w-3 h-3" />
        <span>सभी हटाएं</span>
      </button>
    </div>
  );
};

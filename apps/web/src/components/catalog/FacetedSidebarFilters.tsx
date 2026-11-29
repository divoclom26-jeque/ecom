"use client";

import React from "react";
import {
  Filter,
  X,
  RotateCcw,
  Check,
  Star,
  Clock,
  MapPin,
  Sparkles,
  Scissors,
} from "lucide-react";

export interface CatalogFilterState {
  category: string;
  selectedMaterials: string[];
  priceBand: string;
  deliverySpeed: string;
  selectedCity: string;
  stitchingComboOnly: boolean;
  minRating: number;
}

export const DEFAULT_FILTER_STATE: CatalogFilterState = {
  category: "all",
  selectedMaterials: [],
  priceBand: "all",
  deliverySpeed: "all",
  selectedCity: "all",
  stitchingComboOnly: false,
  minRating: 0,
};

const CATEGORIES = [
  { id: "all", label: "सभी परिधान (All)", count: 24 },
  { id: "unstitched-suits", label: "अनस्टिच्ड सलवार सूट", count: 8 },
  { id: "sarees-blouses", label: "साड़ियां व ब्लाउज पीस", count: 6 },
  { id: "mens-suiting", label: "मेंस सूटिंग-शर्टिंग", count: 5 },
  { id: "fabrics-by-meter", label: "थान फैब्रिक मीटर", count: 5 },
];

const FABRIC_MATERIALS = [
  { id: "chanderi", label: "प्योर चंदेरी सिल्क", count: 5 },
  { id: "cotton", label: "सांगानेरी कॉटन", count: 6 },
  { id: "banarasi", label: "बनारसी कातान", count: 4 },
  { id: "wool-linen", label: "सुपर 120s वूल", count: 3 },
  { id: "linen", label: "प्योर लिनेन क्लब", count: 3 },
  { id: "chikankari", label: "लखनवी चिकनकारी", count: 3 },
];

const PRICE_BANDS = [
  { id: "all", label: "सभी कीमतें (All Prices)" },
  { id: "under-999", label: "₹999 से कम" },
  { id: "1000-2499", label: "₹1,000 — ₹2,499" },
  { id: "2500-4999", label: "₹2,500 — ₹4,999" },
  { id: "5000-plus", label: "₹5,000 और अधिक" },
];

const DELIVERY_SPEEDS = [
  { id: "all", label: "सभी डिलीवरी विकल्प" },
  { id: "express-48h", label: "⚡ सुपरफास्ट (48 घंटे)" },
  { id: "3-4-days", label: "🚚 3 से 4 दिन" },
  { id: "5-7-days", label: "📦 स्टैंडर्ड (5-7 दिन)" },
];

const ATELIER_CITIES = [
  { id: "all", label: "सभी शहर (All Cities)" },
  { id: "jaipur", label: "जयपुर (पिंक सिटी)", badge: "हस्तकला" },
  { id: "delhi", label: "दिल्ली (चांदनी चौक)", badge: "मास्टर कट्स" },
  { id: "lucknow", label: "लखनऊ (अवध)", badge: "चिकनकारी" },
  { id: "mumbai", label: "मुंबई (साउथ बॉम्बे)", badge: "बुटीक" },
];

interface FacetedSidebarFiltersProps {
  filters: CatalogFilterState;
  onChange: (updated: CatalogFilterState) => void;
  onReset: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  totalResultsCount: number;
}

export const FacetedSidebarFilters: React.FC<FacetedSidebarFiltersProps> = ({
  filters,
  onChange,
  onReset,
  isOpenMobile,
  onCloseMobile,
  totalResultsCount,
}) => {
  const toggleMaterial = (matId: string) => {
    const exists = filters.selectedMaterials.includes(matId);
    const updated = exists
      ? filters.selectedMaterials.filter((m) => m !== matId)
      : [...filters.selectedMaterials, matId];
    onChange({ ...filters, selectedMaterials: updated });
  };

  const content = (
    <div className="space-y-6">
      
      {/* 1. Header & Quick Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-stone-200">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-amber-600" />
          <h3 className="font-extrabold text-sm text-slate-900 tracking-tight">
            फ़िल्टर व रिफाइन
          </h3>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800 transition-colors"
          title="सभी फ़िल्टर हटाएं"
        >
          <RotateCcw className="w-3 h-3" />
          <span>रीसेट करें</span>
        </button>
      </div>

      {/* 2. Stitching Combo Toggle Feature */}
      <div className="p-3.5 bg-gradient-to-r from-amber-50 to-orange-50/60 border border-amber-200 rounded-2xl">
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.stitchingComboOnly}
            onChange={(e) =>
              onChange({ ...filters, stitchingComboOnly: e.target.checked })
            }
            className="w-4 h-4 mt-0.5 text-amber-600 rounded-sm border-stone-300 focus:ring-amber-500"
          />
          <div className="flex-1">
            <span className="flex items-center gap-1.5 text-xs font-bold text-amber-950">
              <Scissors className="w-3.5 h-3.5 text-amber-600" />
              <span>सिर्फ सिलाई कॉम्बो उपलब्ध</span>
            </span>
            <p className="text-[11px] text-amber-800/80 mt-0.5 leading-tight">
              वे कपड़े जिनमें मास्टरजी सिलाई और मैचिंग अस्तर बंडल उपलब्ध है (फ्लैट ₹400 छूट)।
            </p>
          </div>
        </label>
      </div>

      {/* 3. Garment Category */}
      <div className="space-y-2.5">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          परिधान श्रेणी
        </h4>
        <div className="space-y-1">
          {CATEGORIES.map((cat) => {
            const isSelected = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onChange({ ...filters, category: cat.id })}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-medium transition-colors text-left ${
                  isSelected
                    ? "bg-amber-100/70 text-amber-900 font-bold border border-amber-300"
                    : "text-slate-700 hover:bg-stone-100 hover:text-slate-900"
                }`}
              >
                <span>{cat.label}</span>
                <span className="text-[10px] text-slate-400">({cat.count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Fabric Material Pills */}
      <div className="space-y-2.5 pt-3 border-t border-stone-100">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
          <span>कपड़ा मटेरियल</span>
          {filters.selectedMaterials.length > 0 && (
            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-md">
              {filters.selectedMaterials.length} चुने गए
            </span>
          )}
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {FABRIC_MATERIALS.map((mat) => {
            const isSelected = filters.selectedMaterials.includes(mat.id);
            return (
              <button
                key={mat.id}
                onClick={() => toggleMaterial(mat.id)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                  isSelected
                    ? "bg-amber-600 text-white border-amber-600 font-bold shadow-2xs"
                    : "bg-white text-slate-700 border-stone-200 hover:border-amber-300 hover:bg-amber-50/50"
                }`}
              >
                {isSelected && <Check className="w-3 h-3" />}
                <span>{mat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Price Band Filter */}
      <div className="space-y-2.5 pt-3 border-t border-stone-100">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          कीमत का दायरा
        </h4>
        <div className="space-y-1">
          {PRICE_BANDS.map((p) => {
            const isSelected = filters.priceBand === p.id;
            return (
              <label
                key={p.id}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-amber-50 text-amber-900 font-bold"
                    : "text-slate-700 hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="priceBand"
                    checked={isSelected}
                    onChange={() => onChange({ ...filters, priceBand: p.id })}
                    className="w-3.5 h-3.5 text-amber-600 border-stone-300 focus:ring-amber-500"
                  />
                  <span>{p.label}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 6. Masterji Atelier City */}
      <div className="space-y-2.5 pt-3 border-t border-stone-100">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-amber-600" />
          <span>कारीगर का शहर</span>
        </h4>
        <div className="space-y-1">
          {ATELIER_CITIES.map((city) => {
            const isSelected = filters.selectedCity === city.id;
            return (
              <button
                key={city.id}
                onClick={() => onChange({ ...filters, selectedCity: city.id })}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs transition-colors text-left ${
                  isSelected
                    ? "bg-amber-100/70 text-amber-900 font-bold border border-amber-300"
                    : "text-slate-700 hover:bg-stone-100"
                }`}
              >
                <span>{city.label}</span>
                {city.badge && (
                  <span className="text-[10px] font-semibold text-slate-500 bg-stone-100 px-1.5 py-0.5 rounded-md">
                    {city.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 7. Turnaround & Delivery Speed */}
      <div className="space-y-2.5 pt-3 border-t border-stone-100">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <span>डिलीवरी व सिलाई गति</span>
        </h4>
        <div className="space-y-1">
          {DELIVERY_SPEEDS.map((speed) => {
            const isSelected = filters.deliverySpeed === speed.id;
            return (
              <button
                key={speed.id}
                onClick={() => onChange({ ...filters, deliverySpeed: speed.id })}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs transition-colors text-left ${
                  isSelected
                    ? "bg-amber-100/70 text-amber-900 font-bold border border-amber-300"
                    : "text-slate-700 hover:bg-stone-100"
                }`}
              >
                <span>{speed.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 8. Minimum Customer Rating */}
      <div className="space-y-2.5 pt-3 border-t border-stone-100">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          कस्टमर रेटिंग
        </h4>
        <div className="flex gap-2">
          {[
            { val: 0, label: "सभी" },
            { val: 4.0, label: "4.0★ +" },
            { val: 4.5, label: "4.5★ +" },
          ].map((r) => {
            const isSelected = filters.minRating === r.val;
            return (
              <button
                key={r.val}
                onClick={() => onChange({ ...filters, minRating: r.val })}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  isSelected
                    ? "bg-amber-600 text-white border-amber-600 shadow-2xs"
                    : "bg-white text-slate-700 border-stone-200 hover:border-amber-300"
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed 280px Left Panel) */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-28 bg-white border border-stone-200/90 rounded-3xl p-5 shadow-xs">
          {content}
        </div>
      </aside>

      {/* Mobile Drawer (Bottom-sheet) */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs animate-fadeIn"
            onClick={onCloseMobile}
          />
          <div className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-white rounded-t-3xl shadow-2xl flex flex-col animate-slideUp">
            
            {/* Drawer Header */}
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-base text-slate-900">
                  फ़िल्टर व रिफाइन
                </h3>
                <p className="text-xs text-slate-500">
                  {totalResultsCount} वस्त्र व कारीगर उपलब्ध
                </p>
              </div>
              <button
                onClick={onCloseMobile}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {content}
            </div>

            {/* Drawer Bottom Actions */}
            <div className="p-4 border-t border-stone-200 bg-stone-50 flex gap-3">
              <button
                onClick={onReset}
                className="flex-1 py-3 text-xs font-bold text-slate-700 bg-white border border-stone-200 rounded-2xl hover:bg-stone-100"
              >
                रीसेट करें
              </button>
              <button
                onClick={onCloseMobile}
                className="flex-1 py-3 text-xs font-bold text-white bg-amber-600 rounded-2xl hover:bg-amber-700 shadow-md shadow-amber-600/20"
              >
                लागू करें ({totalResultsCount})
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

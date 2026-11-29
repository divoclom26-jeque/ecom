"use client";

import React from "react";
import {
  Sparkles,
  Scissors,
  Layers,
  Shirt,
  Tag,
  Users,
  Compass,
} from "lucide-react";

export interface CategoryRibbonItem {
  id: string;
  label: string;
  subLabel?: string;
  iconName: string;
  badge?: string;
}

export const CATEGORY_RIBBON_ITEMS: CategoryRibbonItem[] = [
  { id: "all", label: "ऑल कैटलॉग", subLabel: "संपूर्ण कलेक्शन", iconName: "Compass" },
  { id: "unstitched-suits", label: "अनस्टिच्ड सूट्स", subLabel: "चंदेरी व कॉटन", iconName: "Layers", badge: "ट्रेंडिंग" },
  { id: "sarees-blouses", label: "साड़ियां व ब्लाउज", subLabel: "बनारसी व पैडेड", iconName: "Sparkles" },
  { id: "mens-suiting", label: "मेंस सूटिंग-शर्टिंग", subLabel: "रेमंड व लिनेन क्लब", iconName: "Shirt" },
  { id: "fabrics-by-meter", label: "थान फैब्रिक मीटर", subLabel: "प्योर कॉटन व सिल्क", iconName: "Layers" },
  { id: "tailoring-services", label: "सिर्फ सिलाई सेवाएं", subLabel: "ब्लाउज, सूट, कुर्ता", iconName: "Scissors", badge: "डोरस्टेप" },
  { id: "masterji-directory", label: "टॉप कारीगर डायरेक्टरी", subLabel: "वेरिफाइड मास्टरजी", iconName: "Users" },
  { id: "special-offers", label: "सिलाई कॉम्बो ऑफर", subLabel: "कपड़ा + सिलाई बचत", iconName: "Tag", badge: "फ्लैट ₹400 छूट" },
];

interface CategoryRibbonBarProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryRibbonBar: React.FC<CategoryRibbonBarProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <nav aria-label="Category Ribbon" className="w-full bg-amber-50/40 border-b border-stone-200/90 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 py-2 overflow-x-auto no-scrollbar scroll-smooth">
          {CATEGORY_RIBBON_ITEMS.map((item) => {
            const isActive = activeCategory === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectCategory(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 shrink-0 ${
                  isActive
                    ? "bg-amber-600 text-white shadow-sm shadow-amber-600/20 scale-[1.02]"
                    : "bg-white text-slate-700 hover:text-amber-700 hover:bg-amber-50 border border-stone-200/80 hover:border-amber-300"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-black px-1.5 py-0.2 rounded-md ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

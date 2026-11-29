"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  X,
  Scissors,
  CheckCircle2,
  Truck,
  Sparkles,
  ShoppingBag,
  Info,
} from "lucide-react";
import { StitchingServiceItem, Product } from "@ecom/types";
import { useCartStore } from "@/store/useCartStore";

interface CustomStitchModalProps {
  service: StitchingServiceItem | null;
  tailorName: string;
  onClose: () => void;
}

export const CustomStitchModal: React.FC<CustomStitchModalProps> = ({
  service,
  tailorName,
  onClose,
}) => {
  const addItem = useCartStore((state) => state.addItem);

  // Form State
  const [measurementMethod, setMeasurementMethod] = useState<"sample_garment" | "online_custom">(
    "sample_garment"
  );
  const [selectedNeck, setSelectedNeck] = useState<string>("");
  const [selectedSleeve, setSelectedSleeve] = useState<string>("");
  const [includeLining, setIncludeLining] = useState(true);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [referencePhoto, setReferencePhoto] = useState("");

  // Online body measurements (in inches)
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [length, setLength] = useState("");
  const [shoulder, setShoulder] = useState("");

  // Confirmation state
  const [added, setAdded] = useState(false);

  if (!service) return null;

  // Defaults if not selected yet
  const activeNeck = selectedNeck || service.neckOptions[0];
  const activeSleeve = selectedSleeve || service.sleeveOptions[0];

  // Price calculations
  const basePrice = service.basePrice;
  const liningCost = includeLining ? service.liningIncludedPrice - service.basePrice : 0;
  const subtotal = basePrice + liningCost;
  const courierFee = subtotal >= 999 ? 0 : 99;
  const totalAmount = subtotal + courierFee;

  const handleConfirmAndAddToCart = () => {
    const tailoredProduct: Product = {
      id: `custom_${service.id}_${Date.now()}`,
      name: `${service.name} (By ${tailorName})`,
      slug: `custom-${service.garmentType}-${Date.now()}`,
      description: `Bespoke custom tailoring. Neck: ${activeNeck}, Sleeve: ${activeSleeve}, Lining: ${
        includeLining ? "Pure Cotton Astar Included" : "Standard"
      }. Measurement Mode: ${
        measurementMethod === "sample_garment"
          ? "Courier Pickup of Best-Fitting Garment"
          : "Custom Online Measurement"
      }. Special Notes: ${specialInstructions || "None"}.`,
      price: totalAmount,
      originalPrice: totalAmount + 250,
      currency: "INR",
      rating: 4.9,
      reviewCount: 84,
      images: [service.image],
      thumbnail: service.image,
      category: "Bespoke Tailoring",
      categorySlug: "custom-tailoring",
      tags: ["Custom Stitched", "Handcrafted", service.garmentType],
      inStock: true,
      stockCount: 50,
      brand: tailorName,
      sku: `TLR-${service.garmentType.toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      attributes: {
        "Master Artisan": tailorName,
        "Measurement Method":
          measurementMethod === "sample_garment"
            ? "Doorstep Pickup of Best-Fitting Garment"
            : `Online Naap (Chest: ${chest || "Standard"}, Waist: ${waist || "Standard"})`,
        "Neckline": activeNeck,
        "Sleeve Style": activeSleeve,
        "Lining (Astar)": includeLining ? "Pure Soft Cotton Lining Included" : "Without Lining",
        "Estimated Stitching Time": `${service.turnaroundDays} Business Days`,
        "Fitting Guarantee": "100% Free 7-Day Doorstep Alteration Warranty",
      },
    };

    addItem(tailoredProduct, 1);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-amber-500/10 via-brand-500/5 to-transparent">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/15 text-amber-700">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                {service.name}
              </h3>
              <p className="text-xs text-slate-500">
                Tailored by <strong className="text-brand-600">{tailorName}</strong> • {service.turnaroundDays} Days Turnaround
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 text-xs text-slate-700">
          {/* Step 1: Measurement Method (The Game Changer) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">1</span>
                <span>Select Your Measurement (नाप) Method</span>
              </h4>
              <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Perfect Fit Guarantee
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Option A: Send Best-Fitting Garment */}
              <div
                onClick={() => setMeasurementMethod("sample_garment")}
                className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                  measurementMethod === "sample_garment"
                    ? "border-amber-600 bg-amber-50/50 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase">
                      Recommended ★
                    </span>
                    <h5 className="font-bold text-slate-900 text-xs mt-1">
                      Send My Best-Fitting Garment
                    </h5>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      Courier picks up your best-fitting old garment from home. Masterji copies exact measurements and returns both!
                    </p>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 ${
                      measurementMethod === "sample_garment"
                        ? "border-amber-600 bg-amber-600"
                        : "border-slate-300"
                    }`}
                  >
                    {measurementMethod === "sample_garment" && (
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </div>
                </div>
              </div>

              {/* Option B: Enter Custom Online Measurements */}
              <div
                onClick={() => setMeasurementMethod("online_custom")}
                className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                  measurementMethod === "online_custom"
                    ? "border-brand-600 bg-brand-50/50 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase">
                      Self-Measure
                    </span>
                    <h5 className="font-bold text-slate-900 text-xs mt-1">
                      Enter Measurements (इंच में)
                    </h5>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      Enter your body measurements or standard size using our guided tape measurements form.
                    </p>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 ${
                      measurementMethod === "online_custom"
                        ? "border-brand-600 bg-brand-600"
                        : "border-slate-300"
                    }`}
                  >
                    {measurementMethod === "online_custom" && (
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* If Self-Measure is chosen, show quick inch inputs */}
            {measurementMethod === "online_custom" && (
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 animate-fadeIn">
                <p className="font-bold text-slate-800 text-[11px]">Enter measurements in inches (इंच):</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">Chest / सीना</label>
                    <input
                      type="number"
                      placeholder="e.g. 38"
                      value={chest}
                      onChange={(e) => setChest(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg p-1.5 text-xs text-center font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">Waist / कमर</label>
                    <input
                      type="number"
                      placeholder="e.g. 32"
                      value={waist}
                      onChange={(e) => setWaist(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg p-1.5 text-xs text-center font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">Shoulder / तीरा</label>
                    <input
                      type="number"
                      placeholder="e.g. 15"
                      value={shoulder}
                      onChange={(e) => setShoulder(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg p-1.5 text-xs text-center font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">Length / लंबाई</label>
                    <input
                      type="number"
                      placeholder="e.g. 42"
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg p-1.5 text-xs text-center font-bold"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Custom Design Options */}
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">2</span>
              <span>Design & Style Preferences (गला व आस्तीन)</span>
            </h4>

            {/* Neck Design */}
            <div>
              <label className="font-bold text-slate-800 text-[11px] block mb-1.5">
                Neckline Style (गले का डिज़ाइन):
              </label>
              <div className="flex flex-wrap gap-2">
                {service.neckOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedNeck(opt)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition-all ${
                      activeNeck === opt
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Sleeve Design */}
            <div>
              <label className="font-bold text-slate-800 text-[11px] block mb-1.5">
                Sleeve Length (आस्तीन की लंबाई):
              </label>
              <div className="flex flex-wrap gap-2">
                {service.sleeveOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedSleeve(opt)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition-all ${
                      activeSleeve === opt
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Lining / Astar Checkbox */}
            <div
              onClick={() => setIncludeLining(!includeLining)}
              className="p-3 rounded-2xl bg-amber-50/60 border border-amber-200/80 flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={includeLining}
                  onChange={(e) => setIncludeLining(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500 cursor-pointer"
                />
                <div>
                  <span className="font-bold text-slate-900 block text-xs">
                    Include Premium Soft Cotton Lining (अस्तर)
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Masterji provides breathable pure cotton lining fabric (+₹{service.liningIncludedPrice - service.basePrice})
                  </span>
                </div>
              </div>
              <span className="font-mono font-bold text-amber-800 text-xs">
                +₹{service.liningIncludedPrice - service.basePrice}
              </span>
            </div>

            {/* Photo / Screenshot Upload / Link */}
            <div>
              <label className="font-bold text-slate-800 text-[11px] block mb-1">
                Have a design photo? (Pinterest / Instagram Screenshot):
              </label>
              <input
                type="text"
                placeholder="Paste reference photo link or describe details..."
                value={referencePhoto}
                onChange={(e) => setReferencePhoto(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-brand-500 transition-colors"
              />
            </div>

            {/* Special Instructions */}
            <div>
              <label className="font-bold text-slate-800 text-[11px] block mb-1">
                Special Instructions for Masterji (विशेष निर्देश):
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Add golden dori at back, keep side slits slightly higher..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-brand-500 transition-colors"
              />
            </div>
          </div>

          {/* Guarantee Pill */}
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-emerald-800 text-xs">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <span className="font-bold block">100% Perfect Fit & Free Alteration Guarantee</span>
              <span className="text-[11px] text-emerald-700">
                If the fit has even a minor issue, Masterji provides free doorstep alteration within 7 days.
              </span>
            </div>
          </div>
        </div>

        {/* Footer: Price Breakdown & Action */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-baseline gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold uppercase">Total Custom Stitching</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-black text-slate-900 font-mono">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
                {courierFee === 0 ? (
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded">
                    FREE 2-Way Pickup
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-400">+ ₹99 2-Way Pickup</span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleConfirmAndAddToCart}
            className={`w-full sm:w-auto px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 ${
              added ? "bg-emerald-600 text-white" : "bg-slate-900 hover:bg-brand-600 text-white"
            }`}
          >
            {added ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Custom Stitching Added to Cart!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Confirm & Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

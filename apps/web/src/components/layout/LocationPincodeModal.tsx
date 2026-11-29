"use client";

import React, { useState } from "react";
import { MapPin, X, Check, Clock, Sparkles } from "lucide-react";

export interface DeliveryLocation {
  city: string;
  pincode: string;
  state: string;
  deliveryDays: string;
}

const POPULAR_LOCATIONS: DeliveryLocation[] = [
  { city: "Jaipur", pincode: "302001", state: "Rajasthan", deliveryDays: "2-3 दिन (लोकल कारीगर हब)" },
  { city: "Delhi NCR", pincode: "110001", state: "Delhi", deliveryDays: "2-3 दिन (चांदनी चौक व साकेत)" },
  { city: "Lucknow", pincode: "226001", state: "Uttar Pradesh", deliveryDays: "3-4 दिन (अवध चिकनकारी)" },
  { city: "Mumbai", pincode: "400001", state: "Maharashtra", deliveryDays: "3-4 दिन (साउथ बॉम्बे बुटीक)" },
  { city: "Bengaluru", pincode: "560001", state: "Karnataka", deliveryDays: "3-5 दिन (मैसूर सिल्क रूट)" },
];

interface LocationPincodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLocation: DeliveryLocation;
  onSelectLocation: (loc: DeliveryLocation) => void;
}

export const LocationPincodeModal: React.FC<LocationPincodeModalProps> = ({
  isOpen,
  onClose,
  currentLocation,
  onSelectLocation,
}) => {
  const [inputPincode, setInputPincode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputPincode.trim();
    if (!/^\d{6}$/.test(clean)) {
      setErrorMsg("कृपया मान्य 6-अंकों का भारतीय पिनकोड दर्ज करें");
      return;
    }

    // Auto-detect city from first 2 digits
    let detectedCity = "Jaipur";
    let detectedState = "Rajasthan";
    const prefix = clean.substring(0, 2);

    if (prefix === "11" || prefix === "12" || prefix === "20") {
      detectedCity = "Delhi NCR";
      detectedState = "Delhi";
    } else if (prefix === "22" || prefix === "20" || prefix === "24") {
      detectedCity = "Lucknow";
      detectedState = "Uttar Pradesh";
    } else if (prefix === "40" || prefix === "41") {
      detectedCity = "Mumbai";
      detectedState = "Maharashtra";
    } else if (prefix === "56" || prefix === "57") {
      detectedCity = "Bengaluru";
      detectedState = "Karnataka";
    } else if (prefix === "30" || prefix === "31" || prefix === "32") {
      detectedCity = "Jaipur";
      detectedState = "Rajasthan";
    }

    onSelectLocation({
      city: detectedCity,
      pincode: clean,
      state: detectedState,
      deliveryDays: "2-4 दिन (डोरस्टेप पिकअप उपलब्ध)",
    });
    setErrorMsg("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white border border-stone-200 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between bg-gradient-to-r from-amber-50/50 to-stone-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-md shadow-amber-600/20">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                डिलीवरी लोकेशन चुनें
              </h3>
              <p className="text-xs text-slate-500">
                सटीक सिलाई डिलीवरी समय व नजदीकी कारीगर देखने के लिए
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Custom Pincode Input */}
          <form onSubmit={handlePincodeSubmit} className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              6-अंकों का पिनकोड दर्ज करें
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={inputPincode}
                onChange={(e) => {
                  setInputPincode(e.target.value.replace(/\D/g, ""));
                  setErrorMsg("");
                }}
                placeholder="उदा. 302001 या 110001"
                className="flex-1 px-4 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:border-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-500/10 font-mono tracking-widest text-slate-900"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 active:scale-95 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-amber-600/20"
              >
                लागू करें
              </button>
            </div>
            {errorMsg && (
              <p className="text-xs text-rose-600 font-medium">{errorMsg}</p>
            )}
          </form>

          {/* Popular Handloom & Atelier Hubs */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>प्रमुख कारीगर व फैब्रिक हब चुनें</span>
            </div>

            <div className="space-y-2">
              {POPULAR_LOCATIONS.map((loc) => {
                const isSelected = currentLocation.pincode === loc.pincode;
                return (
                  <button
                    key={loc.pincode}
                    onClick={() => {
                      onSelectLocation(loc);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? "bg-amber-50/70 border-amber-300 ring-2 ring-amber-500/20 shadow-sm"
                        : "bg-white border-stone-200 hover:border-amber-300 hover:bg-amber-50/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                        isSelected ? "bg-amber-600 text-white" : "bg-stone-100 text-slate-600"
                      }`}>
                        {loc.city.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{loc.city}</span>
                          <span className="text-xs font-mono text-slate-500">({loc.pincode})</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5">
                          <Clock className="w-3 h-3 text-amber-600" />
                          <span>{loc.deliveryDays}</span>
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guarantee Footer */}
          <div className="p-3 bg-amber-50/60 border border-amber-200/60 rounded-2xl flex items-center gap-2.5 text-xs text-amber-900">
            <span className="text-base">🚚</span>
            <span>
              <strong>100% फ्री नाप पिकअप:</strong> आपके शहर में हमारे मास्टरजी प्रतिनिधि आपके दरवाजे से नाप का कपड़ा पिकअप करेंगे।
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};

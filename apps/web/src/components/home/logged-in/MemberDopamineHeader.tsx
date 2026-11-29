"use client";

import React from "react";
import Image from "next/image";
import { AuthUser } from "@/services/client/auth.client";
import { ShieldCheck, Truck, RefreshCw, Sparkles, Wallet, Clock } from "lucide-react";

interface MemberDopamineHeaderProps {
  user: AuthUser;
}

export const MemberDopamineHeader: React.FC<MemberDopamineHeaderProps> = ({ user }) => {
  const firstName = user.name ? user.name.split(" ")[0] : "सदस्य";

  return (
    <div className="bg-gradient-to-r from-amber-50/90 via-white to-amber-50/60 border-b border-amber-200/80 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Left: User Avatar & Personal Salutation */}
        <div className="flex items-center gap-3.5">
          <div className="relative">
            {user.avatar ? (
              <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-amber-300 shadow-sm relative">
                <Image
                  src={user.avatar}
                  alt={user.name || "User"}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white font-bold text-lg flex items-center justify-center shadow-sm">
                {firstName.charAt(0).toUpperCase()}
              </div>
            )}
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-xs" title="Verified Member" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                नमस्ते, {firstName} जी!
              </h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                <Sparkles className="w-3 h-3 text-amber-600" />
                <span>रॉयल क्लब VIP</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              आपका साइज़ प्रोफ़ाइल रेडी है • डोरस्टेप पिकअप व डिलीवरी अनलॉक है
            </p>
          </div>
        </div>

        {/* Center/Right: Wallet Incentive & Active Perks */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Active Wallet Credit Pill (Endowment Effect) */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-amber-300 shadow-xs">
            <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-slate-500 uppercase">सिलाई क्रेडिट</span>
                <span className="text-[10px] font-semibold text-rose-600 flex items-center gap-0.5">
                  <Clock className="w-2.5 h-2.5" /> 48h बाकी
                </span>
              </div>
              <span className="text-sm font-black text-amber-700 font-mono tabular-nums leading-none block">
                ₹250 सक्रिय
              </span>
            </div>
          </div>

          {/* Quick Perks Badges */}
          <div className="hidden lg:flex items-center gap-2 text-[11px] font-medium text-slate-700">
            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/90 border border-stone-200 shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 100% फिट गारंटी
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/90 border border-stone-200 shadow-2xs">
              <Truck className="w-3.5 h-3.5 text-amber-600" /> फ्री डोरस्टेप पिकअप
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/90 border border-stone-200 shadow-2xs">
              <RefreshCw className="w-3.5 h-3.5 text-emerald-600" /> 7-दिन फ्री अल्टरेशन
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

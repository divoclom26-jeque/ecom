"use client";

import React from "react";
import Image from "next/image";
import { Scissors, Clock, Sparkles } from "lucide-react";
import { StitchingServiceItem } from "@ecom/types";

interface StitchingServiceCardProps {
  service: StitchingServiceItem;
  onCustomize: (service: StitchingServiceItem) => void;
}

export const StitchingServiceCard: React.FC<StitchingServiceCardProps> = ({
  service,
  onCustomize,
}) => {
  return (
    <div className="flex flex-col bg-white rounded-3xl border border-slate-200/80 hover:border-amber-300 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      {/* Image */}
      <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-amber-800 border border-amber-200/90 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
          <Sparkles className="w-3 h-3" />
          <span>Handcrafted Tailoring</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-1">
            {service.name}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {service.description}
          </p>

          <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium pt-1">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-500" /> Stitched in {service.turnaroundDays} Days
            </span>
            <span>•</span>
            <span className="text-emerald-600 font-semibold">Free 7-Day Alteration</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Stitching Fee</span>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-extrabold text-slate-900 font-mono">
                ₹{service.basePrice.toLocaleString("en-IN")}
              </span>
              <span className="text-[10px] text-slate-400">
                (with Astar ₹{service.liningIncludedPrice.toLocaleString("en-IN")})
              </span>
            </div>
          </div>

          <button
            onClick={() => onCustomize(service)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>Customize</span>
          </button>
        </div>
      </div>
    </div>
  );
};

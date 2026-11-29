"use client";

import React from "react";
import Image from "next/image";
import { Star, ShieldCheck, Scissors, Clock, Truck, MapPin } from "lucide-react";
import { TailorProfile } from "@ecom/types";

interface TailorCardProps {
  tailor: TailorProfile;
  onBookService: (tailor: TailorProfile) => void;
}

export const TailorCard: React.FC<TailorCardProps> = ({ tailor, onBookService }) => {
  return (
    <div className="group relative flex flex-col bg-white rounded-3xl border border-slate-200/80 hover:border-amber-300 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      {/* Shop Image Banner with Overlay */}
      <div className="relative w-full h-44 bg-slate-100 overflow-hidden">
        <Image
          src={tailor.shopImages[0] || tailor.avatar}
          alt={tailor.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

        {/* City Badge & Verified */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-slate-900 text-[10px] font-bold flex items-center gap-1 shadow-xs border border-stone-200/80">
            <MapPin className="w-3 h-3 text-amber-600" />
            <span>{tailor.city}</span>
          </span>
          {tailor.isVerified && (
            <span className="px-2 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center gap-1 shadow-sm">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified Master</span>
            </span>
          )}
        </div>

        {/* Masterji Avatar floating at bottom left */}
        <div className="absolute -bottom-2 left-4 flex items-end gap-2.5">
          <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-white bg-slate-200 shadow-md">
            <Image src={tailor.avatar} alt={tailor.masterTailorName} fill className="object-cover" />
          </div>
          <div className="mb-2">
            <span className="text-[11px] font-bold text-white block drop-shadow-sm">
              {tailor.masterTailorName}
            </span>
            <span className="text-[10px] text-amber-300 font-medium block drop-shadow-sm">
              {tailor.experienceYears} Years Crafting
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4 pt-4">
        <div className="space-y-2">
          {/* Shop Title */}
          <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-700 transition-colors leading-snug line-clamp-1">
            {tailor.name}
          </h3>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <span className="truncate">{tailor.locality}</span>
          </p>

          {/* Rating & completed stitches */}
          <div className="flex items-center gap-3 text-xs pt-1">
            <div className="flex items-center text-amber-500 font-bold gap-1 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200/60">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{tailor.rating}</span>
              <span className="text-slate-400 font-normal">({tailor.reviewCount})</span>
            </div>
            <span className="text-slate-500 text-[11px] font-medium">
              {tailor.completedStitches.toLocaleString("en-IN")}+ garments tailored
            </span>
          </div>

          {/* Specializations pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {tailor.specializations.map((spec) => (
              <span
                key={spec}
                className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-semibold"
              >
                {spec}
              </span>
            ))}
          </div>

          {/* Bio snippet */}
          <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed pt-1">
            {tailor.bio}
          </p>
        </div>

        {/* Footer info: Price & Action */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-semibold">Stitching From</span>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-black text-slate-900 font-mono">
                ₹{tailor.startingPrice}
              </span>
              <span className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
                • <Clock className="w-3 h-3 text-slate-400" /> {tailor.turnaroundDays}d delivery
              </span>
            </div>
          </div>

          <button
            onClick={() => onBookService(tailor)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>Book Stitching</span>
          </button>
        </div>
      </div>
    </div>
  );
};

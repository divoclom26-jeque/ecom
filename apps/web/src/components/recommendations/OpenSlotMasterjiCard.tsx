"use client";

import React from "react";
import Image from "next/image";
import {
  Scissors,
  Star,
  Clock,
  ShieldCheck,
  MapPin,
  Calendar,
  AlertCircle,
} from "lucide-react";
import { TailorProfile } from "@ecom/types";
import { MOCK_TAILORS } from "@/data/mockTailors";

interface OpenSlotMasterjiCardProps {
  onSelectTailor: (tailor: TailorProfile) => void;
}

interface TailorCapacitySlot {
  tailor: TailorProfile;
  totalSlots: number;
  bookedSlots: number;
  remainingSlots: number;
  badge: string;
  turnaround: string;
}

const CAPACITY_TAILORS: TailorCapacitySlot[] = [
  {
    tailor: MOCK_TAILORS[0], // Master Jagdish
    totalSlots: 4,
    bookedSlots: 3,
    remainingSlots: 1,
    badge: "🔥 आज केवल 1 स्लॉट बाकी!",
    turnaround: "48 घंटे एक्सप्रेस डिलीवरी",
  },
  {
    tailor: MOCK_TAILORS[2], // Royal Rajputana Boutique
    totalSlots: 6,
    bookedSlots: 4,
    remainingSlots: 2,
    badge: "✨ 2 स्लॉट उपलब्ध",
    turnaround: "3 दिन में घर पर डिलीवरी",
  },
  {
    tailor: MOCK_TAILORS[1], // Master Ramesh Sharma
    totalSlots: 5,
    bookedSlots: 4,
    remainingSlots: 1,
    badge: "⚡ केवल 1 स्लॉट बाकी!",
    turnaround: "72 घंटे टर्नअराउंड",
  },
];

export const OpenSlotMasterjiCard: React.FC<OpenSlotMasterjiCardProps> = ({
  onSelectTailor,
}) => {
  return (
    <section className="bg-white border border-stone-200/90 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-md shadow-amber-600/20">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                कारीगर ओपन स्लॉट मीटर (Live Capacity Slots)
              </h3>
              <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
                सीमित स्लॉट्स
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              गुणवत्ता बनाए रखने के लिए हर मास्टरजी प्रतिदिन केवल 4-6 वस्त्रों की कटिंग करते हैं
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Capacity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {CAPACITY_TAILORS.map((slot) => {
          const t = slot.tailor;
          const percentBooked = Math.round((slot.bookedSlots / slot.totalSlots) * 100);

          return (
            <div
              key={t.id}
              className="bg-stone-50/60 border border-stone-200 rounded-2xl p-5 flex flex-col justify-between hover:border-amber-400 hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              {/* Profile Header */}
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden shrink-0 border-2 border-amber-300 shadow-xs">
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-slate-900">
                          {t.name}
                        </h4>
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      </div>
                      <p className="text-xs text-slate-500 font-medium">
                        {t.experienceYears} वर्ष अनुभव • {t.city}
                      </p>
                      <div className="flex items-center gap-1 text-[11px] font-bold text-amber-900 mt-0.5">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        <span>{t.rating}</span>
                        <span className="text-slate-400 font-normal">({t.reviewCount} सिलाई)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specializations */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {t.specializations.slice(0, 2).map((s) => (
                    <span
                      key={s}
                      className="text-[10px] font-semibold text-slate-700 bg-white border border-stone-200 px-2 py-0.5 rounded-md"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Live Capacity Meter Progress Bar */}
                <div className="mt-4 p-3 bg-amber-50/70 rounded-xl border border-amber-200/70 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-amber-950 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 text-amber-600" />
                      <span>{slot.badge}</span>
                    </span>
                    <span className="font-mono text-slate-600 text-[11px]">
                      {slot.bookedSlots}/{slot.totalSlots} बुक
                    </span>
                  </div>

                  {/* Progress Line */}
                  <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full transition-all"
                      style={{ width: `${percentBooked}%` }}
                    />
                  </div>

                  <div className="flex items-center gap-1 text-[11px] text-slate-600">
                    <Clock className="w-3 h-3 text-amber-700" />
                    <span>{slot.turnaround}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectTailor(t)}
                className="mt-4 w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 active:scale-95 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-600/20"
              >
                <Scissors className="w-3.5 h-3.5" />
                <span>आज का स्लॉट रिज़र्व करें</span>
              </button>

            </div>
          );
        })}
      </div>

    </section>
  );
};

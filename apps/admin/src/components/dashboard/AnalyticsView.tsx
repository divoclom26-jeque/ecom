import React from "react";
import { TrendingUp, PieChart, ShieldCheck, Zap } from "lucide-react";

export const AnalyticsView: React.FC = () => {
  const categories = [
    { name: "Electronics & Computing", revenue: "₹4,85,200", percent: 57, color: "bg-emerald-500" },
    { name: "Acoustics & Audio", revenue: "₹1,89,900", percent: 23, color: "bg-sky-500" },
    { name: "Gaming & Keyboards", revenue: "₹1,02,400", percent: 12, color: "bg-indigo-500" },
    { name: "Fashion & Lifestyle", revenue: "₹65,350", percent: 8, color: "bg-amber-500" },
  ];

  return (
    <div className="space-y-6">
      {/* Category Sales Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-sidebar-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <PieChart className="w-4 h-4 text-emerald-400" />
              <span>Revenue by Department</span>
            </h3>
            <span className="text-xs text-slate-400">Total: ₹8,42,850</span>
          </div>

          <div className="space-y-3">
            {categories.map((c, idx) => (
              <div key={idx} className="space-y-1 text-xs">
                <div className="flex justify-between items-center text-slate-300">
                  <span className="font-semibold">{c.name}</span>
                  <span className="font-mono font-bold text-white">
                    {c.revenue} ({c.percent}%)
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className={`h-2 rounded-full ${c.color}`} style={{ width: `${c.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fulfillment & Scale Metrics */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-sidebar-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-sky-400" />
              <span>Fulfillment & Efficiency</span>
            </h3>
            <span className="text-xs text-emerald-400 font-bold">98.4% SLA</span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-sidebar-border">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                Average Order Value
              </span>
              <span className="text-lg font-bold text-white font-mono mt-1 block">₹6,840</span>
              <span className="text-emerald-400 text-[10px]">+8.2% this quarter</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-sidebar-border">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                Repeat Buyer Rate
              </span>
              <span className="text-lg font-bold text-white font-mono mt-1 block">34.8%</span>
              <span className="text-emerald-400 text-[10px]">+4.1% customer retention</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-sidebar-border">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                Return / Dispute Rate
              </span>
              <span className="text-lg font-bold text-white font-mono mt-1 block">1.2%</span>
              <span className="text-emerald-400 text-[10px]">Industry benchmark &lt; 3%</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-sidebar-border">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                Average Dispatch Time
              </span>
              <span className="text-lg font-bold text-white font-mono mt-1 block">4.2 Hours</span>
              <span className="text-emerald-400 text-[10px]">99% dispatched same day</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

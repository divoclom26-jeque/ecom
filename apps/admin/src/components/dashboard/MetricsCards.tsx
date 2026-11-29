import React from "react";
import { ArrowUpRight, ArrowDownRight, DollarSign, ShoppingCart, Users, AlertTriangle } from "lucide-react";
import { DashboardMetric } from "@/data/mockAdminData";

interface MetricsCardsProps {
  metrics: DashboardMetric[];
}

export const MetricsCards: React.FC<MetricsCardsProps> = ({ metrics }) => {
  const getIcon = (title: string) => {
    if (title.includes("Gross Merchandise")) return DollarSign;
    if (title.includes("Orders")) return ShoppingCart;
    if (title.includes("Buyers")) return Users;
    return AlertTriangle;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, idx) => {
        const Icon = getIcon(metric.title);
        const isAlert = metric.trend === "down";

        return (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-slate-900/70 border border-sidebar-border hover:border-slate-700/80 transition-all flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">{metric.title}</span>
              <div
                className={`p-2 rounded-xl ${
                  isAlert
                    ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-black text-white tracking-tight">{metric.value}</h3>
              <div className="flex items-center gap-1.5 mt-1 text-xs">
                <span
                  className={`flex items-center font-bold ${
                    isAlert ? "text-rose-400" : "text-emerald-400"
                  }`}
                >
                  {isAlert ? (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  )}
                  {metric.change}
                </span>
                <span className="text-slate-500 text-[11px]">{metric.description}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

"use client";

import React from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  TrendingUp,
  Settings,
  ExternalLink,
  ShieldCheck,
  Server,
} from "lucide-react";

export type AdminTab = "dashboard" | "orders" | "inventory" | "customers" | "analytics" | "settings";

interface AdminSidebarProps {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  pendingOrdersCount: number;
  lowStockCount: number;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  onTabChange,
  pendingOrdersCount,
  lowStockCount,
}) => {
  const menuItems = [
    {
      id: "dashboard" as AdminTab,
      label: "Overview",
      icon: LayoutDashboard,
    },
    {
      id: "orders" as AdminTab,
      label: "Order Fulfillment",
      icon: ShoppingBag,
      badge: pendingOrdersCount > 0 ? `${pendingOrdersCount} new` : undefined,
      badgeColor: "bg-amber-100 text-amber-800 border border-amber-200",
    },
    {
      id: "inventory" as AdminTab,
      label: "Catalog & Stock",
      icon: Package,
      badge: lowStockCount > 0 ? `${lowStockCount} alert` : undefined,
      badgeColor: "bg-rose-100 text-rose-800 border border-rose-200",
    },
    {
      id: "customers" as AdminTab,
      label: "Buyer Accounts",
      icon: Users,
    },
    {
      id: "analytics" as AdminTab,
      label: "Revenue Analytics",
      icon: TrendingUp,
    },
    {
      id: "settings" as AdminTab,
      label: "Platform Config",
      icon: Settings,
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 min-h-screen">
      {/* Top Brand */}
      <div>
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-emerald-500/20">
              N
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-1">
                Nova<span className="text-emerald-600">Mart</span>
              </h1>
              <span className="text-[10px] font-semibold tracking-wider uppercase text-slate-500 block -mt-0.5">
                Operations Console
              </span>
            </div>
          </div>
        </div>

        {/* Server & Cluster Info */}
        <div className="mx-4 my-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] space-y-1">
          <div className="flex items-center justify-between text-slate-600">
            <span className="flex items-center gap-1.5">
              <Server className="w-3 h-3 text-emerald-600" /> Ops Node
            </span>
            <span className="font-mono text-emerald-700 font-semibold">:3001</span>
          </div>
          <div className="flex items-center justify-between text-slate-500">
            <span>Storefront Node</span>
            <span className="font-mono text-slate-600">:3000</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1">
          <p className="px-3 pt-2 pb-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Management
          </p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-emerald-600" : "text-slate-500"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info & Live Storefront Link */}
      <div className="p-4 border-t border-slate-200 space-y-3">
        <a
          href="http://localhost:3000"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs text-slate-700 transition-colors group"
        >
          <span className="font-medium">Live Storefront</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
        </a>

        <div className="flex items-center gap-2.5 pt-1">
          <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-700">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-900 truncate">Platform Administrator</p>
            <p className="text-[10px] text-emerald-700 flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3 h-3 inline text-emerald-600" /> Super Admin Access
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

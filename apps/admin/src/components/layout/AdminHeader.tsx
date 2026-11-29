"use client";

import React from "react";
import { Search, Bell, Clock, RefreshCw } from "lucide-react";

interface AdminHeaderProps {
  title: string;
  subtitle: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onRefresh: () => void;
  pendingCount: number;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  title,
  subtitle,
  searchQuery,
  onSearchChange,
  onRefresh,
  pendingCount,
}) => {
  return (
    <header className="h-16 border-b border-sidebar-border bg-sidebar-bg/80 backdrop-blur-md px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
      <div>
        <h2 className="text-base font-bold text-white tracking-tight leading-none">{title}</h2>
        <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative w-64 hidden sm:block">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search orders, SKU, buyers..."
            className="w-full bg-slate-900/90 border border-sidebar-border rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* Sync / Refresh */}
        <button
          onClick={onRefresh}
          className="p-2 rounded-xl bg-slate-900 border border-sidebar-border text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title="Refresh Data"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            className="p-2 rounded-xl bg-slate-900 border border-sidebar-border text-slate-400 hover:text-white hover:bg-slate-800 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {pendingCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-amber-400 absolute top-1.5 right-1.5 animate-pulse" />
            )}
          </button>
        </div>

        {/* Live Timestamp */}
        <div className="hidden lg:flex items-center gap-1.5 text-[11px] text-slate-400 font-mono bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-sidebar-border">
          <Clock className="w-3 h-3 text-emerald-400" />
          <span>Live Operations</span>
        </div>
      </div>
    </header>
  );
};

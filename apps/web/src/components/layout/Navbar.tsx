"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  Search,
  User,
  Heart,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ searchQuery, onSearchChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggleCart, getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      {/* Top micro-banner */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Grand Launch: Free Express Shipping across India on orders over ₹999</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-slate-400 text-xs">
            <span className="flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-emerald-400" /> Fast Delivery
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> 100% Genuine Products
            </span>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-brand-500/20">
                N
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  Nova<span className="text-brand-600">Mart</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 -mt-1">
                  Enterprise
                </span>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden sm:flex flex-1 max-w-lg mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search premium electronics, fashion, lifestyle..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 border border-transparent rounded-full focus:bg-white focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10 transition-all placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Wishlist */}
            <button
              className="p-2 text-slate-600 hover:text-brand-600 rounded-full hover:bg-slate-100 transition-colors relative"
              title="Wishlist (Coming in Phase 2)"
            >
              <Heart className="w-5 h-5" />
            </button>

            {/* Account */}
            <button
              className="p-2 text-slate-600 hover:text-brand-600 rounded-full hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              title="Account"
            >
              <User className="w-5 h-5" />
              <span className="hidden md:inline text-xs font-medium text-slate-700">Account</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={toggleCart}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-900 hover:bg-brand-600 text-white transition-all duration-200 shadow-sm active:scale-95"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="text-xs font-semibold">Cart</span>
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="sm:hidden pb-3">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-100 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Quick Navigation</p>
          <div className="flex flex-col space-y-1">
            <span className="py-2 text-sm font-medium text-slate-800 hover:text-brand-600 cursor-pointer">
              All Categories
            </span>
            <span className="py-2 text-sm font-medium text-slate-800 hover:text-brand-600 cursor-pointer">
              Today&apos;s Deals & Discounts
            </span>
            <span className="py-2 text-sm font-medium text-slate-800 hover:text-brand-600 cursor-pointer">
              Best Sellers
            </span>
            <span className="py-2 text-sm font-medium text-slate-800 hover:text-brand-600 cursor-pointer">
              Customer Support
            </span>
          </div>
        </div>
      )}
    </header>
  );
};

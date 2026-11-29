"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ShoppingBag,
  Search,
  User,
  Heart,
  Menu,
  X,
  LogOut,
  Ruler,
  Package,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { AuthModal } from "@/components/auth/AuthModal";
import { AuthClient, AuthUser } from "@/services/client/auth.client";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ searchQuery, onSearchChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const { toggleCart, getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  // Load current user session on mount
  useEffect(() => {
    AuthClient.getCurrentUser().then((currentUser) => {
      setUser(currentUser);
    });

    // Close dropdown on outside click
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await AuthClient.logout();
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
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
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-amber-500/20">
                  N
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-extrabold tracking-tight text-slate-900">
                    Nova<span className="text-amber-600">Mart</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-600 -mt-1">
                    Custom Tailoring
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
                  placeholder="Search master tailors, designer blouse, bespoke kurta, city..."
                  className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 border border-transparent rounded-full focus:bg-white focus:border-amber-500 focus:outline-none focus:ring-4 focus:ring-amber-500/10 transition-all placeholder:text-slate-400"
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
                className="p-2 text-slate-600 hover:text-amber-600 rounded-full hover:bg-slate-100 transition-colors relative"
                title="Wishlist"
              >
                <Heart className="w-5 h-5" />
              </button>

              {/* User Account / Profile */}
              {user ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-full hover:bg-slate-100 border border-slate-200/80 transition-colors"
                  >
                    {user.avatar ? (
                      <div className="relative w-7 h-7 rounded-full overflow-hidden bg-slate-200">
                        <Image
                          src={user.avatar}
                          alt={user.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-xs">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <span className="hidden md:inline text-xs font-semibold text-slate-800 max-w-[100px] truncate">
                      {user.name}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:inline" />
                  </button>

                  {/* Dropdown Menu */}
                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 animate-fadeIn text-xs">
                      {/* User Header */}
                      <div className="px-4 py-3 border-b border-slate-100">
                        <p className="font-bold text-slate-900 truncate">{user.name}</p>
                        <p className="text-slate-500 text-[11px] truncate">{user.email}</p>
                        <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Google Verified</span>
                        </span>
                      </div>

                      {/* Menu Links */}
                      <div className="py-1">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            alert("नाप पासपोर्ट: आपके सभी सुरक्षित शारीरिक नाप यहाँ सेव हैं।");
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2.5"
                        >
                          <Ruler className="w-4 h-4 text-amber-600" />
                          <span>My Measurement Profiles (नाप पासपोर्ट)</span>
                        </button>

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            alert("सिलाई ऑर्डर्स: आपके सभी एक्टिव व पास्ट सिलाई ऑर्डर्स यहाँ दिखेंगे।");
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2.5"
                        >
                          <Package className="w-4 h-4 text-sky-600" />
                          <span>My Stitching Orders (ऑर्डर ट्रैकिंग)</span>
                        </button>
                      </div>

                      {/* Logout */}
                      <div className="pt-1 border-t border-slate-100">
                        <button
                          onClick={handleLogout}
                          disabled={isLoggingOut}
                          className="w-full text-left px-4 py-2 hover:bg-rose-50 text-rose-600 font-semibold flex items-center gap-2.5"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>{isLoggingOut ? "लॉगआउट हो रहा है..." : "Sign Out (लॉगआउट)"}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="p-2 text-slate-600 hover:text-amber-600 rounded-full hover:bg-slate-100 transition-colors flex items-center gap-1.5"
                  title="Sign In"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden md:inline text-xs font-semibold text-slate-700">
                    Sign In
                  </span>
                </button>
              )}

              {/* Cart Button */}
              <button
                onClick={toggleCart}
                className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-900 hover:bg-amber-600 text-white transition-all duration-200 shadow-sm active:scale-95"
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-amber-500 text-slate-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                      {totalItems}
                    </span>
                  )}
                </div>
                <span className="text-xs font-bold">Cart</span>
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
                placeholder="Search master tailors, suits, blouses..."
                className="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-100 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Quick Navigation</p>
            <div className="flex flex-col space-y-1">
              {!user && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="py-2 text-left text-sm font-bold text-amber-600 hover:text-amber-700 cursor-pointer"
                >
                  Sign In with Google
                </button>
              )}
              <span className="py-2 text-sm font-medium text-slate-800 hover:text-amber-600 cursor-pointer">
                All Master Tailors
              </span>
              <span className="py-2 text-sm font-medium text-slate-800 hover:text-amber-600 cursor-pointer">
                Designer Blouses & Kurtas
              </span>
              <span className="py-2 text-sm font-medium text-slate-800 hover:text-amber-600 cursor-pointer">
                Doorstep Pickup FAQ
              </span>
            </div>
          </div>
        )}
      </header>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />
    </>
  );
};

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
  MapPin,
  Sparkles,
  Wallet,
} from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { AuthModal } from "@/components/auth/AuthModal";
import { AuthClient, AuthUser } from "@/services/client/auth.client";
import { LocationPincodeModal, DeliveryLocation } from "@/components/layout/LocationPincodeModal";
import { CategoryRibbonBar } from "@/components/layout/CategoryRibbonBar";

export interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCategory?: string;
  onSelectCategory?: (category: string) => void;
  showCategoryRibbon?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  activeCategory = "all",
  onSelectCategory,
  showCategoryRibbon = true,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Default Indian location: Jaipur Craft Hub
  const [location, setLocation] = useState<DeliveryLocation>({
    city: "Jaipur",
    pincode: "302001",
    state: "Rajasthan",
    deliveryDays: "2-3 दिन (लोकल कारीगर हब)",
  });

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
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-stone-200 transition-all">
        {/* Tier 1: Main Global Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3 sm:gap-4">
            
            {/* Logo & Mobile Menu Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              
              <a href="/" className="flex items-center gap-2 cursor-pointer select-none">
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
              </a>
            </div>

            {/* Pincode & City Selector Pill (Desktop) */}
            <button
              onClick={() => setLocationModalOpen(true)}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-amber-50/50 hover:bg-amber-100/70 border border-amber-200/80 transition-all text-xs group shrink-0"
              title="डिलीवरी लोकेशन व पिनकोड बदलें"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-600 group-hover:scale-110 transition-transform shrink-0" />
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-slate-500 font-medium leading-none">डिलीवरी लोकेशन</span>
                <span className="text-xs font-bold text-slate-900 group-hover:text-amber-700 leading-tight">
                  {location.city} <span className="font-mono text-slate-500 font-normal">({location.pincode})</span>
                </span>
              </div>
              <ChevronDown className="w-3 h-3 text-slate-400 ml-0.5" />
            </button>

            {/* Smart Search Bar */}
            <div className="hidden sm:flex flex-1 max-w-md lg:max-w-lg mx-2 lg:mx-4">
              <div className="relative w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="सर्च करें: चंदेरी सूट, बनारसी ब्लाउज, रेमंड सूटिंग, या मास्टरजी..."
                  className="w-full pl-10 pr-12 py-2 text-xs sm:text-sm bg-stone-100 border border-transparent rounded-full focus:bg-white focus:border-amber-500 focus:outline-none focus:ring-4 focus:ring-amber-500/10 transition-all placeholder:text-slate-400 text-slate-900"
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange("")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-medium"
                  >
                    हटाएं
                  </button>
                )}
              </div>
            </div>

            {/* Right Action Cluster */}
            <div className="flex items-center gap-1.5 sm:gap-3">
              
              {/* Naap Passport Quick Badge (When Logged In) */}
              {user && (
                <button
                  onClick={() => alert("नाप वॉल्ट: आपका सक्रिय शारीरिक नाप 34B (पैडेड ब्लाउज) और 38 (सूट) सुरक्षित है।")}
                  className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold transition-all shadow-2xs"
                  title="सहेजा गया डिजिटल नाप"
                >
                  <Ruler className="w-3.5 h-3.5 text-amber-600" />
                  <span>नाप: 34B Saved</span>
                </button>
              )}

              {/* Wishlist Button */}
              <button
                className="p-2 text-slate-600 hover:text-amber-600 rounded-full hover:bg-stone-100 transition-colors relative"
                title="मेरी विशलिस्ट"
                onClick={() => alert("विशलिस्ट: आपकी पसंदीदा साड़ियां व सूट यहाँ सेव हैं।")}
              >
                <Heart className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-500"></span>
              </button>

              {/* User Account / Profile */}
              {user ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-full hover:bg-stone-100 border border-stone-200 transition-colors"
                  >
                    {user.avatar ? (
                      <div className="relative w-7 h-7 rounded-full overflow-hidden bg-slate-200 ring-1 ring-amber-500/30">
                        <Image
                          src={user.avatar}
                          alt={user.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs">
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
                    <div className="absolute right-0 mt-2 w-68 bg-white border border-stone-200 rounded-2xl shadow-xl py-2 z-50 animate-fadeIn text-xs">
                      {/* User Header */}
                      <div className="px-4 py-3 border-b border-stone-100 bg-stone-50/50">
                        <p className="font-bold text-slate-900 truncate">{user.name}</p>
                        <p className="text-slate-500 text-[11px] truncate">{user.email}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                            <ShieldCheck className="w-3 h-3" />
                            <span>Google Verified</span>
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-bold border border-amber-200">
                            <Wallet className="w-3 h-3 text-amber-600" />
                            <span>₹250 क्रेडिट</span>
                          </span>
                        </div>
                      </div>

                      {/* Menu Links */}
                      <div className="py-1">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            alert("नाप पासपोर्ट: आपके सभी सुरक्षित शारीरिक नाप यहाँ सेव हैं।");
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-stone-50 text-slate-700 flex items-center gap-2.5 font-medium"
                        >
                          <Ruler className="w-4 h-4 text-amber-600" />
                          <span>डिजिटल नाप पासपोर्ट (Saved Sizes)</span>
                        </button>

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            alert("सिलाई ऑर्डर्स: आपके सभी एक्टिव व पास्ट सिलाई ऑर्डर्स यहाँ दिखेंगे।");
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-stone-50 text-slate-700 flex items-center gap-2.5 font-medium"
                        >
                          <Package className="w-4 h-4 text-sky-600" />
                          <span>सिलाई ऑर्डर्स व ट्रैकिंग</span>
                        </button>

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            setLocationModalOpen(true);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-stone-50 text-slate-700 flex items-center gap-2.5 font-medium"
                        >
                          <MapPin className="w-4 h-4 text-emerald-600" />
                          <span>डिलीवरी लोकेशन बदलें ({location.city})</span>
                        </button>
                      </div>

                      {/* Logout */}
                      <div className="pt-1 border-t border-stone-100">
                        <button
                          onClick={handleLogout}
                          disabled={isLoggingOut}
                          className="w-full text-left px-4 py-2 hover:bg-rose-50 text-rose-600 font-semibold flex items-center gap-2.5"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>{isLoggingOut ? "लॉगआउट हो रहा है..." : "लॉगआउट (Sign Out)"}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="px-3 py-1.5 text-slate-700 hover:text-amber-700 rounded-full hover:bg-stone-100 transition-colors flex items-center gap-1.5 text-xs font-bold border border-stone-200"
                  title="Sign In"
                >
                  <User className="w-4 h-4 text-amber-600" />
                  <span>लॉग इन करें</span>
                </button>
              )}

              {/* Cart Button */}
              <button
                onClick={toggleCart}
                className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-amber-600 hover:bg-amber-700 active:scale-95 text-white transition-all duration-200 shadow-md shadow-amber-600/20"
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-white text-amber-900 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                      {totalItems}
                    </span>
                  )}
                </div>
                <span className="text-xs font-bold">कार्ट</span>
              </button>
            </div>
          </div>

          {/* Mobile Search & Location Row */}
          <div className="sm:hidden pb-3 space-y-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLocationModalOpen(true)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 shrink-0"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>{location.city} ({location.pincode})</span>
              </button>
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="सर्च करें: सूट, ब्लाउज, रेमंड..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-stone-100 border border-transparent rounded-xl focus:bg-white focus:border-amber-500 focus:outline-none text-slate-900"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tier 2: Category & Atelier Navigation Ribbon */}
        {showCategoryRibbon && onSelectCategory && (
          <CategoryRibbonBar
            activeCategory={activeCategory}
            onSelectCategory={onSelectCategory}
          />
        )}
      </header>

      {/* Mobile Sidebar Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-72 bg-white shadow-2xl p-6 flex flex-col justify-between animate-slideRight">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center font-bold">
                    N
                  </div>
                  <span className="font-extrabold text-slate-900 text-lg">NovaMart</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              {/* Delivery Location Pill */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setLocationModalOpen(true);
                }}
                className="w-full flex items-center gap-2.5 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-left"
              >
                <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-500 font-medium">डिलीवरी लोकेशन</p>
                  <p className="text-xs font-bold text-slate-900">{location.city} ({location.pincode})</p>
                </div>
              </button>

              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
                  डिपार्टमेंट्स
                </p>
                <button
                  onClick={() => {
                    onSelectCategory?.("unstitched-suits");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:text-amber-600 hover:bg-stone-50 rounded-lg"
                >
                  👗 अनस्टिच्ड सूट्स
                </button>
                <button
                  onClick={() => {
                    onSelectCategory?.("sarees-blouses");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:text-amber-600 hover:bg-stone-50 rounded-lg"
                >
                  ✨ साड़ियां व ब्लाउज
                </button>
                <button
                  onClick={() => {
                    onSelectCategory?.("mens-suiting");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:text-amber-600 hover:bg-stone-50 rounded-lg"
                >
                  👔 मेंस सूटिंग-शर्टिंग
                </button>
                <button
                  onClick={() => {
                    onSelectCategory?.("fabrics-by-meter");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:text-amber-600 hover:bg-stone-50 rounded-lg"
                >
                  🧵 थान फैब्रिक मीटर
                </button>
                <button
                  onClick={() => {
                    onSelectCategory?.("tailoring-services");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:text-amber-600 hover:bg-stone-50 rounded-lg"
                >
                  ✂️ सिलाई सेवाएं
                </button>
              </div>
            </div>

            {/* Auth in Mobile Drawer */}
            <div className="pt-4 border-t border-stone-200">
              {user ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3 px-2 py-1">
                    <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xs">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                      <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="w-full py-2 bg-rose-50 text-rose-600 rounded-xl text-xs font-bold hover:bg-rose-100 transition-colors"
                  >
                    {isLoggingOut ? "लॉगआउट हो रहा है..." : "लॉगआउट"}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="w-full py-2.5 bg-amber-600 text-white rounded-xl text-xs font-bold hover:bg-amber-700 shadow-md shadow-amber-600/20"
                >
                  Google से लॉग इन करें
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Location Pincode Modal */}
      <LocationPincodeModal
        isOpen={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        currentLocation={location}
        onSelectLocation={setLocation}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />
    </>
  );
};

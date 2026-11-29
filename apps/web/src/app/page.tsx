"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Scissors,
  ArrowRight,
  Filter,
  CheckCircle2,
  Truck,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  MapPin,
  Star,
  Clock,
  Layers,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TailorCard } from "@/components/tailor/TailorCard";
import { StitchingServiceCard } from "@/components/tailor/StitchingServiceCard";
import { CustomStitchModal } from "@/components/tailor/CustomStitchModal";
import { MOCK_TAILORS, MOCK_STITCHING_SERVICES } from "@/data/mockTailors";
import { TailorProfile, StitchingServiceItem } from "@ecom/types";

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [selectedSpec, setSelectedSpec] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"tailors" | "services">("tailors");

  // Selected for Custom Stitching Modal
  const [bookingService, setBookingService] = useState<StitchingServiceItem | null>(null);
  const [bookingTailorName, setBookingTailorName] = useState<string>("");

  const cities = ["all", "Jaipur", "Delhi", "Lucknow", "Mumbai"];
  const specializations = [
    "all",
    "Ladies Boutique",
    "Gents Suiting",
    "Bridal & Festive",
    "Kurta Specialist",
    "Alteration & Fitting",
  ];

  // Filter tailors
  const filteredTailors = useMemo(() => {
    return MOCK_TAILORS.filter((t) => {
      const matchesCity = selectedCity === "all" || t.city.toLowerCase() === selectedCity.toLowerCase();
      const matchesSpec =
        selectedSpec === "all" || t.specializations.some((s) => s.toLowerCase() === selectedSpec.toLowerCase());
      const matchesSearch =
        searchQuery === "" ||
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.masterTailorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.city.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCity && matchesSpec && matchesSearch;
    });
  }, [selectedCity, selectedSpec, searchQuery]);

  // Handle open booking from tailor card
  const handleOpenTailorBooking = (tailor: TailorProfile) => {
    const defaultService = MOCK_STITCHING_SERVICES.find((s) => s.tailorId === tailor.id) || MOCK_STITCHING_SERVICES[0];
    setBookingService(defaultService);
    setBookingTailorName(tailor.masterTailorName);
  };

  const handleOpenServiceCustomize = (service: StitchingServiceItem) => {
    const tailor = MOCK_TAILORS.find((t) => t.id === service.tailorId) || MOCK_TAILORS[0];
    setBookingService(service);
    setBookingTailorName(tailor.masterTailorName);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white py-16 sm:py-24">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-amber-500/10 blur-3xl pointer-events-none rounded-full" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Hero Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/80 text-xs font-semibold text-amber-300">
                  <Scissors className="w-3.5 h-3.5 text-amber-400" />
                  <span>Connecting India&apos;s Master Tailors & Bespoke Boutiques</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                  Bespoke Custom Stitching, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-amber-400">
                    Crafted by Local Masterjis.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed">
                  Discover verified neighborhood tailors and master artisans. Custom designer blouses, bespoke suits, and festive kurtas with 100% perfect fit guarantee and doorstep garment pickup.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#tailors-section"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm transition-all shadow-lg shadow-amber-600/25 active:scale-95"
                  >
                    <span>Find Masterji Near You</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Doorstep Pickup & Delivery
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 7-Day Free Alteration
                    </span>
                  </div>
                </div>

                {/* 4 Pillars of Tailoring Value */}
                <div className="pt-6 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center gap-2.5">
                    <Truck className="w-4 h-4 text-amber-400" />
                    <div>
                      <p className="text-white font-bold">Send Old Cloth</p>
                      <p className="text-[10px] text-slate-400">Exact Naap Copied</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center gap-2.5">
                    <Scissors className="w-4 h-4 text-sky-400" />
                    <div>
                      <p className="text-white font-bold">Custom Design</p>
                      <p className="text-[10px] text-slate-400">Neck, Sleeve & Lining</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center gap-2.5">
                    <RefreshCw className="w-4 h-4 text-emerald-400" />
                    <div>
                      <p className="text-white font-bold">Free Alterations</p>
                      <p className="text-[10px] text-slate-400">100% Fit Guarantee</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-indigo-400" />
                    <div>
                      <p className="text-white font-bold">Verified Masters</p>
                      <p className="text-[10px] text-slate-400">15+ Yrs Craftsmanship</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Featured Masterji Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-sm sm:max-w-md bg-gradient-to-b from-slate-800/80 to-slate-900/90 p-5 rounded-3xl border border-slate-700/80 shadow-2xl backdrop-blur-sm">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-800 mb-4">
                    <Image
                      src={MOCK_TAILORS[0].shopImages[0]}
                      alt="Featured Master Tailor Shop"
                      fill
                      priority
                      className="object-cover object-center"
                    />
                    <div className="absolute top-3 left-3 bg-amber-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase flex items-center gap-1 shadow-sm">
                      <Sparkles className="w-3 h-3" />
                      <span>Featured Masterji</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-amber-400 font-semibold flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {MOCK_TAILORS[0].locality}, {MOCK_TAILORS[0].city}
                      </span>
                      <span className="text-amber-400 font-bold flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {MOCK_TAILORS[0].rating} ({MOCK_TAILORS[0].reviewCount})
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white line-clamp-1">
                      {MOCK_TAILORS[0].name}
                    </h3>
                    <p className="text-xs text-slate-300">
                      Crafted by {MOCK_TAILORS[0].masterTailorName} • {MOCK_TAILORS[0].experienceYears} Years Heritage
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Stitching starts at</span>
                        <span className="text-xl font-black text-white font-mono">
                          ₹{MOCK_TAILORS[0].startingPrice}
                        </span>
                      </div>
                      <button
                        onClick={() => handleOpenTailorBooking(MOCK_TAILORS[0])}
                        className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold transition-all shadow-sm active:scale-95"
                      >
                        Book Masterji
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Discovery & Marketplace Section */}
        <section id="tailors-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Section Heading & View Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Explore Master Tailors & Custom Stitching
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Showing {filteredTailors.length} verified ateliers ready for doorstep fabric pickup
              </p>
            </div>

            {/* View Switcher Tabs */}
            <div className="flex items-center bg-slate-200/80 p-1 rounded-2xl">
              <button
                onClick={() => setActiveTab("tailors")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "tailors"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Verified Masterjis & Boutiques
              </button>
              <button
                onClick={() => setActiveTab("services")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "services"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Custom Stitching Menu
              </button>
            </div>
          </div>

          {/* Filter Pills (City + Specialization) */}
          <div className="space-y-3 mb-8">
            {/* City Selector */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> City:
              </span>
              {cities.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCity(c)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all border ${
                    selectedCity === c
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {c === "all" ? "All Cities (पूरा भारत)" : c}
                </button>
              ))}
            </div>

            {/* Specialization Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
                <Scissors className="w-3.5 h-3.5" /> Craft:
              </span>
              {specializations.map((spec) => (
                <button
                  key={spec}
                  onClick={() => setSelectedSpec(spec)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    selectedSpec === spec
                      ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {spec === "all" ? "All Specialties" : spec}
                </button>
              ))}
            </div>
          </div>

          {/* Active Filter Notice */}
          {(selectedCity !== "all" || selectedSpec !== "all" || searchQuery) && (
            <div className="mb-6 p-3 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between text-xs text-amber-900">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-amber-600" />
                <span>
                  Filtering by:{" "}
                  {selectedCity !== "all" && <strong className="mr-2">City: {selectedCity}</strong>}
                  {selectedSpec !== "all" && <strong className="mr-2">Category: {selectedSpec}</strong>}
                  {searchQuery && <strong>Search: &quot;{searchQuery}&quot;</strong>}
                </span>
              </div>
              <button
                onClick={() => {
                  setSelectedCity("all");
                  setSelectedSpec("all");
                  setSearchQuery("");
                }}
                className="font-bold text-amber-700 hover:underline"
              >
                Reset All
              </button>
            </div>
          )}

          {/* Main Content: Tailors or Services */}
          {activeTab === "tailors" ? (
            filteredTailors.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
                <Scissors className="w-10 h-10 text-slate-400 mx-auto" />
                <p className="text-base font-bold text-slate-800">No master tailors found in this selection</p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try switching cities or selecting &apos;All Cities&apos; to view our verified tailors with nationwide doorstep pickup.
                </p>
                <button
                  onClick={() => {
                    setSelectedCity("all");
                    setSelectedSpec("all");
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
                >
                  Show All Tailors
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredTailors.map((tailor) => (
                  <TailorCard
                    key={tailor.id}
                    tailor={tailor}
                    onBookService={handleOpenTailorBooking}
                  />
                ))}
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {MOCK_STITCHING_SERVICES.map((service) => (
                <StitchingServiceCard
                  key={service.id}
                  service={service}
                  onCustomize={handleOpenServiceCustomize}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Custom Stitching Booking Modal */}
      <CustomStitchModal
        service={bookingService}
        tailorName={bookingTailorName}
        onClose={() => setBookingService(null)}
      />

      <Footer />
    </div>
  );
}

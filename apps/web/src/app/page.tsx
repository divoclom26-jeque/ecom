"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Scissors,
  Filter,
  MapPin,
  Sparkles,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TailorCard } from "@/components/tailor/TailorCard";
import { StitchingServiceCard } from "@/components/tailor/StitchingServiceCard";
import { CustomStitchModal } from "@/components/tailor/CustomStitchModal";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { LiveStyleStudio } from "@/components/home/LiveStyleStudio";
import { PopularCategories } from "@/components/home/PopularCategories";
import { FitGuaranteeBanner } from "@/components/home/FitGuaranteeBanner";
import { TailorPartnerBanner } from "@/components/home/TailorPartnerBanner";
import { LoggedInShoppingFeed } from "@/components/home/logged-in/LoggedInShoppingFeed";
import { TailorProfile, StitchingServiceItem, Product } from "@ecom/types";
import { AuthClient, AuthUser } from "@/services/client/auth.client";
import { TailorClient } from "@/services/client/tailor.client";
import { useCartStore } from "@/store/useCartStore";

export default function HomePage() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [tailors, setTailors] = useState<TailorProfile[]>([]);
  const [services, setServices] = useState<StitchingServiceItem[]>([]);

  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [selectedSpec, setSelectedSpec] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"tailors" | "services">("tailors");

  // Selected for Custom Stitching Modal
  const [bookingService, setBookingService] = useState<StitchingServiceItem | null>(null);
  const [bookingTailorName, setBookingTailorName] = useState<string>("");

  const addItem = useCartStore((state) => state.addItem);

  // Check auth on mount
  useEffect(() => {
    let mounted = true;
    // Load user auth session and real database tailors
    Promise.all([
      AuthClient.getCurrentUser(),
      TailorClient.getTailors(),
    ])
      .then(([user, tailorData]) => {
        if (mounted) {
          setCurrentUser(user);
          setTailors(tailorData.tailors);
          setServices(tailorData.services);
          setAuthLoading(false);
        }
      })
      .catch(() => {
        if (mounted) {
          setCurrentUser(null);
          setAuthLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const cities = ["all", "Jaipur", "Delhi", "Lucknow", "Mumbai"];
  const specializations = [
    "all",
    "Ladies Boutique",
    "Gents Suiting",
    "Bridal & Festive",
    "Kurta Specialist",
    "Alteration & Fitting",
  ];

  // Filter tailors for guest view
  const filteredTailors = useMemo(() => {
    return tailors.filter((t) => {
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
  }, [tailors, selectedCity, selectedSpec, searchQuery]);

  // Handle open booking from tailor card
  const handleOpenTailorBooking = (tailor: TailorProfile) => {
    const defaultService = services.find((s) => s.tailorId === tailor.id) || services[0];
    if (defaultService) {
      setBookingService(defaultService);
      setBookingTailorName(tailor.masterTailorName);
    }
  };

  const handleOpenServiceCustomize = (service: StitchingServiceItem, customTailorName?: string) => {
    const tailor = tailors.find((t) => t.id === service.tailorId) || tailors[0];
    setBookingService(service);
    setBookingTailorName(customTailorName || tailor?.masterTailorName || "Masterji");
  };

  // Quick book triggered from Hero Quick Estimator
  const handleQuickBook = (category: string, city: string) => {
    setSelectedCity(city);
    const matchingService =
      services.find(
        (s) =>
          s.garmentType.toLowerCase().includes(category.toLowerCase()) ||
          s.name.toLowerCase().includes(category.toLowerCase())
      ) || services[0];
    if (matchingService) {
      handleOpenServiceCustomize(matchingService);
    }
  };

  // Trigger from interactive Live Style Studio
  const handleStudioFinish = (config: {
    category: string;
    neckline: string;
    sleeve: string;
    lining: string;
    totalPrice: number;
  }) => {
    const matchingService =
      services.find(
        (s) =>
          s.garmentType.toLowerCase().includes(config.category.toLowerCase()) ||
          s.name.toLowerCase().includes(config.category.toLowerCase())
      ) || services[0];
    if (matchingService) {
      handleOpenServiceCustomize(matchingService);
    }
  };

  // Handle "+ सिलाई जोड़ें" on a fabric product from logged-in feed
  const handleCustomizeFabric = (product: Product) => {
    let matchingService: StitchingServiceItem | undefined;
    if (product.categorySlug === "blouse") {
      matchingService = services.find((s) => s.garmentType === "blouse") || services[0];
    } else if (product.categorySlug === "men") {
      matchingService = services.find((s) => s.garmentType === "trouser" || s.garmentType === "kurta") || services[1];
    } else {
      matchingService = services.find((s) => s.garmentType === "suit") || services[2] || services[0];
    }

    if (matchingService) {
      const defaultTailor = tailors.find((t) => t.id === matchingService!.tailorId) || tailors[0];
      setBookingService({
        ...matchingService,
        name: `${product.name} (Custom Stitching)`,
      });
      setBookingTailorName(defaultTailor?.masterTailorName || "Masterji");
    }
  };

  const scrollToTailors = () => {
    const el = document.getElementById("tailors-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fffdfa]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        showCategoryRibbon={true}
      />

      <main className="flex-1">
        {/* Shimmer skeleton while checking auth session */}
        {authLoading ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6 animate-pulse">
            <div className="h-20 bg-amber-100/50 rounded-2xl w-full" />
            <div className="h-64 bg-stone-100 rounded-3xl w-full" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="h-72 bg-stone-100 rounded-2xl" />
              <div className="h-72 bg-stone-100 rounded-2xl" />
              <div className="h-72 bg-stone-100 rounded-2xl" />
              <div className="h-72 bg-stone-100 rounded-2xl" />
            </div>
          </div>
        ) : currentUser ? (
          /* ============================================================ */
          /* LOGGED-IN EXPERIENCE: High-Density Shopping & Atelier Feed   */
          /* Zero hero pitch, zero repetitive marketing explanations     */
          /* ============================================================ */
          <LoggedInShoppingFeed
            user={currentUser}
            searchQuery={searchQuery}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onAddToCart={(product) => addItem(product, 1)}
            onCustomizeFabric={handleCustomizeFabric}
            onBookTailor={handleOpenTailorBooking}
            onOpenTailorService={handleOpenServiceCustomize}
          />
        ) : (
          /* ============================================================ */
          /* GUEST LANDING EXPERIENCE: Introductory Pitch & Value Props   */
          /* ============================================================ */
          <>
            {/* 1. Hero Section with Quick Estimator & Value Props */}
            <HeroSection
              onQuickBook={handleQuickBook}
              onExploreClick={scrollToTailors}
            />

            {/* 2. How It Works (3 Steps Visual Walkthrough) */}
            <HowItWorksSection />

            {/* 3. Popular Garment Categories */}
            <PopularCategories
              onSelectCategory={(cat) => {
                const el = document.getElementById("tailors-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            />

            {/* 4. Interactive Live Style Studio */}
            <LiveStyleStudio onCustomizeFinish={handleStudioFinish} />

            {/* 5. Main Tailor Discovery & Marketplace Grid */}
            <section id="tailors-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              {/* Section Heading & View Tabs */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-50 text-[11px] font-bold text-amber-800 uppercase tracking-wider mb-2 border border-amber-200">
                    <Sparkles className="w-3 h-3 text-amber-600" />
                    <span>वेरिफाइड कारीगर डायरेक्टरी</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    आपके शहर के टॉप मास्टर टेलर्स और बुटीक
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {filteredTailors.length} वेरिफाइड टेलर्स उपलब्ध हैं जो आपके घर से पुराना नाप पिकअप करेंगे।
                  </p>
                </div>

                {/* View Switcher Tabs */}
                <div className="flex items-center bg-stone-100 p-1 rounded-2xl shrink-0 border border-stone-200">
                  <button
                    onClick={() => setActiveTab("tailors")}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === "tailors"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    मास्टरजी प्रोफाइल ({filteredTailors.length})
                  </button>
                  <button
                    onClick={() => setActiveTab("services")}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === "services"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    सिलाई रेट कार्ड ({services.length})
                  </button>
                </div>
              </div>

              {/* Filter Pills (City + Specialization) */}
              <div className="space-y-3 mb-8">
                {/* City Selector */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> शहर:
                  </span>
                  {cities.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedCity(c)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all border ${
                        selectedCity === c
                          ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {c === "all" ? "सभी शहर (पूरा भारत)" : c}
                    </button>
                  ))}
                </div>

                {/* Specialization Filter */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
                    <Scissors className="w-3.5 h-3.5" /> खासियत:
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
                      {spec === "all" ? "सभी शैलियां (All Styles)" : spec}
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
                      फ़िल्टर लागू:{" "}
                      {selectedCity !== "all" && <strong className="mr-2">शहर: {selectedCity}</strong>}
                      {selectedSpec !== "all" && <strong className="mr-2">विशेषज्ञता: {selectedSpec}</strong>}
                      {searchQuery && <strong>सर्च: &quot;{searchQuery}&quot;</strong>}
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
                    सभी रीसेट करें
                  </button>
                </div>
              )}

              {/* Main Content: Tailors or Services */}
              {activeTab === "tailors" ? (
                filteredTailors.length === 0 ? (
                  <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
                    <Scissors className="w-10 h-10 text-slate-400 mx-auto" />
                    <p className="text-base font-bold text-slate-800">इस फ़िल्टर में कोई मास्टरजी नहीं मिले</p>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      शहर बदलकर देखें या &apos;सभी शहर&apos; चुनें ताकि पूरे देश में डोरस्टेप पिकअप करने वाले मास्टरजी दिखाई दें।
                    </p>
                    <button
                      onClick={() => {
                        setSelectedCity("all");
                        setSelectedSpec("all");
                      }}
                      className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm transition-all"
                    >
                      सभी मास्टरजी देखें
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
                  {services.map((service) => (
                    <StitchingServiceCard
                      key={service.id}
                      service={service}
                      onCustomize={handleOpenServiceCustomize}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 6. Fit Guarantee & Doorstep Alterations Banner */}
            <FitGuaranteeBanner />

            {/* 7. Local Tailor & Boutique Partner Onboarding Banner */}
            <TailorPartnerBanner />
          </>
        )}
      </main>

      {/* Custom Stitching Booking Modal with 4-way Naap Engine */}
      <CustomStitchModal
        service={bookingService}
        tailorName={bookingTailorName}
        onClose={() => setBookingService(null)}
      />

      <Footer />
    </div>
  );
}

"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  Filter,
  CheckCircle2,
  Truck,
  ShieldCheck,
  RefreshCw,
  Lock,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CategoryPills } from "@/components/product/CategoryPills";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductQuickViewModal } from "@/components/product/ProductQuickViewModal";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/data/mockProducts";
import { Product } from "@ecom/types";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Filter products based on category and search query
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.categorySlug === selectedCategory;

      const matchesSearch =
        searchQuery === "" ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white py-16 sm:py-24">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-brand-500/10 blur-3xl pointer-events-none rounded-full" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Hero Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/80 text-xs font-semibold text-brand-300">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Curated Premium Tech & Lifestyle Collections</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                  Elevate Your Lifestyle, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-indigo-300 to-sky-300">
                    Delivered To Your Door.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed">
                  Explore an exclusive selection of studio acoustics, creator laptops, handcrafted apparel, and daily essentials with verified quality and lightning-fast delivery.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#catalog"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all shadow-lg shadow-brand-500/25 active:scale-95"
                  >
                    <span>Explore Catalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Verified Brands
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instant Dispatch
                    </span>
                  </div>
                </div>

                {/* Customer Value Highlights */}
                <div className="pt-6 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center gap-2.5">
                    <Truck className="w-4 h-4 text-sky-400" />
                    <div>
                      <p className="text-white font-bold">Express Delivery</p>
                      <p className="text-[10px] text-slate-400">Dispatch in 24 Hours</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <div>
                      <p className="text-white font-bold">100% Authentic</p>
                      <p className="text-[10px] text-slate-400">Direct Brand Warranty</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center gap-2.5">
                    <RefreshCw className="w-4 h-4 text-amber-400" />
                    <div>
                      <p className="text-white font-bold">7-Day Returns</p>
                      <p className="text-[10px] text-slate-400">Easy & Instant Refund</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60 flex items-center gap-2.5">
                    <Lock className="w-4 h-4 text-indigo-400" />
                    <div>
                      <p className="text-white font-bold">Secure Payments</p>
                      <p className="text-[10px] text-slate-400">256-Bit SSL Encrypted</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Visual Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-sm sm:max-w-md bg-gradient-to-b from-slate-800/80 to-slate-900/90 p-5 rounded-3xl border border-slate-700/80 shadow-2xl backdrop-blur-sm">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-800 mb-4">
                    <Image
                      src={MOCK_PRODUCTS[0].thumbnail}
                      alt="Hero Featured Product"
                      fill
                      priority
                      className="object-cover object-center"
                    />
                    <div className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                      Featured Pick
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-brand-400 font-semibold">{MOCK_PRODUCTS[0].brand}</span>
                      <span className="text-amber-400 font-bold flex items-center gap-1">
                        ★ {MOCK_PRODUCTS[0].rating} ({MOCK_PRODUCTS[0].reviewCount})
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white line-clamp-1">
                      {MOCK_PRODUCTS[0].name}
                    </h3>
                    <div className="flex items-center justify-between pt-2">
                      <div>
                        <span className="text-xl font-black text-white">
                          ₹{MOCK_PRODUCTS[0].price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-xs text-slate-400 line-through ml-2">
                          ₹{MOCK_PRODUCTS[0].originalPrice?.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <button
                        onClick={() => setQuickViewProduct(MOCK_PRODUCTS[0])}
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white text-white hover:text-slate-900 text-xs font-semibold transition-all"
                      >
                        Quick Look
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Catalog Section */}
        <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Section Heading & Category Filter Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Explore Products
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Showing {filteredProducts.length} of {MOCK_PRODUCTS.length} curated products
              </p>
            </div>

            {/* Category Pills */}
            <CategoryPills
              categories={MOCK_CATEGORIES}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>

          {/* Active Search/Filter Tag Alert */}
          {(searchQuery || selectedCategory !== "all") && (
            <div className="mb-6 p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-brand-600" />
                <span>
                  Filtering by:{" "}
                  {selectedCategory !== "all" && (
                    <span className="font-semibold text-slate-900 mr-2">
                      Category: {selectedCategory}
                    </span>
                  )}
                  {searchQuery && (
                    <span className="font-semibold text-slate-900">Search: &quot;{searchQuery}&quot;</span>
                  )}
                </span>
              </div>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="text-brand-600 hover:text-brand-700 font-bold"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
              <p className="text-lg font-bold text-slate-800">No products match your search</p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Try searching with different keywords or switch categories to discover other items.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="mt-2 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold"
              >
                Clear Search & Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Quick View Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      <Footer />
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Product } from "@ecom/types";
import { Plus, AlertTriangle, CheckCircle2, Search } from "lucide-react";
import { AddProductModal } from "./AddProductModal";

interface InventoryManagementProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  searchFilter: string;
}

export const InventoryManagement: React.FC<InventoryManagementProps> = ({
  products,
  onAddProduct,
  searchFilter,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState("");

  const effectiveSearch = searchFilter || localSearch;

  const filteredProducts = products.filter((p) => {
    if (!effectiveSearch) return true;
    const q = effectiveSearch.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      {/* Header action row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Filter catalog by SKU, name..."
            className="w-full bg-slate-900 border border-sidebar-border rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/20 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Catalog Table */}
      <div className="rounded-2xl border border-sidebar-border bg-slate-900/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-sidebar-border bg-slate-900/90 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
                <th className="py-3.5 px-4">Item</th>
                <th className="py-3.5 px-4">SKU</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Stock Units</th>
                <th className="py-3.5 px-4">Health Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sidebar-border text-slate-300">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-500 text-xs">
                    No products found matching &quot;{effectiveSearch}&quot;.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const isLowStock = p.stockCount <= 8;
                  const isOutOfStock = p.stockCount === 0;

                  return (
                    <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-slate-800 shrink-0 border border-sidebar-border">
                            <Image
                              src={p.thumbnail}
                              alt={p.name}
                              fill
                              className="object-cover object-center"
                            />
                          </div>
                          <div>
                            <span className="font-semibold text-white block line-clamp-1">
                              {p.name}
                            </span>
                            <span className="text-[10px] text-slate-400">{p.brand}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-mono text-slate-300 font-semibold">{p.sku}</td>

                      <td className="py-3.5 px-4 text-slate-400">{p.category}</td>

                      <td className="py-3.5 px-4 font-bold text-white font-mono">
                        ₹{p.price.toLocaleString("en-IN")}
                      </td>

                      <td className="py-3.5 px-4 font-bold font-mono text-slate-200">
                        {p.stockCount} units
                      </td>

                      <td className="py-3.5 px-4">
                        {isOutOfStock ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                            <AlertTriangle className="w-3 h-3" />
                            <span>Out of Stock</span>
                          </span>
                        ) : isLowStock ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                            <AlertTriangle className="w-3 h-3" />
                            <span>Low Stock Alert</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Healthy Stock</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddProductModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAddProduct={onAddProduct}
      />
    </div>
  );
};

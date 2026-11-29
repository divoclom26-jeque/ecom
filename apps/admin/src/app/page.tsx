"use client";

import React, { useState } from "react";
import { AdminSidebar, AdminTab } from "@/components/layout/AdminSidebar";
import { AdminHeader } from "@/components/layout/AdminHeader";
import { MetricsCards } from "@/components/dashboard/MetricsCards";
import { OrdersManagement } from "@/components/dashboard/OrdersManagement";
import { InventoryManagement } from "@/components/dashboard/InventoryManagement";
import { AnalyticsView } from "@/components/dashboard/AnalyticsView";
import {
  MOCK_DASHBOARD_METRICS,
  MOCK_ADMIN_ORDERS,
  MOCK_ADMIN_PRODUCTS,
} from "@/data/mockAdminData";
import { Order, OrderStatus, Product } from "@ecom/types";
import { ArrowRight, Package, Users, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [orders, setOrders] = useState<Order[]>(MOCK_ADMIN_ORDERS);
  const [products, setProducts] = useState<Product[]>(MOCK_ADMIN_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const pendingOrdersCount = orders.filter((o) => o.status === "pending" || o.status === "processing").length;
  const lowStockCount = products.filter((p) => p.stockCount <= 8).length;

  const handleUpdateStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus, updatedAt: new Date().toISOString() } : o))
    );
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
  };

  const getTabHeader = () => {
    switch (activeTab) {
      case "dashboard":
        return {
          title: "Executive Overview & Operations",
          subtitle: "Real-time key performance indicators and fulfillment stream",
        };
      case "orders":
        return {
          title: "Order Fulfillment Center",
          subtitle: "Track, inspect, and update active customer orders",
        };
      case "inventory":
        return {
          title: "Master Product Catalog & Inventory",
          subtitle: "Manage SKUs, stock replenishment, and retail pricing",
        };
      case "customers":
        return {
          title: "Buyer Accounts & Cohorts",
          subtitle: "Customer lifetime value, loyalty tiers, and purchase history",
        };
      case "analytics":
        return {
          title: "Commerce & Sales Analytics",
          subtitle: "Category sales split, average order value, and operational SLA",
        };
      case "settings":
        return {
          title: "Platform Configuration",
          subtitle: "Storefront rules, shipping thresholds, and tax policies",
        };
    }
  };

  const headerInfo = getTabHeader();

  return (
    <div className="flex min-h-screen bg-[#090d16] text-slate-100">
      {/* Sidebar */}
      <AdminSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        pendingOrdersCount={pendingOrdersCount}
        lowStockCount={lowStockCount}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          title={headerInfo.title}
          subtitle={headerInfo.subtitle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onRefresh={() => setRefreshKey((k) => k + 1)}
          pendingCount={pendingOrdersCount}
        />

        <main className="p-6 max-w-7xl w-full mx-auto space-y-6 flex-1 overflow-y-auto">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Top 4 Metrics */}
              <MetricsCards metrics={MOCK_DASHBOARD_METRICS} />

              {/* Quick Actions & Low Stock Bar */}
              {lowStockCount > 0 && (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 text-rose-300">
                    <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>
                      <strong className="text-white">{lowStockCount} items</strong> have fallen below
                      minimum safety stock thresholds (≤ 8 units). Restock recommended.
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveTab("inventory")}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold transition-colors shrink-0"
                  >
                    View Low Inventory
                  </button>
                </div>
              )}

              {/* Recent Orders Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">
                      Recent Orders
                    </h3>
                    <p className="text-xs text-slate-400">
                      Live inbound order queue across regions
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab("orders")}
                    className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                  >
                    <span>View All Orders</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <OrdersManagement
                  orders={orders.slice(0, 4)}
                  onUpdateStatus={handleUpdateStatus}
                  searchFilter={searchQuery}
                />
              </div>

              {/* Analytics Preview */}
              <AnalyticsView />
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <OrdersManagement
              orders={orders}
              onUpdateStatus={handleUpdateStatus}
              searchFilter={searchQuery}
            />
          )}

          {/* Catalog / Inventory Tab */}
          {activeTab === "inventory" && (
            <InventoryManagement
              products={products}
              onAddProduct={handleAddProduct}
              searchFilter={searchQuery}
            />
          )}

          {/* Analytics Tab */}
          {activeTab === "analytics" && <AnalyticsView />}

          {/* Customers Tab */}
          {activeTab === "customers" && (
            <div className="p-8 rounded-3xl bg-slate-900/60 border border-sidebar-border text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Buyer Cohort Management</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                4,820 active registered customer profiles tracked. In Phase 3, full user auth and purchase histories connect here.
              </p>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="space-y-4 max-w-2xl">
              <div className="p-6 rounded-3xl bg-slate-900/60 border border-sidebar-border space-y-4">
                <h3 className="text-sm font-bold text-white">Commercial Rules & Logistics</h3>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-center py-2 border-b border-sidebar-border">
                    <div>
                      <p className="font-semibold text-white">Free Shipping Threshold</p>
                      <p className="text-slate-400">Orders above this amount receive free delivery</p>
                    </div>
                    <span className="font-mono font-bold text-emerald-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-sidebar-border">
                      ₹999
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-sidebar-border">
                    <div>
                      <p className="font-semibold text-white">Standard Delivery Fee</p>
                      <p className="text-slate-400">Flat rate applied below free shipping threshold</p>
                    </div>
                    <span className="font-mono font-bold text-slate-200 bg-slate-950 px-3 py-1.5 rounded-lg border border-sidebar-border">
                      ₹99
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-sidebar-border">
                    <div>
                      <p className="font-semibold text-white">Applicable Goods & Services Tax (GST)</p>
                      <p className="text-slate-400">Calculated on taxable subtotal</p>
                    </div>
                    <span className="font-mono font-bold text-slate-200 bg-slate-950 px-3 py-1.5 rounded-lg border border-sidebar-border">
                      18%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

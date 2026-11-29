"use client";

import React, { useState } from "react";
import { AdminSidebar, AdminTab } from "@/components/layout/AdminSidebar";
import { AdminHeader } from "@/components/layout/AdminHeader";
import { MetricsCards } from "@/components/dashboard/MetricsCards";
import { OrdersManagement } from "@/components/dashboard/OrdersManagement";
import { InventoryManagement } from "@/components/dashboard/InventoryManagement";
import { AnalyticsView } from "@/components/dashboard/AnalyticsView";
import { DashboardMetric, Order, OrderStatus, Product } from "@ecom/types";
import { ArrowRight, Package, Users, ShieldAlert, CheckCircle2, Loader2 } from "lucide-react";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [metrics, setMetrics] = useState<DashboardMetric[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Load all dashboard data from real PostgreSQL database
  React.useEffect(() => {
    setIsLoading(true);
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          if (Array.isArray(data.products)) setProducts(data.products);
          if (Array.isArray(data.orders)) setOrders(data.orders);
          if (Array.isArray(data.metrics)) setMetrics(data.metrics);
        }
      })
      .catch((err) => console.error("Error loading database records:", err))
      .finally(() => setIsLoading(false));
  }, [refreshKey]);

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
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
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
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 text-amber-600 animate-spin" />
                  <span className="ml-2 text-sm text-slate-500">Loading live metrics...</span>
                </div>
              ) : (
                <MetricsCards metrics={metrics} />
              )}

              {/* Quick Actions & Low Stock Bar */}
              {lowStockCount > 0 && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 text-rose-800">
                    <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>
                      <strong className="text-rose-950">{lowStockCount} items</strong> have fallen below
                      minimum safety stock thresholds (≤ 8 units). Restock recommended.
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveTab("inventory")}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold transition-colors shrink-0 shadow-xs"
                  >
                    View Low Inventory
                  </button>
                </div>
              )}

              {/* Recent Orders Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      Recent Orders
                    </h3>
                    <p className="text-xs text-slate-500">
                      Live inbound order queue across regions
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab("orders")}
                    className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold flex items-center gap-1"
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
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-100">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Buyer Cohort Management</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Active registered customer profiles tracked. Full buyer cohort analytics, purchase histories, and loyalty tier management coming soon.
              </p>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="space-y-4 max-w-2xl">
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900">Commercial Rules & Logistics</h3>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <div>
                      <p className="font-semibold text-slate-900">Free Shipping Threshold</p>
                      <p className="text-slate-500">Orders above this amount receive free delivery</p>
                    </div>
                    <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                      ₹999
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <div>
                      <p className="font-semibold text-slate-900">Standard Delivery Fee</p>
                      <p className="text-slate-500">Flat rate applied below free shipping threshold</p>
                    </div>
                    <span className="font-mono font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                      ₹99
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <div>
                      <p className="font-semibold text-slate-900">Applicable Goods & Services Tax (GST)</p>
                      <p className="text-slate-500">Calculated on taxable subtotal</p>
                    </div>
                    <span className="font-mono font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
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

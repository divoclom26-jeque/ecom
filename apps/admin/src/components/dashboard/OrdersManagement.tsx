"use client";

import React, { useState } from "react";
import { Order, OrderStatus } from "@ecom/types";
import { CheckCircle2, Clock, Truck, Package, XCircle, ArrowRight } from "lucide-react";

interface OrdersManagementProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, newStatus: OrderStatus) => void;
  searchFilter: string;
}

export const OrdersManagement: React.FC<OrdersManagementProps> = ({
  orders,
  onUpdateStatus,
  searchFilter,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    const matchesSearch =
      searchFilter === "" ||
      order.orderNumber.toLowerCase().includes(searchFilter.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchFilter.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return {
          label: "Payment Pending",
          color: "bg-amber-500/15 text-amber-400 border-amber-500/30",
          icon: Clock,
        };
      case "processing":
        return {
          label: "Processing / Packaging",
          color: "bg-sky-500/15 text-sky-400 border-sky-500/30",
          icon: Package,
        };
      case "shipped":
        return {
          label: "In Transit / Shipped",
          color: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
          icon: Truck,
        };
      case "delivered":
        return {
          label: "Delivered",
          color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
          icon: CheckCircle2,
        };
      case "cancelled":
        return {
          label: "Cancelled",
          color: "bg-rose-500/15 text-rose-400 border-rose-500/30",
          icon: XCircle,
        };
      default:
        return {
          label: status,
          color: "bg-slate-700/30 text-slate-400 border-slate-700",
          icon: Clock,
        };
    }
  };

  const getNextAction = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return { next: "processing" as OrderStatus, label: "Confirm & Pack" };
      case "processing":
        return { next: "shipped" as OrderStatus, label: "Dispatch / Ship" };
      case "shipped":
        return { next: "delivered" as OrderStatus, label: "Mark Delivered" };
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {["all", "pending", "processing", "shipped", "delivered"].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all border ${
              statusFilter === st
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                : "bg-slate-900/60 text-slate-400 border-sidebar-border hover:text-white"
            }`}
          >
            {st === "all" ? "All Orders" : st}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="rounded-2xl border border-sidebar-border bg-slate-900/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-sidebar-border bg-slate-900/90 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
                <th className="py-3.5 px-4">Order ID</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Items</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Fulfillment Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sidebar-border text-slate-300">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-500 text-xs">
                    No orders matching the current filter.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const badge = getStatusBadge(order.status);
                  const Icon = badge.icon;
                  const nextAction = getNextAction(order.status);

                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-slate-800/40 transition-colors cursor-pointer"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <td className="py-3.5 px-4 font-mono font-bold text-white">
                        {order.orderNumber}
                        <span className="block text-[10px] text-slate-500 font-normal">
                          {new Date(order.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-slate-200 block">
                          {order.customerName}
                        </span>
                        <span className="text-[11px] text-slate-400">{order.customerEmail}</span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="text-slate-300">
                          {order.items.map((i) => `${i.product.name} (x${i.quantity})`).join(", ")}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-bold text-white font-mono">
                        ₹{order.totalAmount.toLocaleString("en-IN")}
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1.5 text-[11px]">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              order.paymentStatus === "paid" ? "bg-emerald-400" : "bg-amber-400"
                            }`}
                          />
                          <span className="capitalize text-slate-300">
                            {order.paymentMethod} ({order.paymentStatus})
                          </span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${badge.color}`}
                        >
                          <Icon className="w-3 h-3" />
                          <span>{badge.label}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        {nextAction ? (
                          <button
                            onClick={() => onUpdateStatus(order.id, nextAction.next)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 text-[11px] font-semibold transition-all shadow-sm active:scale-95"
                          >
                            <span>{nextAction.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        ) : (
                          <span className="text-slate-500 text-[11px] italic">Completed</span>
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

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-sidebar-border rounded-3xl p-6 w-full max-w-xl text-slate-200 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-sidebar-border pb-3">
              <div>
                <h3 className="text-base font-bold text-white">
                  Order Details: {selectedOrder.orderNumber}
                </h3>
                <p className="text-xs text-slate-400">
                  Customer: {selectedOrder.customerName} ({selectedOrder.customerEmail})
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Items */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Ordered Items
              </h4>
              <div className="space-y-1.5 divide-y divide-sidebar-border">
                {selectedOrder.items.map((i, idx) => (
                  <div key={idx} className="flex justify-between items-center pt-2 text-xs">
                    <div>
                      <p className="font-semibold text-white">{i.product.name}</p>
                      <p className="text-[11px] text-slate-400">
                        Qty: {i.quantity} × ₹{i.unitPrice.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <span className="font-mono font-bold text-white">
                      ₹{i.totalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="p-3 rounded-xl bg-slate-950/60 border border-sidebar-border text-xs space-y-1">
              <span className="font-bold text-slate-400 block text-[10px] uppercase">
                Shipping Destination
              </span>
              <p className="font-medium text-white">{selectedOrder.shippingAddress.fullName}</p>
              <p className="text-slate-400">{selectedOrder.shippingAddress.streetAddress}</p>
              <p className="text-slate-400">
                {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} -{" "}
                {selectedOrder.shippingAddress.postalCode}
              </p>
              <p className="text-slate-400">Phone: {selectedOrder.shippingAddress.phoneNumber}</p>
            </div>

            {/* Total breakdown */}
            <div className="border-t border-sidebar-border pt-3 flex justify-between items-baseline text-sm font-bold">
              <span className="text-slate-400">Total Settlement</span>
              <span className="text-lg font-black text-emerald-400 font-mono">
                ₹{selectedOrder.totalAmount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

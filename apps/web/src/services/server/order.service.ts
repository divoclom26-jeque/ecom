import { Order, CartItem, UserAddress, OrderStatus } from "@ecom/types";
import { CartService } from "./cart.service";

export interface CreateOrderInput {
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  items: CartItem[];
  shippingAddress: UserAddress;
  paymentMethod: string;
}

export class OrderService {
  /**
   * Generates a unique, professional order number.
   * Format: NM-YYYYMM-XXXX
   */
  static generateOrderNumber(): string {
    const date = new Date();
    const yearMonth = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}`;
    const randomHex = Math.floor(1000 + Math.random() * 9000).toString();
    return `NM-${yearMonth}-${randomHex}`;
  }

  /**
   * Create an order with full inventory validation and server-side pricing recalculation.
   */
  static async createOrder(input: CreateOrderInput): Promise<{
    success: boolean;
    order?: Order;
    error?: string;
  }> {
    // 1. Validate Inventory
    const inventoryCheck = await CartService.validateInventory(input.items);
    if (!inventoryCheck.valid) {
      return {
        success: false,
        error: inventoryCheck.errors.map((e) => e.message).join(", "),
      };
    }

    // 2. Server-side price calculation
    const summary = await CartService.calculateTotals(input.items);

    // 3. Construct Order entity
    const now = new Date().toISOString();
    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      orderNumber: this.generateOrderNumber(),
      userId: input.userId || "guest_user",
      customerName: input.customerName,
      customerEmail: input.customerEmail,
      items: summary.items,
      subtotal: summary.subtotal,
      shipping: summary.shippingFee,
      tax: summary.taxEstimate,
      totalAmount: summary.finalTotal,
      status: "confirmed" as OrderStatus,
      paymentStatus: "paid",
      paymentMethod: input.paymentMethod || "UPI",
      shippingAddress: input.shippingAddress,
      createdAt: now,
      updatedAt: now,
    };

    return {
      success: true,
      order: newOrder,
    };
  }
}

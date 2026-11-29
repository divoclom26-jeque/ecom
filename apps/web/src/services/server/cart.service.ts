import { CartItem, CartSummary } from "@ecom/types";
import { ProductService } from "./product.service";

export class CartService {
  private static FREE_SHIPPING_THRESHOLD = 999;
  private static STANDARD_SHIPPING_FEE = 99;
  private static GST_TAX_RATE = 0.18; // 18% GST

  /**
   * Recalculates subtotal, shipping, taxes, and final total server-side
   * to prevent client-side price tampering.
   */
  static async calculateTotals(items: CartItem[]): Promise<CartSummary> {
    const validatedItems: CartItem[] = [];
    let subtotal = 0;
    let totalQuantity = 0;

    for (const item of items) {
      const realProduct = await ProductService.getProductById(item.product.id);
      if (!realProduct || !realProduct.inStock) {
        continue;
      }

      const unitPrice = realProduct.price;
      const totalPrice = unitPrice * item.quantity;
      subtotal += totalPrice;
      totalQuantity += item.quantity;

      validatedItems.push({
        ...item,
        unitPrice,
        totalPrice,
        product: realProduct,
      });
    }

    const shippingFee =
      subtotal === 0 || subtotal >= this.FREE_SHIPPING_THRESHOLD
        ? 0
        : this.STANDARD_SHIPPING_FEE;

    const taxEstimate = Math.round(subtotal * this.GST_TAX_RATE);
    const finalTotal = subtotal + shippingFee + taxEstimate;

    return {
      items: validatedItems,
      totalQuantity,
      subtotal,
      discountTotal: 0,
      shippingFee,
      taxEstimate,
      finalTotal,
    };
  }

  /**
   * Validate if all items in cart have sufficient inventory
   */
  static async validateInventory(items: CartItem[]): Promise<{
    valid: boolean;
    errors: { productId: string; message: string }[];
  }> {
    const errors: { productId: string; message: string }[] = [];

    for (const item of items) {
      const { available, currentStock } = await ProductService.checkStock(
        item.product.id,
        item.quantity
      );

      if (!available) {
        errors.push({
          productId: item.product.id,
          message: `Only ${currentStock} units available for ${item.product.name}`,
        });
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}

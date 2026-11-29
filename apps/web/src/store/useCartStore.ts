import { create } from "zustand";
import { CartItem, Product } from "@ecom/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  // Computed values
  getTotalItems: () => number;
  getSubtotal: () => number;
  getShippingFee: () => number;
  getTaxEstimate: () => number;
  getFinalTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isOpen: false,

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

  addItem: (product: Product, quantity = 1) => {
    set((state) => {
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id
      );

      if (existingIndex > -1) {
        const updated = [...state.items];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          totalPrice: newQty * product.price,
        };
        return { items: updated, isOpen: true };
      }

      const newItem: CartItem = {
        id: `cart_${product.id}_${Date.now()}`,
        product,
        quantity,
        unitPrice: product.price,
        totalPrice: product.price * quantity,
      };

      return {
        items: [...state.items, newItem],
        isOpen: true,
      };
    });
  },

  removeItem: (productId: string) => {
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    }));
  },

  updateQuantity: (productId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set((state) => ({
      items: state.items.map((item) => {
        if (item.product.id === productId) {
          return {
            ...item,
            quantity,
            totalPrice: quantity * item.unitPrice,
          };
        }
        return item;
      }),
    }));
  },

  clearCart: () => set({ items: [] }),

  getTotalItems: () => {
    return get().items.reduce((acc, item) => acc + item.quantity, 0);
  },

  getSubtotal: () => {
    return get().items.reduce((acc, item) => acc + item.totalPrice, 0);
  },

  getShippingFee: () => {
    const subtotal = get().getSubtotal();
    if (subtotal === 0) return 0;
    // Free shipping above ₹999
    return subtotal >= 999 ? 0 : 99;
  },

  getTaxEstimate: () => {
    // 18% GST estimate
    const subtotal = get().getSubtotal();
    return Math.round(subtotal * 0.18);
  },

  getFinalTotal: () => {
    const subtotal = get().getSubtotal();
    if (subtotal === 0) return 0;
    const shipping = get().getShippingFee();
    const tax = get().getTaxEstimate();
    return subtotal + shipping + tax;
  },
}));

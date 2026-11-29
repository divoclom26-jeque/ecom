import { TailorProfile, StitchingServiceItem, TailorSpecialization } from "@ecom/types";
import { MOCK_TAILORS, MOCK_STITCHING_SERVICES } from "@/data/mockTailors";

export interface TailorFilterOptions {
  city?: string;
  specialization?: string;
  query?: string;
}

export class TailorService {
  /**
   * Fetch tailors with optional filtering by city, specialization, or search query
   */
  static async getTailors(filters: TailorFilterOptions = {}): Promise<{
    items: TailorProfile[];
    total: number;
  }> {
    let list = [...MOCK_TAILORS];

    if (filters.city && filters.city !== "all") {
      list = list.filter((t) => t.city.toLowerCase() === filters.city!.toLowerCase());
    }

    if (filters.specialization && filters.specialization !== "all") {
      list = list.filter((t) =>
        t.specializations.includes(filters.specialization as TailorSpecialization)
      );
    }

    if (filters.query) {
      const q = filters.query.toLowerCase().trim();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.masterTailorName.toLowerCase().includes(q) ||
          t.locality.toLowerCase().includes(q) ||
          t.city.toLowerCase().includes(q)
      );
    }

    return { items: list, total: list.length };
  }

  /**
   * Fetch a tailor profile by unique slug
   */
  static async getTailorBySlug(slug: string): Promise<TailorProfile | null> {
    const tailor = MOCK_TAILORS.find((t) => t.slug === slug);
    return tailor || null;
  }

  /**
   * Fetch custom stitching services offered by tailor
   */
  static async getStitchingServices(tailorId?: string): Promise<StitchingServiceItem[]> {
    if (tailorId) {
      return MOCK_STITCHING_SERVICES.filter((s) => s.tailorId === tailorId);
    }
    return MOCK_STITCHING_SERVICES;
  }

  /**
   * Get single stitching service by ID
   */
  static async getServiceById(serviceId: string): Promise<StitchingServiceItem | null> {
    const item = MOCK_STITCHING_SERVICES.find((s) => s.id === serviceId);
    return item || null;
  }

  /**
   * Server-side calculation for custom stitching orders
   */
  static calculateStitchingBill(options: {
    basePrice: number;
    withLining: boolean;
    liningPrice: number;
    pickupSampleGarment: boolean;
  }): {
    stitchingSubtotal: number;
    liningCost: number;
    pickupDeliveryCost: number;
    grandTotal: number;
  } {
    const stitchingSubtotal = options.basePrice;
    const liningCost = options.withLining ? options.liningPrice : 0;
    // 2-way pickup/delivery: Free for orders >= 999, else ₹99
    const totalWithoutShipping = stitchingSubtotal + liningCost;
    const pickupDeliveryCost = totalWithoutShipping >= 999 ? 0 : 99;
    const grandTotal = totalWithoutShipping + pickupDeliveryCost;

    return {
      stitchingSubtotal,
      liningCost,
      pickupDeliveryCost,
      grandTotal,
    };
  }
}

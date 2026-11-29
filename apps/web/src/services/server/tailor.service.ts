import { TailorProfile, StitchingServiceItem, TailorSpecialization } from "@ecom/types";
import { prisma } from "@ecom/database";

export interface TailorFilterOptions {
  city?: string;
  specialization?: string;
  query?: string;
}

export class TailorService {
  /**
   * Fetch tailors directly from PostgreSQL database with optional filtering
   */
  static async getTailors(filters: TailorFilterOptions = {}): Promise<{
    items: TailorProfile[];
    total: number;
  }> {
    const where: any = {};

    if (filters.city && filters.city !== "all") {
      where.city = { equals: filters.city, mode: "insensitive" };
    }

    if (filters.specialization && filters.specialization !== "all") {
      where.specializations = { has: filters.specialization };
    }

    if (filters.query) {
      const q = filters.query.trim();
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { masterTailorName: { contains: q, mode: "insensitive" } },
        { locality: { contains: q, mode: "insensitive" } },
        { city: { contains: q, mode: "insensitive" } },
      ];
    }

    const [rawList, total] = await Promise.all([
      prisma.tailorProfile.findMany({
        where,
        orderBy: { rating: "desc" },
      }),
      prisma.tailorProfile.count({ where }),
    ]);

    const items: TailorProfile[] = rawList.map((t) => ({
      id: t.id,
      name: t.name,
      masterTailorName: t.masterTailorName,
      slug: t.slug,
      phone: t.phone,
      city: t.city,
      locality: t.locality,
      state: t.state,
      experienceYears: t.experienceYears,
      specializations: t.specializations as TailorSpecialization[],
      rating: t.rating,
      reviewCount: t.reviewCount,
      completedStitches: t.completedStitches,
      turnaroundDays: t.turnaroundDays,
      startingPrice: t.startingPrice,
      avatar: t.avatar,
      shopImages: t.shopImages,
      isVerified: t.isVerified,
      providesHomeVisit: t.providesHomeVisit,
      sampleGarmentPickupSupported: t.sampleGarmentPickupSupported,
      bio: t.bio,
    }));

    return { items, total };
  }

  /**
   * Fetch a tailor profile by unique slug from database
   */
  static async getTailorBySlug(slug: string): Promise<TailorProfile | null> {
    const t = await prisma.tailorProfile.findUnique({ where: { slug } });
    if (!t) return null;
    return {
      id: t.id,
      name: t.name,
      masterTailorName: t.masterTailorName,
      slug: t.slug,
      phone: t.phone,
      city: t.city,
      locality: t.locality,
      state: t.state,
      experienceYears: t.experienceYears,
      specializations: t.specializations as TailorSpecialization[],
      rating: t.rating,
      reviewCount: t.reviewCount,
      completedStitches: t.completedStitches,
      turnaroundDays: t.turnaroundDays,
      startingPrice: t.startingPrice,
      avatar: t.avatar,
      shopImages: t.shopImages,
      isVerified: t.isVerified,
      providesHomeVisit: t.providesHomeVisit,
      sampleGarmentPickupSupported: t.sampleGarmentPickupSupported,
      bio: t.bio,
    };
  }

  /**
   * Fetch custom stitching services from database
   */
  static async getStitchingServices(tailorId?: string): Promise<StitchingServiceItem[]> {
    const where: any = {};
    if (tailorId) {
      where.tailorId = tailorId;
    }
    const rawServices = await prisma.stitchingService.findMany({
      where,
      orderBy: { rating: "desc" },
    });

    return rawServices.map((s) => ({
      id: s.id,
      tailorId: s.tailorId,
      name: s.name,
      garmentType: s.garmentType as any,
      basePrice: s.basePrice,
      turnaroundDays: s.turnaroundDays,
      description: s.description,
      includesLining: s.includesLining,
      liningIncludedPrice: s.liningIncludedPrice,
      neckOptions: s.neckOptions,
      sleeveOptions: s.sleeveOptions,
      bottomOptions: s.bottomOptions,
      image: s.imageUrl || "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
      rating: s.rating,
      reviewCount: s.reviewCount,
    }));
  }

  /**
   * Get single stitching service by ID from database
   */
  static async getServiceById(serviceId: string): Promise<StitchingServiceItem | null> {
    const s = await prisma.stitchingService.findUnique({ where: { id: serviceId } });
    if (!s) return null;
    return {
      id: s.id,
      tailorId: s.tailorId,
      name: s.name,
      garmentType: s.garmentType as any,
      basePrice: s.basePrice,
      turnaroundDays: s.turnaroundDays,
      description: s.description,
      includesLining: s.includesLining,
      liningIncludedPrice: s.liningIncludedPrice,
      neckOptions: s.neckOptions,
      sleeveOptions: s.sleeveOptions,
      bottomOptions: s.bottomOptions,
      image: s.imageUrl || "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
      rating: s.rating,
      reviewCount: s.reviewCount,
    };
  }

  /**
   * Server-side calculation for custom stitching orders
   */
  static calculateStitchingBill(options: {
    basePrice: number;
    withLining: boolean;
    liningCost: number;
    isExpress?: boolean;
    hasHomeVisit?: boolean;
  }): {
    stitchingBase: number;
    liningCost: number;
    expressSurcharge: number;
    homeVisitFee: number;
    subtotal: number;
    gstAmount: number;
    totalAmount: number;
  } {
    const stitchingBase = options.basePrice;
    const liningCost = options.withLining ? options.liningCost : 0;
    const expressSurcharge = options.isExpress ? 250 : 0;
    const homeVisitFee = options.hasHomeVisit ? 150 : 0;

    const subtotal = stitchingBase + liningCost + expressSurcharge + homeVisitFee;
    const gstAmount = Math.round(subtotal * 0.05); // 5% GST on custom tailoring services
    const totalAmount = subtotal + gstAmount;

    return {
      stitchingBase,
      liningCost,
      expressSurcharge,
      homeVisitFee,
      subtotal,
      gstAmount,
      totalAmount,
    };
  }
}

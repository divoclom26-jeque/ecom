import { prisma } from "@ecom/database";
import { Product } from "@ecom/types";

export interface DBBundle {
  id: string;
  badge: string;
  title: string;
  fabricName: string;
  fabricImage: string;
  fabricPrice: number;
  liningName: string;
  liningImage: string;
  liningPrice: number;
  tailorName: string;
  tailorAvatar: string;
  stitchingTitle: string;
  stitchingPrice: number;
  totalRegularPrice: number;
  bundlePrice: number;
  savings: number;
}

export class RecommendationService {
  /**
   * Fetch active smart bundles directly from PostgreSQL database
   */
  static async getSmartBundles(): Promise<DBBundle[]> {
    const rawBundles = await prisma.smartBundle.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    });

    return rawBundles.map((b) => ({
      id: b.id,
      badge: b.badge,
      title: b.title,
      fabricName: b.fabricName,
      fabricImage: b.fabricImage,
      fabricPrice: b.fabricPrice,
      liningName: b.liningName,
      liningImage: b.liningImage,
      liningPrice: b.liningPrice,
      tailorName: b.tailorName,
      tailorAvatar: b.tailorAvatar,
      stitchingTitle: b.stitchingTitle,
      stitchingPrice: b.stitchingPrice,
      totalRegularPrice: b.totalRegularPrice,
      bundlePrice: b.bundlePrice,
      savings: b.savings,
    }));
  }

  /**
   * Fetch localized trending products from database
   */
  static async getCityTrendingProducts(city: string = "Jaipur"): Promise<Product[]> {
    const where: any = { inStock: true };
    const q = city.trim();

    const rawProducts = await prisma.product.findMany({
      where,
      orderBy: { reviewCount: "desc" },
      take: 6,
    });

    return rawProducts.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description,
      shortDescription: p.shortDescription || undefined,
      price: p.price,
      originalPrice: p.originalPrice || undefined,
      discountPercentage: p.discountPercentage || undefined,
      currency: p.currency,
      rating: p.rating,
      reviewCount: p.reviewCount,
      images: p.images,
      thumbnail: p.thumbnail,
      category: p.categorySlug,
      categorySlug: p.categorySlug,
      tags: p.tags,
      inStock: p.inStock,
      stockCount: p.stockCount,
      isFeatured: p.isFeatured,
      isBestSeller: p.isBestSeller,
      isNewArrival: p.isNewArrival,
      brand: p.brand,
      sku: p.sku,
      attributes: {
        material: p.material || "Pure Fabric",
        origin: p.origin || "India",
      },
      tailorId: p.tailorId || undefined,
      createdAt: p.createdAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
    }));
  }

  /**
   * Fetch tailors with open capacity slots today directly from database
   */
  static async getOpenSlotTailors(): Promise<any[]> {
    const tailors = await prisma.tailorProfile.findMany({
      orderBy: { rating: "desc" },
    });

    return tailors.map((t) => ({
      tailor: {
        id: t.id,
        name: t.name,
        masterTailorName: t.masterTailorName,
        slug: t.slug,
        phone: t.phone,
        city: t.city,
        locality: t.locality,
        state: t.state,
        experienceYears: t.experienceYears,
        specializations: t.specializations,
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
      },
      totalSlots: t.dailyCapacity,
      bookedSlots: t.bookedSlotsToday,
      remainingSlots: Math.max(0, t.dailyCapacity - t.bookedSlotsToday),
      badge: `🔥 आज केवल ${Math.max(1, t.dailyCapacity - t.bookedSlotsToday)} स्लॉट बाकी!`,
      turnaround: `${t.turnaroundDays * 24} घंटे एक्सप्रेस डिलीवरी`,
    }));
  }
}

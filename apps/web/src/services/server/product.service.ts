import { Product, Category } from "@ecom/types";
import { prisma } from "@ecom/database";

export interface ProductFilterOptions {
  category?: string;
  query?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "price_asc" | "price_desc" | "rating" | "latest";
  limit?: number;
  offset?: number;
}

export class ProductService {
  /**
   * Fetch products directly from PostgreSQL database with optional filtering and sorting.
   */
  static async getProducts(options: ProductFilterOptions = {}): Promise<{
    items: Product[];
    total: number;
  }> {
    const where: any = {};

    // Filter by Category
    if (options.category && options.category !== "all") {
      where.categorySlug = options.category;
    }

    // Filter by Search Query
    if (options.query) {
      const q = options.query.trim();
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { brand: { contains: q, mode: "insensitive" } },
      ];
    }

    // Filter by Price range
    if (typeof options.minPrice === "number" || typeof options.maxPrice === "number") {
      where.price = {};
      if (typeof options.minPrice === "number") where.price.gte = options.minPrice;
      if (typeof options.maxPrice === "number") where.price.lte = options.maxPrice;
    }

    // Sorting
    let orderBy: any = { createdAt: "desc" };
    if (options.sortBy) {
      switch (options.sortBy) {
        case "price_asc":
          orderBy = { price: "asc" };
          break;
        case "price_desc":
          orderBy = { price: "desc" };
          break;
        case "rating":
          orderBy = { rating: "desc" };
          break;
        case "latest":
          orderBy = { createdAt: "desc" };
          break;
      }
    }

    const [rawItems, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: options.offset,
        take: options.limit,
      }),
      prisma.product.count({ where }),
    ]);

    const items: Product[] = rawItems.map((p) => ({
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

    return { items, total };
  }

  /**
   * Fetch a single product by unique ID from database
   */
  static async getProductById(id: string): Promise<Product | null> {
    const p = await prisma.product.findUnique({ where: { id } });
    if (!p) return null;
    return {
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
    };
  }

  /**
   * Fetch a single product by slug from database
   */
  static async getProductBySlug(slug: string): Promise<Product | null> {
    const p = await prisma.product.findUnique({ where: { slug } });
    if (!p) return null;
    return {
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
    };
  }

  /**
   * Check if requested quantity is in stock directly in database
   */
  static async checkStock(productId: string, requestedQuantity: number): Promise<{
    available: boolean;
    currentStock: number;
  }> {
    const product = await this.getProductById(productId);
    if (!product || !product.inStock) {
      return { available: false, currentStock: 0 };
    }
    return {
      available: product.stockCount >= requestedQuantity,
      currentStock: product.stockCount,
    };
  }

  /**
   * Fetch all product categories directly from database
   */
  static async getCategories(): Promise<Category[]> {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });
    return categories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description || undefined,
      image: c.image,
      icon: c.icon || undefined,
      itemCount: c.itemCount,
      featured: c.isFeatured,
    }));
  }
}

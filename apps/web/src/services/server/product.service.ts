import { Product, Category } from "@ecom/types";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/data/mockProducts";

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
   * Fetch products with optional filtering and sorting.
   * Ready to swap mock storage with PostgreSQL / MongoDB in Phase 2.
   */
  static async getProducts(options: ProductFilterOptions = {}): Promise<{
    items: Product[];
    total: number;
  }> {
    let results = [...MOCK_PRODUCTS];

    // Filter by Category
    if (options.category && options.category !== "all") {
      results = results.filter((p) => p.categorySlug === options.category);
    }

    // Filter by Search Query
    if (options.query) {
      const q = options.query.toLowerCase().trim();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Filter by Price range
    if (typeof options.minPrice === "number") {
      results = results.filter((p) => p.price >= options.minPrice!);
    }
    if (typeof options.maxPrice === "number") {
      results = results.filter((p) => p.price <= options.maxPrice!);
    }

    // Sorting
    if (options.sortBy) {
      switch (options.sortBy) {
        case "price_asc":
          results.sort((a, b) => a.price - b.price);
          break;
        case "price_desc":
          results.sort((a, b) => b.price - a.price);
          break;
        case "rating":
          results.sort((a, b) => b.rating - a.rating);
          break;
        default:
          break;
      }
    }

    const total = results.length;

    // Pagination
    if (typeof options.offset === "number" && typeof options.limit === "number") {
      results = results.slice(options.offset, options.offset + options.limit);
    }

    return { items: results, total };
  }

  /**
   * Fetch a single product by unique ID
   */
  static async getProductById(id: string): Promise<Product | null> {
    const product = MOCK_PRODUCTS.find((p) => p.id === id);
    return product || null;
  }

  /**
   * Fetch a single product by slug (SEO friendly)
   */
  static async getProductBySlug(slug: string): Promise<Product | null> {
    const product = MOCK_PRODUCTS.find((p) => p.slug === slug);
    return product || null;
  }

  /**
   * Check if requested quantity is in stock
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
   * Fetch all product categories
   */
  static async getCategories(): Promise<Category[]> {
    return MOCK_CATEGORIES;
  }
}

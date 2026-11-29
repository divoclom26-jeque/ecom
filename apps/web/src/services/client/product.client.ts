import { Product } from "@ecom/types";
import { ApiClient } from "./api.client";

interface ProductsApiResponse {
  success: boolean;
  count: number;
  products: Product[];
}

export const ProductClient = {
  /**
   * Fetch products with optional category and search query filters
   */
  async getProducts(filters?: {
    category?: string;
    query?: string;
  }): Promise<Product[]> {
    const response = await ApiClient.get<ProductsApiResponse>("/products", {
      category: filters?.category,
      q: filters?.query,
    });
    return response.products || [];
  },
};

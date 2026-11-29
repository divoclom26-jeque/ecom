import { NextResponse } from "next/server";
import { ProductService } from "@/services/server/product.service";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || undefined;
    const query = searchParams.get("q") || undefined;
    const minPrice = searchParams.get("minPrice")
      ? Number(searchParams.get("minPrice"))
      : undefined;
    const maxPrice = searchParams.get("maxPrice")
      ? Number(searchParams.get("maxPrice"))
      : undefined;

    const { items, total } = await ProductService.getProducts({
      category,
      query,
      minPrice,
      maxPrice,
    });

    return NextResponse.json({
      success: true,
      count: total,
      products: items,
    });
  } catch (error) {
    console.error("Error in /api/products:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { MOCK_PRODUCTS } from "@/data/mockProducts";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const query = searchParams.get("q");

  let results = [...MOCK_PRODUCTS];

  if (category && category !== "all") {
    results = results.filter((p) => p.categorySlug === category);
  }

  if (query) {
    const qLower = query.toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(qLower) ||
        p.description.toLowerCase().includes(qLower) ||
        p.brand.toLowerCase().includes(qLower)
    );
  }

  return NextResponse.json({
    success: true,
    count: results.length,
    products: results,
  });
}

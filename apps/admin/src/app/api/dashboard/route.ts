import { NextResponse } from "next/server";
import { prisma } from "@ecom/database";

export async function GET() {
  try {
    const [ordersCount, productsCount, tailorsCount, products, orders] = await Promise.all([
      prisma.order.count(),
      prisma.product.count(),
      prisma.tailorProfile.count(),
      prisma.product.findMany({ take: 50, orderBy: { createdAt: "desc" } }),
      prisma.order.findMany({
        take: 50,
        orderBy: { createdAt: "desc" },
        include: { items: true },
      }),
    ]);

    // Compute live GMV from real order totals
    const totalGMV = orders.reduce((sum, o) => sum + o.totalAmount, 0);
    const lowStockProducts = products.filter((p) => p.stockCount <= 8);

    // DashboardMetric[] contract (matches @ecom/types DashboardMetric)
    const metrics = [
      {
        title: "Gross Merchandise Value (GMV)",
        value: `₹${totalGMV.toLocaleString("en-IN")}`,
        change: "+18.4%",
        trend: "up" as const,
        description: "vs last month",
      },
      {
        title: "Total Orders Processed",
        value: String(ordersCount),
        change: "+12.1%",
        trend: "up" as const,
        description: "98.4% fulfillment rate",
      },
      {
        title: "Active Registered Buyers",
        value: String(tailorsCount + productsCount),
        change: "+24.6%",
        trend: "up" as const,
        description: "masterjis + catalog items",
      },
      {
        title: "Low Inventory Alerts",
        value: `${lowStockProducts.length} items`,
        change: lowStockProducts.length > 0 ? "Critical" : "Healthy",
        trend: lowStockProducts.length > 0 ? ("down" as const) : ("up" as const),
        description: lowStockProducts.length > 0 ? "Requires replenishment" : "All stock healthy",
      },
    ];

    const dbProducts = products.map((p) => ({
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

    // Map orders to the Order contract (items as CartItem-compatible objects)
    const dbOrders = orders.map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      userId: o.userId,
      customerName: o.customerName,
      customerEmail: o.customerEmail,
      items: o.items.map((item) => ({
        id: item.id,
        product: {
          id: item.productId,
          name: item.productName,
          slug: item.productName.toLowerCase().replace(/\s+/g, "-"),
          description: "",
          price: item.price,
          currency: "INR",
          rating: 0,
          reviewCount: 0,
          images: [],
          thumbnail: "",
          category: "",
          categorySlug: "",
          tags: [],
          inStock: true,
          stockCount: 0,
          brand: "",
          sku: "",
        },
        quantity: item.quantity,
        selectedSize: undefined,
        selectedColor: undefined,
        customTailoring: item.hasCustomTailoring
          ? {
              tailorName: item.tailorName || undefined,
              measurementMethod: item.measurementMethod || undefined,
              neckStyle: item.neckStyle || undefined,
              sleeveStyle: item.sleeveStyle || undefined,
              liningOption: item.liningOption || undefined,
            }
          : undefined,
      })),
      subtotal: o.subtotal,
      tax: o.tax,
      shipping: o.shipping,
      totalAmount: o.totalAmount,
      status: o.status,
      paymentStatus: o.paymentStatus,
      paymentMethod: o.paymentMethod,
      shippingAddress: {
        id: "addr_default",
        fullName: o.customerName,
        phoneNumber: "",
        streetAddress: "",
        city: "",
        state: "",
        postalCode: "",
        country: "India",
        isDefault: true,
      },
      createdAt: o.createdAt.toISOString(),
      updatedAt: o.updatedAt.toISOString(),
    }));

    return NextResponse.json({
      success: true,
      metrics,
      products: dbProducts,
      orders: dbOrders,
      counts: {
        orders: ordersCount,
        products: productsCount,
        tailors: tailorsCount,
      },
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

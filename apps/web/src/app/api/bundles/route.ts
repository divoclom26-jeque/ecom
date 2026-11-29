import { NextResponse } from "next/server";
import { RecommendationService } from "@/services/server/recommendation.service";

export async function GET() {
  try {
    const bundles = await RecommendationService.getSmartBundles();
    const openSlots = await RecommendationService.getOpenSlotTailors();

    return NextResponse.json({
      success: true,
      bundles,
      openSlots,
    });
  } catch (error) {
    console.error("Error in /api/bundles:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { TailorService } from "@/services/server/tailor.service";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city") || undefined;
    const specialization = searchParams.get("specialization") || undefined;
    const query = searchParams.get("q") || undefined;

    const { items: tailors, total } = await TailorService.getTailors({
      city,
      specialization,
      query,
    });

    const services = await TailorService.getStitchingServices();

    return NextResponse.json({
      success: true,
      count: total,
      tailors,
      services,
    });
  } catch (error) {
    console.error("Error in /api/tailors:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

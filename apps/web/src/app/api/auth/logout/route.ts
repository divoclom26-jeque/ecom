import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SessionService } from "@/services/server/session.service";

export async function POST() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SessionService.COOKIE_NAME);

    if (sessionCookie?.value) {
      await SessionService.invalidateSession(sessionCookie.value);
      cookieStore.delete(SessionService.COOKIE_NAME);
    }

    return NextResponse.json({
      success: true,
      message: "Successfully logged out.",
    });
  } catch (error: any) {
    console.error("[POST /api/auth/logout] Error logging out:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to log out.",
      },
      { status: 500 }
    );
  }
}

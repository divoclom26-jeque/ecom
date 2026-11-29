import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SessionService } from "@/services/server/session.service";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SessionService.COOKIE_NAME);

    if (!sessionCookie?.value) {
      return NextResponse.json({
        success: true,
        authenticated: false,
        user: null,
      });
    }

    const user = await SessionService.validateSession(sessionCookie.value);

    if (!user) {
      // Invalidate stale cookie
      cookieStore.delete(SessionService.COOKIE_NAME);
      return NextResponse.json({
        success: true,
        authenticated: false,
        user: null,
      });
    }

    return NextResponse.json({
      success: true,
      authenticated: true,
      user,
    });
  } catch (error: any) {
    console.error("[GET /api/auth/me] Error verifying session:", error);
    return NextResponse.json(
      {
        success: false,
        authenticated: false,
        error: "Failed to retrieve user session.",
      },
      { status: 500 }
    );
  }
}

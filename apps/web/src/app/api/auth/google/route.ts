import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AuthService } from "@/services/server/auth.service";

export async function GET(request: Request) {
  try {
    const clientId = AuthService.getClientId();
    if (!clientId) {
      return NextResponse.json(
        {
          success: false,
          error: "Google Client ID is not configured. Please set GOOGLE_CLIENT_ID in your environment.",
        },
        { status: 500 }
      );
    }

    const { codeVerifier, codeChallenge } = AuthService.generatePKCE();
    const state = AuthService.generateState();

    // Store state and codeVerifier in a short-lived secure cookie (10 minutes)
    const cookieStore = await cookies();
    cookieStore.set({
      name: "oauth_state",
      value: JSON.stringify({ state, codeVerifier }),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 10 * 60, // 10 minutes
    });

    const googleAuthUrl = AuthService.buildGoogleAuthorizationUrl(state, codeChallenge);
    return NextResponse.redirect(googleAuthUrl);
  } catch (error: any) {
    console.error("[GET /api/auth/google] Error initializing OAuth flow:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to initialize Google authentication.",
      },
      { status: 500 }
    );
  }
}

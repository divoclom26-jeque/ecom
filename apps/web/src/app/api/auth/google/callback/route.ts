import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AuthService } from "@/services/server/auth.service";
import { UserService } from "@/services/server/user.service";
import { SessionService } from "@/services/server/session.service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  // Handle user cancellation or Google error
  if (error || !code || !state) {
    console.warn("[OAuth Callback] Authorization denied or missing code/state:", error);
    return NextResponse.redirect(`${baseUrl}/?auth_error=${encodeURIComponent(error || "access_denied")}`);
  }

  // 1. Verify CSRF state parameter from cookie
  const cookieStore = await cookies();
  const oauthCookie = cookieStore.get("oauth_state");

  if (!oauthCookie?.value) {
    console.error("[OAuth Callback] Missing oauth_state cookie");
    return NextResponse.redirect(`${baseUrl}/?auth_error=session_expired`);
  }

  let codeVerifier: string;
  try {
    const parsed = JSON.parse(oauthCookie.value);
    if (parsed.state !== state) {
      console.error("[OAuth Callback] State parameter mismatch (potential CSRF)");
      return NextResponse.redirect(`${baseUrl}/?auth_error=csrf_detected`);
    }
    codeVerifier = parsed.codeVerifier;
  } catch (err) {
    console.error("[OAuth Callback] Invalid oauth_state cookie content:", err);
    return NextResponse.redirect(`${baseUrl}/?auth_error=invalid_state`);
  }

  // Clear the temporary oauth_state cookie
  cookieStore.delete("oauth_state");

  try {
    // 2. Exchange authorization code for Google tokens
    const tokens = await AuthService.exchangeCodeForTokens(code, codeVerifier);

    // 3. Cryptographically verify Google ID Token
    const claims = await AuthService.verifyGoogleIdToken(tokens.id_token);

    // 4. Upsert user record in PostgreSQL
    const user = await UserService.upsertGoogleUser(claims, tokens);

    // 5. Create hybrid session in PostgreSQL + Redis
    const clientIp = request.headers.get("x-forwarded-for") || undefined;
    const userAgent = request.headers.get("user-agent") || undefined;

    const session = await SessionService.createSession(user, {
      ip: clientIp,
      userAgent,
    });

    // 6. Set secure httpOnly session cookie
    cookieStore.set({
      name: SessionService.COOKIE_NAME,
      value: session.sessionToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SessionService.TTL_SECONDS,
    });

    // Successfully authenticated - redirect back to homepage
    return NextResponse.redirect(`${baseUrl}/?auth_success=1`);
  } catch (err: any) {
    console.error("[OAuth Callback] Token exchange or verification failed:", err);
    return NextResponse.redirect(`${baseUrl}/?auth_error=${encodeURIComponent(err.message || "auth_failed")}`);
  }
}

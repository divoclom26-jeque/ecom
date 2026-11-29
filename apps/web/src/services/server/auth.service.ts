import crypto from "crypto";
import * as jose from "jose";

export interface GoogleTokens {
  access_token: string;
  id_token: string;
  refresh_token?: string;
  expires_in: number;
  token_type: string;
}

export interface GoogleUserClaims {
  sub: string;
  email: string;
  email_verified: boolean;
  name: string;
  picture?: string;
  given_name?: string;
  family_name?: string;
}

export class AuthService {
  private static readonly GOOGLE_AUTH_ENDPOINT = "https://accounts.google.com/o/oauth2/v2/auth";
  private static readonly GOOGLE_TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token";
  private static readonly GOOGLE_JWKS_URL = "https://www.googleapis.com/oauth2/v3/certs";

  public static getClientId(): string {
    return process.env.GOOGLE_CLIENT_ID || "";
  }

  public static getClientSecret(): string {
    return process.env.GOOGLE_CLIENT_SECRET || "";
  }

  public static getRedirectUri(): string {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    return `${baseUrl}/api/auth/google/callback`;
  }

  /**
   * Generates PKCE code_verifier and code_challenge (S256).
   */
  public static generatePKCE(): { codeVerifier: string; codeChallenge: string } {
    const codeVerifier = crypto.randomBytes(32).toString("base64url");
    const codeChallenge = crypto
      .createHash("sha256")
      .update(codeVerifier)
      .digest("base64url");

    return { codeVerifier, codeChallenge };
  }

  /**
   * Generates a cryptographically random state parameter to prevent Login CSRF.
   */
  public static generateState(): string {
    return crypto.randomBytes(24).toString("hex");
  }

  /**
   * Constructs the Google OAuth authorization URL.
   */
  public static buildGoogleAuthorizationUrl(state: string, codeChallenge: string): string {
    const params = new URLSearchParams({
      client_id: this.getClientId(),
      redirect_uri: this.getRedirectUri(),
      response_type: "code",
      scope: "openid email profile",
      state,
      code_challenge: codeChallenge,
      code_challenge_method: "S256",
      access_type: "offline",
      prompt: "select_account",
    });

    return `${this.GOOGLE_AUTH_ENDPOINT}?${params.toString()}`;
  }

  /**
   * Exchanges authorization code for Google access and ID tokens via PKCE.
   */
  public static async exchangeCodeForTokens(
    code: string,
    codeVerifier: string
  ): Promise<GoogleTokens> {
    const params = new URLSearchParams({
      client_id: this.getClientId(),
      client_secret: this.getClientSecret(),
      code,
      code_verifier: codeVerifier,
      grant_type: "authorization_code",
      redirect_uri: this.getRedirectUri(),
    });

    const response = await fetch(this.GOOGLE_TOKEN_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to exchange Google OAuth code: ${response.status} ${errorText}`);
    }

    const data = (await response.json()) as GoogleTokens;
    return data;
  }

  /**
   * Cryptographically verifies Google ID Token using remote JWKS.
   */
  public static async verifyGoogleIdToken(idToken: string): Promise<GoogleUserClaims> {
    const jwks = jose.createRemoteJWKSet(new URL(this.GOOGLE_JWKS_URL));

    const { payload } = await jose.jwtVerify(idToken, jwks, {
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: this.getClientId(),
    });

    if (!payload.email || typeof payload.email !== "string") {
      throw new Error("Invalid Google ID Token: missing email claim");
    }

    return {
      sub: payload.sub as string,
      email: payload.email,
      email_verified: Boolean(payload.email_verified),
      name: (payload.name as string) || payload.email.split("@")[0],
      picture: (payload.picture as string) || undefined,
      given_name: (payload.given_name as string) || undefined,
      family_name: (payload.family_name as string) || undefined,
    };
  }
}

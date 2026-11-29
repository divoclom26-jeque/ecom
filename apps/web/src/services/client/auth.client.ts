export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar?: string | null;
  role: string;
}

export interface AuthSessionResponse {
  success: boolean;
  authenticated: boolean;
  user: AuthUser | null;
  error?: string;
}

export class AuthClient {
  /**
   * Fetches the current user session from /api/auth/me.
   */
  public static async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const response = await fetch("/api/auth/me", {
        method: "GET",
        headers: { "Cache-Control": "no-cache" },
        credentials: "include",
      });

      if (!response.ok) return null;

      const data: AuthSessionResponse = await response.json();
      return data.authenticated ? data.user : null;
    } catch (err) {
      console.error("[AuthClient] Error fetching session:", err);
      return null;
    }
  }

  /**
   * Triggers the Google OAuth flow by redirecting to /api/auth/google.
   */
  public static loginWithGoogle(): void {
    window.location.href = "/api/auth/google";
  }

  /**
   * Logs out the user by terminating session on the server.
   */
  public static async logout(): Promise<boolean> {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      if (response.ok) {
        window.location.reload();
        return true;
      }
      return false;
    } catch (err) {
      console.error("[AuthClient] Error logging out:", err);
      return false;
    }
  }
}

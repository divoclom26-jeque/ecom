import { prisma, UserRole } from "@ecom/database";
import { GoogleUserClaims, GoogleTokens } from "./auth.service";
import { SessionUser } from "./session.service";

export class UserService {
  /**
   * Idempotently links or creates a user account from verified Google OIDC claims.
   */
  public static async upsertGoogleUser(
    claims: GoogleUserClaims,
    tokens: GoogleTokens
  ): Promise<SessionUser> {
    const { sub, email, name, picture } = claims;

    // 1. Check if an account already exists with this Google providerAccountId
    const existingAccount = await prisma.account.findUnique({
      where: {
        provider_providerAccountId: {
          provider: "google",
          providerAccountId: sub,
        },
      },
      include: {
        user: true,
      },
    });

    if (existingAccount) {
      // Update tokens and lastLoginAt
      await prisma.$transaction([
        prisma.account.update({
          where: { id: existingAccount.id },
          data: {
            accessToken: tokens.access_token,
            refreshToken: tokens.refresh_token || existingAccount.refreshToken,
            expiresAt: Math.floor(Date.now() / 1000) + tokens.expires_in,
            idToken: tokens.id_token,
          },
        }),
        prisma.user.update({
          where: { id: existingAccount.userId },
          data: {
            lastLoginAt: new Date(),
            avatar: picture || existingAccount.user.avatar,
            name: existingAccount.user.name || name,
          },
        }),
      ]);

      return {
        id: existingAccount.user.id,
        email: existingAccount.user.email,
        name: existingAccount.user.name,
        avatar: existingAccount.user.avatar,
        role: existingAccount.user.role,
      };
    }

    // 2. Check if a user already exists with this email (e.g. registered via another method or invited)
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      // Link Google account to existing user
      await prisma.$transaction([
        prisma.account.create({
          data: {
            userId: existingUser.id,
            provider: "google",
            providerAccountId: sub,
            accessToken: tokens.access_token,
            refreshToken: tokens.refresh_token,
            expiresAt: Math.floor(Date.now() / 1000) + tokens.expires_in,
            idToken: tokens.id_token,
            tokenType: tokens.token_type,
          },
        }),
        prisma.user.update({
          where: { id: existingUser.id },
          data: {
            lastLoginAt: new Date(),
            avatar: picture || existingUser.avatar,
          },
        }),
      ]);

      return {
        id: existingUser.id,
        email: existingUser.email,
        name: existingUser.name,
        avatar: existingUser.avatar,
        role: existingUser.role,
      };
    }

    // 3. Brand new user registration
    const newUser = await prisma.user.create({
      data: {
        email,
        name: name || email.split("@")[0],
        avatar: picture,
        role: UserRole.CUSTOMER,
        isVerified: true,
        lastLoginAt: new Date(),
        accounts: {
          create: {
            provider: "google",
            providerAccountId: sub,
            accessToken: tokens.access_token,
            refreshToken: tokens.refresh_token,
            expiresAt: Math.floor(Date.now() / 1000) + tokens.expires_in,
            idToken: tokens.id_token,
            tokenType: tokens.token_type,
          },
        },
      },
    });

    return {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      avatar: newUser.avatar,
      role: newUser.role,
    };
  }

  /**
   * Retrieves a user by their unique database ID.
   */
  public static async getUserById(userId: string): Promise<SessionUser | null> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        avatar: true,
        role: true,
      },
    });

    return user;
  }
}

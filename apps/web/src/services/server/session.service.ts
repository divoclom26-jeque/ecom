import crypto from "crypto";
import { prisma } from "@ecom/database";
import { redis } from "@/lib/redis";

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  avatar?: string | null;
  role: string;
}

export interface ActiveSession {
  sessionToken: string;
  user: SessionUser;
  expiresAt: Date;
}

export class SessionService {
  public static readonly COOKIE_NAME = "novamart_session";
  public static readonly TTL_SECONDS = 7 * 24 * 60 * 60; // 7 Days in seconds

  /**
   * Generates a secure random 64-character session token,
   * writes the durable record to PostgreSQL,
   * and caches the user object in Redis for <1ms validations.
   */
  public static async createSession(
    user: SessionUser,
    context?: { ip?: string; userAgent?: string }
  ): Promise<ActiveSession> {
    const sessionToken = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + this.TTL_SECONDS * 1000);

    // 1. Durable storage in PostgreSQL
    await prisma.session.create({
      data: {
        sessionToken,
        userId: user.id,
        expiresAt,
        ipAddress: context?.ip || null,
        userAgent: context?.userAgent || null,
      },
    });

    // 2. Cache in Redis
    const cacheKey = `session:${sessionToken}`;
    const sessionPayload = {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar || null,
        role: user.role,
      },
      expiresAt: expiresAt.toISOString(),
    };

    try {
      await redis.set(cacheKey, JSON.stringify(sessionPayload), "EX", this.TTL_SECONDS);
    } catch (err) {
      console.error("[SessionService] Redis cache write failed, falling back to DB:", err);
    }

    return {
      sessionToken,
      user,
      expiresAt,
    };
  }

  /**
   * Validates a session token.
   * Priority 1: Check Redis cache (sub-millisecond).
   * Priority 2: Fall back to PostgreSQL if Redis cache misses.
   */
  public static async validateSession(sessionToken: string): Promise<SessionUser | null> {
    if (!sessionToken || sessionToken.length < 32) {
      return null;
    }

    const cacheKey = `session:${sessionToken}`;

    // Priority 1: Check Redis
    try {
      const cached = await redis.get(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        const expiresAt = new Date(parsed.expiresAt);
        if (expiresAt > new Date()) {
          return parsed.user as SessionUser;
        } else {
          // Expired in Redis
          await redis.del(cacheKey);
          return null;
        }
      }
    } catch (err) {
      console.error("[SessionService] Redis cache read failed, falling back to DB:", err);
    }

    // Priority 2: Fall back to PostgreSQL
    const dbSession = await prisma.session.findUnique({
      where: { sessionToken },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
            avatar: true,
            role: true,
          },
        },
      },
    });

    if (!dbSession || dbSession.expiresAt <= new Date()) {
      if (dbSession) {
        // Cleanup expired
        await prisma.session.delete({ where: { sessionToken } }).catch(() => {});
      }
      return null;
    }

    // Re-populate Redis cache
    const userPayload: SessionUser = {
      id: dbSession.user.id,
      email: dbSession.user.email,
      name: dbSession.user.name,
      avatar: dbSession.user.avatar,
      role: dbSession.user.role,
    };

    try {
      await redis.set(
        cacheKey,
        JSON.stringify({ user: userPayload, expiresAt: dbSession.expiresAt.toISOString() }),
        "EX",
        Math.max(1, Math.floor((dbSession.expiresAt.getTime() - Date.now()) / 1000))
      );
    } catch {}

    return userPayload;
  }

  /**
   * Revokes and removes the session from both Redis and PostgreSQL.
   */
  public static async invalidateSession(sessionToken: string): Promise<void> {
    if (!sessionToken) return;

    const cacheKey = `session:${sessionToken}`;
    await Promise.allSettled([
      redis.del(cacheKey),
      prisma.session.delete({ where: { sessionToken } }),
    ]);
  }
}

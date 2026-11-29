# SECURITY.md - Enterprise Security Architecture & AI Development Guidelines

This document establishes the mandatory security protocols, defensive engineering standards, and deployment hardening rules for the **NovaMart Enterprise Platform**.

Whenever an AI agent or software engineer writes, refactors, or reviews code for NovaMart—from local development to staging and production deployment—they **MUST strictly enforce and adhere to every specification in this manual**.

---

## 1. Core Threat Model & Security Principles

E-commerce and bespoke marketplace platforms are prime targets for financial fraud, customer PII theft, payment tampering, and unauthorized data access.

### The 4 Non-Negotiable Tenets:
1. **Zero Client Trust:** The client (browser/mobile app) is completely untrusted. Never rely on client-side price calculations, role checks, or field validations.
2. **Defense in Depth:** Security must exist at every tier—Network Headers, API Route Validation, Service Layer Authorization, Database Constraints, and Cache Layers.
3. **Principle of Least Privilege:** APIs, database users, and background tasks must only access the exact data scope required for their specific function.
4. **Zero Internal Exposure:** Never leak stack traces, database technology names, internal error codes, or customer PII to the browser or public API responses.

---

## 2. Secrets Management & Environment Hygiene

### Rules for AI & Developers:
- **Zero Hardcoded Secrets:** Never hardcode passwords, API keys, database connection strings, JWT secrets, or encryption keys in source code.
- **Strict `.env` Isolation:**
  - `.env`, `.env.local`, and all variations must remain in `.gitignore`.
  - Provide a sanitized `.env.example` containing only dummy keys and descriptions:
    ```bash
    DATABASE_URL="postgresql://user:password@localhost:5434/ecom_db?schema=public"
    REDIS_URL="redis://localhost:6380"
    JWT_SECRET="replace-with-minimum-32-char-random-secret"
    RAZORPAY_KEY_ID="rzp_test_..."
    RAZORPAY_KEY_SECRET="your-secret-here"
    ```
- **Build-Time Secret Leakage Prevention:**
  - Prefix client-accessible environment variables with `NEXT_PUBLIC_` **only** if they are genuinely public (e.g. `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`).
  - Never prefix database credentials, webhook secrets, or private keys with `NEXT_PUBLIC_`.

---

## 3. Financial Integrity & Payment Security (Zero-Tampering Law)

### A. Server-Side Price Calculation (Absolute Rule)
- **Forbidden:** Accepting `totalAmount`, `subtotal`, `discountPrice`, or `shippingFee` from the client request body.
- **Mandatory Flow:**
  1. Client sends only: `items: [{ serviceId, quantity, selectedOptions }]`.
  2. Server fetches authentic item prices directly from the database/service layer.
  3. Server calculates base price, add-ons (cotton astar, pads, custom sleeves), taxes (GST 18%), and shipping server-side.
  4. Server generates the final cryptographically signed order amount.

### B. Payment Webhook Verification (HMAC SHA-256)
- When integrating payment gateways (Razorpay, Stripe, Cashfree):
  - Always verify the gateway's digital signature using your secret webhook key before marking any order as `paid`.
  - Use timing-safe string comparison (`crypto.timingSafeEqual`) to prevent timing attack vulnerabilities.
  ```typescript
  import crypto from "crypto";

  export function verifyWebhookSignature(payload: string, signature: string, secret: string): boolean {
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(payload)
      .digest("hex");
    
    return crypto.timingSafeEqual(
      Buffer.from(expectedSignature, "utf8"),
      Buffer.from(signature, "utf8")
    );
  }
  ```

### C. Idempotency & Double-Charge Prevention
- Every payment initialization and wallet transaction must support an `idempotencyKey` stored in Redis with a 5-minute TTL.
- If a user rapidly double-clicks "Pay Now", the second request must return the existing transaction state rather than creating duplicate charges.

### D. PCI-DSS Compliance
- **Never** accept, store, transmit, or log raw credit card numbers, CVVs, or net banking passwords.
- Always use tokenizer SDKs (Razorpay Checkout, Stripe Elements) where sensitive card data never touches our application servers.

---

## 4. Authentication, Authorization & Session Security

### A. Cookie & Token Security
- All session and JWT authentication tokens must be stored in **`httpOnly`** cookies:
  ```typescript
  cookies().set({
    name: "auth_token",
    value: token,
    httpOnly: true, // Prevents JavaScript theft via XSS
    secure: process.env.NODE_ENV === "production", // HTTPS only
    sameSite: "lax", // Protects against CSRF
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 Days
  });
  ```
- **Never** store access tokens or sensitive customer records in `localStorage` or `sessionStorage`.

### B. Prevention of IDOR (Insecure Direct Object Reference)
- Never rely on IDs sent by the client without verifying ownership.
- **Bad:**
  ```typescript
  // VULNERABLE: Any logged-in user can view any order by changing orderId in URL
  const order = await db.order.findUnique({ where: { id: params.orderId } });
  ```
- **Secure (Tenant & User Ownership Bounded):**
  ```typescript
  // SECURE: Enforces that the order belongs to the authenticated user OR session
  const order = await db.order.findFirst({
    where: {
      id: params.orderId,
      userId: authenticatedSession.userId,
    },
  });
  if (!order) return Response.json({ error: "Order not found" }, { status: 404 });
  ```

### C. Role-Based Access Control (RBAC)
- Three distinct authorization tiers:
  1. `CUSTOMER`: Can only access their own orders, measurement profiles, and cart.
  2. `TAILOR_PARTNER`: Can only view jobs assigned to their atelier and their own weekly payouts.
  3. `ADMIN`: Full operational oversight across order fulfillment, catalog, and refunds.
- Route handlers must explicitly verify role boundaries before executing any logic.

---

## 5. Input Validation, Injection Defense & Sanitization

### A. Strict Schema Validation (Zod)
Every route handler receiving JSON payloads or query parameters must parse them through a strict Zod schema:
```typescript
import { z } from "zod";

export const CreateTailorBookingSchema = z.object({
  serviceId: z.string().uuid("Invalid service ID"),
  measurementMethod: z.enum(["sample_garment", "online_custom", "home_visit"]),
  customOptions: z.object({
    neckStyle: z.string().max(50).optional(),
    sleeveStyle: z.string().max(50).optional(),
    liningOption: z.enum(["pure_cotton", "crepe", "none"]),
  }),
  customerPhone: z.string().regex(/^[6-9]\d{9}$/, "Invalid 10-digit Indian phone number"),
});
```

### B. SQL & NoSQL Injection Defense
- **PostgreSQL / Prisma:** Always use Prisma's strongly typed queries. Never construct raw SQL strings using string concatenation or template literals (`$queryRawUnsafe` with dynamic variables is strictly forbidden).
- **MongoDB / Mongoose:** Sanitize queries using standard property matches. Disallow operators (`$where`, `$regex`, `$gt`) injected directly from untyped user input.

### C. Cross-Site Scripting (XSS) Prevention
- React automatically escapes strings in JSX.
- Never use `dangerouslySetInnerHTML` unless explicitly sanitized using `DOMPurify` or `sanitize-html`.
- When rendering user-submitted tailor reviews or customization notes, treat them as plain text.

---

## 6. Denial of Service (DoS) & Rate Limiting

Sensitive endpoints must have Redis-backed rate limiting configured:

| Route Type | Purpose | Rate Limit Threshold |
| :--- | :--- | :--- |
| `/api/auth/send-otp` | Prevents SMS bombing & wallet drain | 3 requests per 10 minutes per IP/Phone |
| `/api/auth/verify-otp` | Prevents OTP brute force | 5 failed attempts per 15 minutes |
| `/api/checkout/*` | Prevents card testing fraud | 10 requests per minute per IP |
| `/api/tailors` (Search) | Public discovery | 60 requests per minute per IP |

Payload size limits must be enforced in Next.js route handlers (`maxBodySize: 1mb` for standard JSON, `maxBodySize: 5mb` for image uploads).

---

## 7. File Upload Security (Customer Inspiration & Fitting Photos)

When customers upload reference photos or tailors upload finished outfit proofs:

1. **Strict File Type Whitelist:**
   - Allow **only**: `image/jpeg`, `image/png`, `image/webp`.
   - Strictly forbid: `.svg` (can contain embedded JavaScript XML), `.html`, `.exe`, `.sh`, `.pdf`.
2. **Magic Byte Verification:**
   - Never trust the client-provided file extension or `file.type` header. Verify the initial binary magic bytes (e.g. `FF D8 FF` for JPEG, `89 50 4E 47` for PNG).
3. **Randomized File Names & Path Traversal Prevention:**
   - Always strip original filenames. Generate random UUIDs:
     ```typescript
     const secureFilename = `${crypto.randomUUID()}.webp`;
     ```
   - Never use user-supplied filenames in disk write paths (prevents `../../etc/passwd` path traversal attacks).
4. **Isolated Storage:**
   - Store images in private S3 / Cloudflare R2 / GCS buckets and serve via CDN or short-lived presigned URLs. Never serve user uploads directly from the application server filesystem.

---

## 8. HTTP Security Headers & Network Hardening

In `next.config.mjs` (for both `apps/web` and `apps/admin`), configure production security headers:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false, // Prevents X-Powered-By: Next.js leakage (Law 1)
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "DENY" }, // Anti-Clickjacking
          { key: "X-Content-Type-Options", value: "nosniff" }, // Anti-MIME Sniffing
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
    ];
  },
};
```

---

## 9. Customer Privacy & Indian DPDP Act Compliance

NovaMart handles sensitive personal information (body measurements, home addresses, phone numbers).

- **Measurement Privacy:** A customer's blouse/suit measurement profile is private personal data. It must never be exposed publicly or accessible to unauthenticated users.
- **Phone Masking:**
  - In public tailor reviews or sample proofs, customer names must be masked (e.g., *"Pooja S., Jaipur"* instead of full legal names).
  - Phone numbers displayed on physical shipping labels must mask middle digits: `+91 98****1234`.
- **Data Retention & Deletion:**
  - Provide an option for customers to permanently delete their saved measurement profiles and uploaded body reference photos.

---

## 10. The AI Security Pre-Flight Checklist

Before an AI agent or engineer commits or deploys any code, verify:
- [ ] **No Secrets in Code:** Scanned `git diff` for hardcoded API keys, tokens, or local credentials.
- [ ] **Server-Side Calculations:** All monetary figures, order subtotals, and taxes are computed on the server.
- [ ] **Input Sanitization:** Every API route validates request bodies using Zod schemas.
- [ ] **Authentication & IDOR Guard:** All mutations verify `userId` against the authenticated session.
- [ ] **SQL/NoSQL Injection Safety:** No raw concatenated query strings.
- [ ] **CORS & CSRF Defenses:** `httpOnly`, `sameSite: 'lax'`, and appropriate origin controls enabled.
- [ ] **Error Obfuscation:** Error messages return user-friendly commercial copy without leaking server stack traces.
- [ ] **Port Isolation:** Dev environment strictly honors Postgres `5434`, Mongo `27018`, Redis `6380`, Web `3000`, Admin `3001`.

---
*Follow this security specification unconditionally across all NovaMart repositories and deployment pipelines.*

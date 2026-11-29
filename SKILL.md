---
name: ecom-platform-guide
description: Instructions and operational procedures for developing, testing, maintaining, and scaling the NovaMart enterprise e-commerce platform.
---

# E-Commerce Platform Engineering Skill Guide

This skill guides AI agents and engineers on how to build, maintain, and scale the **NovaMart Enterprise E-Commerce Platform**.

---

## 1. Architecture Quick Reference

- **Monorepo Root**: Turborepo with `pnpm` workspaces (`apps/*`, `packages/*`).
- **Storefront App (`apps/web`)**: Next.js 15, React 19, Tailwind CSS, Zustand client store, Port `3000`.
- **Admin App (`apps/admin`)**: Next.js 15, Operations, OMS, Catalog, Fulfillment, Port `3001`.
- **Shared Data Contracts (`packages/types`)**: `@ecom/types` exports interfaces (`Product`, `Order`, `CartItem`, `Category`, `UserAddress`).
- **Docker Stack (`docker/docker-compose.yml`)**:
  - PostgreSQL 16 on Host Port `5434`
  - MongoDB 7.0 on Host Port `27018`
  - Redis 7 on Host Port `6380`

---

## 2. Standard Procedures

### Procedure A: Adding a New Storefront Feature
When introducing a new feature (e.g., Wishlist, Product Reviews, or User Addresses):
1. **Define TypeScript Contract**:
   - Add the interface in `packages/types/src/index.ts`.
   - Run `pnpm --filter @ecom/types build` (or verify types).
2. **Implement Server-side Service**:
   - Create or update `apps/web/src/services/server/<feature>.service.ts`.
   - Encapsulate business logic, validations, and storage lookups.
3. **Expose API Endpoint**:
   - Create route handler `apps/web/src/app/api/<feature>/route.ts`.
   - Delegate processing immediately to the server service.
4. **Implement Client-side Service**:
   - Add caller method in `apps/web/src/services/client/<feature>.client.ts` using `ApiClient`.
5. **Build UI Component**:
   - Use Tailwind CSS with responsive classes (`sm:`, `md:`, `lg:`).
   - Ensure clean customer-facing copy without disclosing internal tech names.

---

### Procedure B: Adding an Admin Management Workflow
When adding new operations functionality to `apps/admin`:
1. Place components in `apps/admin/src/components/dashboard/`.
2. Add corresponding navigation tab in `apps/admin/src/components/layout/AdminSidebar.tsx`.
3. Wire state and event handlers in `apps/admin/src/app/page.tsx`.
4. Ensure real-time optimistic state mutations so operators receive instant feedback upon taking actions (e.g., updating order fulfillment status or adding products).

---

### Procedure C: Database Integration Guide (Phase 2 Roadmap)
When migrating from mock storage to live databases:
1. **PostgreSQL with Prisma**:
   - Initialize Prisma in `packages/database` or `apps/web/prisma/schema.prisma`.
   - Models: `User`, `Order`, `OrderItem`, `Transaction`, `InventoryStock`.
   - Connection URL: `env("DATABASE_URL")` pointing to `localhost:5434`.
2. **MongoDB with Mongoose**:
   - Connection URI: `env("MONGODB_URI")` pointing to `localhost:27018`.
   - Models: `ProductCatalog` (flexible attributes: `size`, `ram`, `gpu`, `color`), `ProductReview`, `AuditLog`.
3. **Redis Integration (`ioredis`)**:
   - Connection URL: `env("REDIS_URL")` pointing to `localhost:6380`.
   - Use for cart session caching and high-speed product detail lookups.

---

## 3. Strict Verification Checklist (Run Before Every Commit)

Before marking any task as complete:
- [ ] **Build Check**: Run `pnpm build` across the monorepo to ensure zero TypeScript or build errors.
- [ ] **Zero Tech Leak Check**: Verify no customer-facing page mentions internal technology (Postgres, Mongo, Redis, Next.js, Docker).
  ```bash
  grep -rnE "PostgreSQL|MongoDB|Redis|Next.js|Turborepo" apps/web/src/app/
  ```
- [ ] **CSS Compilation Check**: Verify that `postcss.config.js` uses CommonJS (`module.exports`) and stylesheet loads with HTTP 200.
- [ ] **Port Integrity**: Verify `apps/web` stays on `3000` and `apps/admin` stays on `3001`.
- [ ] **Git Tracking**: Stage files and commit with conventional commit format (`feat:`, `fix:`, `style:`, `refactor:`).

# AGENTS.md - Developer & Agent Instructions for NovaMart Platform

This document outlines the architectural standards, security rules, conventions, and operational workflows for AI agents (including Gemini) working on this repository.

---

## 1. Project Overview & Architecture

NovaMart is an enterprise-scale e-commerce platform architected as a **Turborepo + pnpm monorepo**.

```
ecom/
├── apps/
│   ├── web/                    # Customer Storefront (Next.js 15, Tailwind, Zustand) -> Port 3000
│   └── admin/                  # Operations & Admin Portal (Next.js 15, Tailwind) -> Port 3001
├── packages/
│   ├── types/                  # Shared TypeScript data contracts (@ecom/types)
│   └── typescript-config/      # Standardized tsconfig presets (@ecom/typescript-config)
├── docker/
│   └── docker-compose.yml      # Multi-database container stack
├── .env.example & .env         # Environment configuration
├── pnpm-workspace.yaml         # PNPM workspaces configuration
├── turbo.json                  # Turborepo task pipeline
├── AGENTS.md                   # This instruction file
└── SKILL.md                    # Core operational procedures and development workflows
```

---

## 2. Critical Rules & Guardrails for Agents

### ⚠️ Rule 1: Zero Internal Technology Disclosure in UI (STRICT)
- **NEVER** mention internal technologies (such as PostgreSQL, MongoDB, Redis, Next.js, Docker, Turborepo, or project phases) anywhere in user-facing UI copy, labels, tooltips, or footers.
- All storefront copy must read as a high-end, commercial, production-ready e-commerce store (e.g., "100% Authentic", "Fast Express Shipping", "Secure 256-Bit SSL Payments").
- In `next.config.mjs`, keep `poweredByHeader: false` to avoid leaking server technology in HTTP headers.

### ⚠️ Rule 2: Strictly Decoupled Ports (Host Port Conflict Prevention)
To avoid collisions with other projects running on the developer's machine:
- **Customer Storefront:** Port `3000`
- **Admin Operations Portal:** Port `3001`
- **PostgreSQL:** Port `5434` (mapped to container 5432)
- **MongoDB:** Port `27018` (mapped to container 27017)
- **Redis:** Port `6380` (mapped to container 6379)
*Do NOT revert database ports back to default 5432, 27017, or 6379.*

### ⚠️ Rule 3: Strict Service Layer Pattern
- **Never** write direct database queries or raw array operations inside route handlers (`app/api/**/route.ts`) or UI components.
- Always use the dedicated Service Layer:
  - **Backend Logic:** `apps/web/src/services/server/` (`product.service.ts`, `cart.service.ts`, `order.service.ts`).
  - **Frontend Fetching:** `apps/web/src/services/client/` (`api.client.ts`, `product.client.ts`).

### ⚠️ Rule 4: Secret Management & Git Safety
- Never commit `.env` or any secret API keys.
- Keep `.gitignore` updated for `.env`, `docker/data/`, `.next/`, `node_modules/`, and build artifacts.

---

## 3. Database Segregation Strategy

| Database | Role & Purpose | What Data Belongs Here? |
| :--- | :--- | :--- |
| **PostgreSQL 16** (Relational / ACID) | Financial & Relational Ledger | Users, Authentication, Wallets, Orders, Invoices, Strict Inventory Count |
| **MongoDB 7.0** (Document Store) | Flexible Product Catalog | Multi-attribute Catalog (RAM, Size, Colors), Customer Reviews, Audit Activity Logs |
| **Redis 7** (In-Memory Cache) | Low-latency Operations | Cart Sessions, Auth Token Cache, Rate Limiting, Frequently Viewed Products |

---

## 4. Development Commands & Workflow

```bash
# 1. Start all databases in background
docker compose --env-file .env -f docker/docker-compose.yml up -d

# 2. Stop databases
docker compose -f docker/docker-compose.yml down

# 3. Start both Storefront (3000) and Admin (3001) concurrently
pnpm dev

# 4. Start only Storefront
pnpm --filter web dev

# 5. Start only Admin Portal
pnpm --filter admin dev

# 6. Typecheck and build verification across all packages
pnpm build

# 7. Add dependencies to specific apps
pnpm --filter web add <package-name>
pnpm --filter admin add <package-name>
```

---

## 5. Coding Standards & Conventions

- **Language:** TypeScript (Strict mode).
- **Styling:** Tailwind CSS with utility classes; standard `postcss.config.js` with `module.exports` (do NOT use `.mjs` for PostCSS).
- **Icons:** `lucide-react`.
- **State Management:** Zustand for lightweight client state (Cart, Wishlist).
- **Types:** Define all cross-app entities (Product, Category, Order, CartItem, Address) in `packages/types/src/index.ts` and import via `@ecom/types`.

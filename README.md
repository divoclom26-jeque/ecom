# NovaMart Enterprise | Scalable E-Commerce Platform

A production-grade, highly scalable e-commerce platform architecture built as an enterprise monorepo using **Turborepo** and **pnpm workspaces**.

> 📖 **AI Agent & Developer Master Index:** Read [`MASTER_INDEX.md`](./MASTER_INDEX.md) (or `master.md`) for the complete central directory of all engineering, design, security, and algorithmic specifications.

---

## 🏛️ Enterprise Architecture Overview

```
ecom/
├── apps/
│   ├── web/                    # Next.js 15 Storefront (App Router, React 19, Tailwind CSS, Zustand)
│   └── admin/                  # [Phase 5] Admin & Merchant Dashboard
├── packages/
│   ├── types/                  # Shared TypeScript models (Product, Cart, Order, User)
│   ├── typescript-config/      # Standardized tsconfig presets across apps
│   └── database/               # [Phase 2] Prisma (Postgres) & Mongoose (MongoDB) client
├── docker/
│   └── docker-compose.yml      # Local orchestration for PostgreSQL, MongoDB, and Redis
├── pnpm-workspace.yaml         # PNPM workspace definition
├── turbo.json                  # Turborepo task pipeline (caching & execution)
└── package.json                # Root package configuration
```

---

## 🛠️ Tech Stack & Database Segregation Strategy

| Technology | Purpose in Platform | Why Chosen? |
| :--- | :--- | :--- |
| **Next.js 15 (App Router)** | Storefront & Server-Side APIs | Industry-standard SSR & SSG for maximum SEO ranking, LCP performance, and dynamic social preview cards (OG tags). |
| **Tailwind CSS + Lucide** | Styling & UI Componentry | Clean, utility-first responsive design, zero runtime overhead. |
| **Zustand** | Client-Side State Management | Ultra-lightweight reactive cart and wishlist store with zero boilerplate. |
| **PostgreSQL 16** | Relational / ACID Core | Handles transactions, user accounts, orders, invoices, and strict stock inventory. |
| **MongoDB 7.0** | Flexible Product Catalog | Handles schema-agnostic product attributes, multi-variant specs, logs, and reviews. |
| **Redis 7** | High-Speed Cache & Sessions | Fast cart caching, session tokens, product caching, and rate limiting. |
| **Docker Compose** | Multi-container Local Setup | One-click environment bootstrap for Postgres, MongoDB, and Redis. |
| **Turborepo + pnpm** | Monorepo Pipeline | Fast parallel builds, dependency sharing, and modular package separation. |

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: `>= 18.0.0` (Detected `v24.21.0`)
- **pnpm**: `>= 10.0.0` (Detected `12.14.0`)
- **Docker & Docker Compose**: (Detected `v29.1.3` / `v2.40.3`)

### 2. Start the Databases & Cache (Docker)
Run the following command to spin up PostgreSQL, MongoDB, and Redis in isolated containers:
```bash
docker compose -f docker/docker-compose.yml up -d
```

To stop containers:
```bash
docker compose -f docker/docker-compose.yml down
```

### 3. Run the Development Server
Install dependencies (if not already done):
```bash
pnpm install
```

Start all apps in development mode:
```bash
pnpm dev
```
The storefront will be live at: **`http://localhost:3000`**

---

## 📦 Features Implemented in Phase 1 (MVP UI & Foundation)
- [x] **Monorepo Structure**: Turborepo + pnpm workspaces configured.
- [x] **Docker Infrastructure**: `docker-compose.yml` for PostgreSQL (`5432`), MongoDB (`27017`), and Redis (`6379`).
- [x] **Shared Package `@ecom/types`**: Type-safe contracts for Products, Categories, Cart, Orders, and Addresses.
- [x] **Modern Storefront Header**: Brand logo, global search bar, cart item counter, and responsive mobile navigation.
- [x] **Hero Section**: Architectural status pills and high-impact hero call-to-action banner.
- [x] **Interactive Product Catalog**: Realtime search filtering, dynamic category pills (Electronics, Fashion, Gaming, Home).
- [x] **Product Card with Hover States**: Discount badges, customer star ratings, dual-image hover preview, and instant Add to Cart.
- [x] **Product Quick View Modal**: High-res multi-angle photo gallery, dynamic specifications breakdown, and quantity selector.
- [x] **Slide-Out Cart Drawer**:
  - Live quantity adjustment (`+` / `-`) and item removal.
  - Dynamic Free Shipping progress tracker (Free delivery above ₹999).
  - Accurate breakdown: Subtotal + Estimated Shipping + 18% GST + Grand Total.
  - Interactive Mock Checkout flow.
- [x] **API Endpoints**:
  - `/api/health`: Healthcheck & architecture status.
  - `/api/products`: Filterable REST API for products.

---

## 🗺️ Next Steps Roadmap
- **Phase 2**: Connect PostgreSQL via Prisma ORM & MongoDB via Mongoose; replace mock data with live database queries.
- **Phase 3**: User Authentication (NextAuth / JWT) with Customer & Admin roles.
- **Phase 4**: Payment Gateway (Razorpay / Stripe) integration and order receipt generation.
- **Phase 5**: Merchant / Admin Dashboard (`apps/admin`) for product creation and order status updates.
- **Phase 6**: ElasticSearch / Algolia indexing, Redis caching layer, and CDN optimizations.

# AGENTS.md - Senior Developer & Staff Engineer AI Instructions for NovaMart

This specification defines the exact mental models, architectural laws, security boundaries, and operational protocols required when an AI agent (including Gemini) works on the **NovaMart Enterprise Platform**.

> **MASTER SPECIFICATION INDEX:** Read [`MASTER_INDEX.md`](./MASTER_INDEX.md) (or `master.md` / `index.md`) for the complete central directory and routing map of all domain manuals.
> **Ground Business Reality & Domain Bible:** Read [`GROUND_REALITY.md`](./GROUND_REALITY.md) for deep field research on how Indian local tailors, customer psychology, reverse logistics, the 2-inch margin law, and unit economics operate on the ground.
> **Enterprise UI Guidelines:** Read [`UI_GUIDELINES.md`](./UI_GUIDELINES.md) (or `ui.md`) for frontend design, 8-point spatial rhythm, 6 component states, and mobile ergonomics.
> **Enterprise Security Manual:** Read [`SECURITY.md`](./SECURITY.md) for strict defensive engineering, zero-tampering payment laws, secrets hygiene, IDOR protection, and DPDP Act compliance.
> **Recommendation & Matching Engine:** Read [`RECOMMENDATION_ALGORITHMS.md`](./RECOMMENDATION_ALGORITHMS.md) for customer-tailor match scores, fabric compatibility models, Bayesian ratings, and smart bundle affinity algorithms.
> **AI Guardrails & Anti-Hallucination Protocol:** Read [`AI_GUARDRAILS.md`](./AI_GUARDRAILS.md) (or `guardrails.md`) for strict documentation-first coding, zero random libraries without permission, and self-correction rules.
> **Git, GitHub & DevOps Protocols:** Read [`GIT_AND_DEVOPS.md`](./GIT_AND_DEVOPS.md) (or `git.md` / `devops.md`) for atomic commits, branch pruning, conflict resolution, Docker orchestration, and CI/CD deployment safety.

---

## 1. The Senior Developer Philosophy for AI Collaboration

Senior and Staff Engineers do not use AI as a magic code generator; they treat AI as a **high-speed pair programmer and execution engine bounded by strict contracts**.

### Core Tenets:
1. **Deterministic over Guesswork:** Never assume business rules or database schemas. When requirements are ambiguous, stop and ask clarifying questions instead of hallucinating logic.
2. **The "Plan-Act-Verify-Commit" Loop:**
   - **Plan:** Present an architectural summary and list of touched files before writing code.
   - **Act:** Execute surgical, modular changes adhering to design patterns. Never overwrite an entire 300-line file when a 5-line diff suffices.
   - **Verify:** Run actual builds (`pnpm build`), lint checks, and runtime curls before declaring completion.
   - **Commit:** Create atomic, conventional Git commits with clean diffs.
3. **Least Privilege Context:** Do not touch or refactor unrelated files outside the specific task scope.
4. **Zero Technical Debt Policy:** Every new API route must use the Service Layer. Every new entity must have TypeScript data contracts.

---

## 2. Architectural Laws (Strict Non-Negotiables)

### ⚠️ Law 1: Absolute Zero Internal Technology Disclosure in UI
- **Strict Rule:** End users must NEVER see internal stack names (PostgreSQL, MongoDB, Redis, Next.js, Turborepo, Docker, Monorepo, or Project Phase numbers) in user-facing UI, tooltips, footers, or copy.
- Storefront copy must read as a premium, commercial consumer brand (*"100% Authentic", "Fast Express Shipping", "Secure 256-Bit SSL Payments"*).
- Ensure `poweredByHeader: false` in `next.config.mjs` to prevent server header leakage.

### ⚠️ Law 2: Strict Service Layer Pattern (Separation of Concerns)
- **UI Components (`components/`):** Purely presentational and user-interaction state. No database queries, no direct third-party fetch calls.
- **Route Handlers (`app/api/**/route.ts`):** Only handle HTTP parsing, schema validation, and status codes. Immediately delegate business logic to backend services.
- **Backend Services (`services/server/`):** Own all business calculations (taxes, shipping rules, inventory checks, database queries).
- **Client Services (`services/client/`):** Centralized, typed API clients for making fetch calls from the UI.

### ⚠️ Law 3: Isolated Network Ports & Conflict Prevention
To ensure NovaMart runs seamlessly alongside any other local projects:
- **Storefront Node:** `http://localhost:3000`
- **Admin Operations Node:** `http://localhost:3001`
- **PostgreSQL 16:** Host Port `5434` (mapped to container 5432)
- **MongoDB 7.0:** Host Port `27018` (mapped to container 27017)
- **Redis 7:** Host Port `6380` (mapped to container 6379)
*Never revert database ports back to default 5432, 27017, or 6379.*

### ⚠️ Law 4: Strict Type Safety & Single Source of Truth
- **Zero `any`:** All data models (`Product`, `Order`, `CartItem`, `Category`, `UserAddress`) must be defined in `packages/types/src/index.ts` and imported via `@ecom/types`.
- Never duplicate types across apps. If `apps/admin` and `apps/web` both use an entity, it belongs in `@ecom/types`.

### ⚠️ Law 5: Secret Management & Git Hygiene
- Never commit `.env` or any production secrets, API tokens, or credentials.
- Keep `.gitignore` strictly updated for `.env`, `docker/data/`, `.next/`, `node_modules/`, and `.turbo/`.

### ⚠️ Law 6: Absolute Zero Dark Theme & Dark Canvas Policy
- **Strict Mandate:** Storefront pages, dashboards, modals, banners, and components must NEVER use dark mode or dark canvas backgrounds (`bg-slate-900`, `bg-slate-950`, `bg-black`, `bg-zinc-900`, `bg-gray-900`). Dark themes are **permanently restricted**.
- The entire design language must be 100% **Light, Warm, Radiant, and Royal Indian Bespoke Luxury**:
  - Backgrounds: Warm ivory, pearl cream, soft stone (`bg-[#fffdfa]`, `bg-amber-50/40`, `bg-stone-50`).
  - Cards & Modals: Crisp elevated white (`bg-white`) with warm borders (`border-stone-200`, `border-amber-200/70`) and soft ambient shadows (`shadow-sm`, `shadow-md`, `shadow-xl`).
  - Accents: Royal amber, terracotta, warm saffron (`amber-600`, `orange-600`, `amber-500`).
  - Typography: Deep charcoal/slate (`text-slate-900`, `text-stone-900`, `text-slate-700`) for flawless WCAG AAA readability and contrast.

### ⚠️ Law 7: Absolute Zero Hardcoded Mock Data & Real Database Persistence Mandate
- **Strict Prohibition:** Hardcoded in-memory mock datasets (`mockProducts.ts`, `mockTailors.ts`, `mockAdminData.ts`, inline fake arrays in UI components, mock recommendation lists, hardcoded capacity meters) are **permanently banned and prohibited across all workspaces**.
- AI agents and developers MUST NEVER introduce mock arrays, fictional constant objects, or in-memory fallback datasets.
- **Single Source of Truth (Database):** All entities (Products, Fabrics, Tailors, Stitching Services, Orders, Categories, Measurement Profiles, Bundles) must exist in and be queried from real database tables/collections (PostgreSQL 16 via Prisma ORM / MongoDB 7.0 / Redis 7).
- **Service Layer Architecture:** All server services (`product.service.ts`, `tailor.service.ts`, `order.service.ts`, `recommendation.service.ts`) must execute live database queries (`prisma.<model>.findMany()`, etc.) and return real records.
- **Database Seeding Mandate:** All demo, initial, and test datasets must be provisioned exclusively via official database seeds (`prisma/seed.ts` executed with `pnpm db:seed`) directly into PostgreSQL/MongoDB, never hardcoded into client or server TS/TSX source code.


---

## 3. Database Segregation Strategy

| Database | Technology | Architectural Role | What Data Lives Here? |
| :--- | :--- | :--- | :--- |
| **Relational (ACID)** | **PostgreSQL 16** (Prisma ORM) | Financial Ledger & Transactions | Users, Auth, Wallets, Orders, Invoices, Strict Stock Counts |
| **Document Store** | **MongoDB 7.0** (Mongoose) | Flexible Multi-Category Catalog | Variant Specs (RAM, Size, Color), Product Reviews, Activity Audit Logs |
| **In-Memory Cache** | **Redis 7** (`ioredis`) | High-Speed Cache & Session Store | Cart Sessions, Auth Token Cache, Rate Limiting, High-Traffic Products |

---

## 4. Developer & Agent Commands

```bash
# 1. Start all databases in background
docker compose --env-file .env -f docker/docker-compose.yml up -d

# 2. Stop databases
docker compose -f docker/docker-compose.yml down

# 3. Start Storefront (3000) and Admin Portal (3001) concurrently
pnpm dev

# 4. Start only Storefront
pnpm --filter web dev

# 5. Start only Admin Operations Portal
pnpm --filter admin dev

# 6. Typecheck and verify production build across all workspaces
pnpm build

# 7. Add dependencies to specific apps
pnpm --filter web add <package-name>
pnpm --filter admin add <package-name>
```

---

## 5. Coding Standards & Styling Conventions

- **Enterprise UI Instructions:** Refer to and strictly enforce [`UI_GUIDELINES.md`](./UI_GUIDELINES.md) (or `ui.md`) for all frontend design, components, typography scales, 8-point spatial rhythm, 6 component states, and mobile ergonomics.
- **Language:** TypeScript (Strict mode enabled, `isolatedModules: true`).
- **Styling:** Tailwind CSS with utility classes; standard `postcss.config.js` using CommonJS (`module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } }`). Never use `.mjs` for PostCSS in this monorepo to avoid dev server stylesheet race conditions.
- **Icons:** `lucide-react` (tree-shakeable named imports).
- **State Management:** Zustand for client stores (`useCartStore.ts`).
- **Defensive API Design:** All routes must return standard envelope `{ success: boolean, data?: T, error?: string }` with appropriate HTTP status codes (400, 401, 403, 404, 500).

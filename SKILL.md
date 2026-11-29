---
name: senior-engineer-ai-playbook
description: Senior Developer operational procedures, prompting protocols, and quality verification workflows for developing and scaling enterprise platforms with AI.
---

# Senior Engineer AI Playbook & Operational Procedures

This operational skill document captures the exact methodologies, mental frameworks, and instruction protocols used by **Senior and Staff Engineers** to command AI coding agents with zero regressions, zero hallucinations, and enterprise-grade consistency.

---

## 🧠 Part 1: How Senior Developers Instruct & Work with AI

Senior developers do not write vague prompts like *"make an e-commerce website"*. They provide **tight scope, explicit boundary constraints, design patterns, and acceptance criteria**.

### The 5 Golden Rules of Senior Developer Prompting:
1. **Rule of Architectural Guardrails:** Explicitly define where code belongs (*"Implement this in `services/server/cart.service.ts`, do NOT write database queries inside `route.ts`"*).
2. **Rule of Invariant Preservation:** Explicitly state what NOT to touch (*"Do NOT alter database ports `5434`, `27018`, `6380`. Do NOT change `poweredByHeader: false`"*).
3. **Rule of Permission-Before-Action:** For non-trivial features, force the AI to produce a design and get review approval before generating code.
4. **Rule of Self-Verification:** Instruct the AI to verify its own work with builds, typechecks, and curls before reporting back (*"Run `pnpm build` and verify that the stylesheet loads with HTTP 200"*).
5. **Rule of Surgical Diffs:** Never accept complete file rewrites when a small edit is needed. Small diffs preserve git history and eliminate unintended side effects.

---

## 🛠️ Part 2: Step-by-Step Operational Procedures

### Protocol 1: The "Plan ➜ Act ➜ Verify ➜ Commit" Workflow
Every AI-assisted task must progress through these four distinct phases:

```
[User Request]
      │
      ▼
┌──────────────┐     1. Analyze requirements & edge cases
│   1. PLAN    │ ──▶ 2. List exact files to create/modify
└──────────────┘     3. Present architecture for user approval
      │
      ▼ (Approved)
┌──────────────┐     1. Create shared TypeScript data contracts (@ecom/types)
│    2. ACT    │ ──▶ 2. Implement Server Service business logic
└──────────────┘     3. Wire Route Handler & Client Service
      │              4. Build responsive UI components
      ▼
┌──────────────┐     1. Run typecheck and compilation (`pnpm build`)
│  3. VERIFY   │ ──▶ 2. Check HTTP status & JSON schema with `curl`
└──────────────┘     3. Run zero-tech-disclosure audit script
      │
      ▼ (Clean)
┌──────────────┐     1. Review git diff (`git diff`)
│  4. COMMIT   │ ──▶ 2. Atomic Conventional Commit (`feat:`, `fix:`, `refactor:`)
└──────────────┘     3. Present concise, user-friendly summary
```

---

### Protocol 2: The Decoupled Service Layer Pattern
When adding any new domain capability (e.g., Wishlist, Coupons, Reviews, Wallets):
1. **Step 1 - Data Contract (`packages/types/src/index.ts`):**
   - Define exact interfaces, request payloads, and response envelopes.
   - Example: `export interface Coupon { code: string; discountPercent: number; minOrderValue: number; }`
2. **Step 2 - Server Service (`apps/web/src/services/server/<feature>.service.ts`):**
   - Own all business calculations, boundary limits, and database operations.
   - Never leak internal DB implementation details to the caller.
3. **Step 3 - Route Handler (`apps/web/src/app/api/<feature>/route.ts`):**
   - Lightweight controller. Validates HTTP method, calls the Server Service, returns standard `{ success: true, data: result }`.
4. **Step 4 - Client Service (`apps/web/src/services/client/<feature>.client.ts`):**
   - Type-safe wrapper using `ApiClient.get` or `ApiClient.post`.
5. **Step 5 - UI Component (`apps/web/src/components/<feature>/`):**
   - Calls Client Service. Displays loading states, empty states, and error boundaries.

---

### Protocol 3: Zero Internal Tech Disclosure Verification
Senior engineers maintain complete commercial professionalism in user-facing applications.

Before any production commit, execute this automated regex audit:
```bash
# Must return ZERO matches inside user-facing components
grep -rnE "PostgreSQL|MongoDB|Redis|Next\.js|Turborepo|Docker|Phase [0-9]" apps/web/src/app/ apps/web/src/components/
```
If any matches appear:
- Replace technical jargon with customer value propositions (e.g., *"100% Authentic"*, *"Fast Express Shipping"*, *"256-Bit SSL Encryption"*).

---

### Protocol 4: Root Cause Analysis (RCA) & Debugging Runbook
When an error occurs (such as build failure or runtime exception):
1. **Never "Guess & Patch":** Do not apply random code changes.
2. **Check Logs First:** Inspect the exact build/runtime error stack trace.
3. **Trace the Pipeline:**
   - If styling breaks: Check `postcss.config.js` (ensure CommonJS `module.exports`) and verify `.next` cache synchronization.
   - If port conflicts occur: Run `ss -tulpn | grep <port>` to identify conflicting host processes.
   - If TypeScript complains: Check `@ecom/types` exports and `tsconfig.json` path mappings.
4. **Verify the Fix:** Re-run `curl` and `pnpm build` before marking resolved.

---

### Protocol 5: Multi-Database Integration Playbook (Phase 2 Roadmap)
When transitioning from in-memory mocks to live production databases:

1. **PostgreSQL 16 (Relational / ACID)**:
   - Tool: Prisma ORM.
   - Target Port: `5434` (mapped in `docker/docker-compose.yml`).
   - Responsibility: Financial ledger, Users, Passwords (bcrypt), Orders, Line Items, Inventory Stock Count, Invoices.
2. **MongoDB 7.0 (Document Store)**:
   - Tool: Mongoose.
   - Target Port: `27018` (mapped in `docker/docker-compose.yml`).
   - Responsibility: Flexible Catalog with multi-attributes (Electronics vs Fashion vs Groceries), Customer Reviews, System Audit Logs.
3. **Redis 7 (In-Memory Data Store)**:
   - Tool: `ioredis`.
   - Target Port: `6380` (mapped in `docker/docker-compose.yml`).
   - Responsibility: Low-latency Cart sessions, JWT token blacklisting, Rate limiting, Frequently accessed product cache.

---

## 📋 Part 3: Pre-Commit Quality Checklist
Every senior engineer requires the AI to tick off this checklist before committing:
- [ ] Monorepo build passes without errors: `pnpm build`
- [ ] No internal tech names in user-facing storefront UI
- [ ] CSS compiled properly with CommonJS PostCSS (`postcss.config.js`)
- [ ] Ports decoupled: Web on `3000`, Admin on `3001`, DBs on `5434`, `27018`, `6380`
- [ ] All shared types imported via `@ecom/types`
- [ ] `.env` file untracked in `.gitignore`
- [ ] Atomic git commit created with descriptive conventional message

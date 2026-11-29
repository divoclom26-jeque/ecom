# AI_GUARDRAILS.md - Grounded Engineering Discipline, Hallucination Prevention & Zero-Guesswork Protocol

> **CRITICAL DIRECTIVE FOR AI AGENTS (Including Gemini, Claude, GPT):**
> You are an AI. By nature of autoregressive language models, **you are prone to confident hallucinations**—inventing fictional APIs, deprecated function signatures, non-existent props, assumed database fields, and imaginary packages.
>
> **Confidence is NOT accuracy.** In this enterprise repository, guessing is considered an architectural defect. 
> Whenever you write code, refactor services, or install dependencies in NovaMart, you **MUST strictly enforce every rule in this document**.

---

## 1. The "Read Docs First" Protocol (Current Documentation over Stale Memory)

The JavaScript, TypeScript, Next.js, and React ecosystems evolve rapidly. Your training memory contains outdated patterns from 2021–2023 that are **broken or deprecated in 2024–2026**.

### Mandatory Rules:
1. **Check Installed Versions First:** Always inspect `package.json` in the target package/app before writing code. Never assume library versions.
   - NovaMart uses:
     - **Next.js 15.1+** (App Router, async request headers, Promise-based dynamic params)
     - **React 19.0+** (`useActionState`, server actions, action transitions)
     - **Tailwind CSS 3.4+** with standard CommonJS PostCSS
     - **Turborepo 2.11+**
     - **TypeScript 5.7+** (Strict mode, `isolatedModules: true`)
2. **Next.js 15 Breaking Changes (Do Not Hallucinate Next.js 13/14 Patterns):**
   - In Next.js 15, `params` and `searchParams` in server components and routes are **Promises**:
     ```typescript
     // ❌ BROKEN / DEPRECATED in Next.js 15:
     export default function Page({ params }: { params: { id: string } }) {
       const id = params.id; // Throws sync dynamic API warning/error
     }

     // ✅ CORRECT in Next.js 15:
     export default async function Page({ params }: { params: Promise<{ id: string }> }) {
       const { id } = await params;
     }
     ```
3. **Inspect Actual TypeScript Declarations (`.d.ts`):**
   - If you are unsure of a function signature, options object, or return type, **do not guess**.
   - Read the interface definition in `packages/types/src/index.ts` or inspect the library's exported `.d.ts` using `read_file` or terminal inspection.

---

## 2. The "Stop! You Are Hallucinating" Self-Correction Trigger

When an AI starts deviating, it tends to double down on hallucinations by creating complex wrapper hacks instead of diagnosing the root cause.

### Red Flags: You Are Hallucinating If:
- 🚩 You write an import from a package that does not exist in `package.json`.
- 🚩 You invent a prop on a component (e.g. `<Image priorityMode="high" />` or `<Link activeClassName="..." />`).
- 🚩 You assume a database model has a column without checking `packages/types/src/index.ts` or `schema.prisma` (e.g. assuming `s.category` when the typed field is `s.garmentType`).
- 🚩 You get a TypeScript error and you try to fix it using `as any` or `@ts-ignore`.
- 🚩 A build fails, and you start modifying 5 unrelated files instead of reading the single line where the type failed.

### The Immediate Self-Correction Protocol:
Whenever you catch yourself in any of the red flags above:
1. **STOP IMMEDIATELY.** Do not write another line of speculative code.
2. **Acknowledge the Hallucination:** State clearly: *"I was hallucinating the existence of X. Let me inspect the actual data contract."*
3. **Read the Source of Truth:**
   - Run `pnpm build` or check compiler output to see the exact file and line number.
   - Open and read the real type definition in `packages/types/src/index.ts`.
4. **Make the Surgical Fix:** Correct the single offending identifier without touching unrelated code.

---

## 3. Strict Zero-Random-Library Mandate (No Dependencies Without Permission)

Amateur AI development bloats `node_modules` with fragile, unvetted, redundant npm libraries.

### ⚠️ Absolute Rule:
**NEVER run `pnpm add`, `npm install`, or `yarn add` without explicit user permission.**

### The 3-Step Dependency Elimination Test:
Before even asking the user to install a new package, you must test:

1. **Can Modern JavaScript / Node.js Standard Library Do It?**
   - Need unique IDs? Use native `crypto.randomUUID()`. Do NOT install `uuid`.
   - Need HTTP requests? Use native `fetch()`. Do NOT install `axios`.
   - Need date formatting? Use native `Intl.DateTimeFormat`. Do NOT install `moment` or `date-fns` for basic dates.
   - Need deep clone? Use native `structuredClone()`. Do NOT install `lodash.clonedeep`.
2. **Is a Tool Already Installed in the Monorepo?**
   - Styling & Class merging? `clsx` and `tailwind-merge` are already installed.
   - Icons? `lucide-react` is already installed.
   - Client state? `zustand` is already installed.
3. **If a Package is Truly Required (e.g., Razorpay SDK, Prisma, Sharp, Mongoose):**
   - You MUST pause and ask the user:
     > *"To implement [Feature], I recommend the official library `[package-name]`. It is required because [technical reason]. Existing packages cannot support this because [reason]. May I proceed with running `pnpm --filter [app] add [package-name]`?"*
   - Wait for explicit user confirmation before executing the installation command.

---

## 4. The Absolute Ban on Hardcoded Mock Data & Mandatory Real Database Persistence

Amateur AI code generation frequently takes shortcuts by inserting hardcoded arrays, inline mock objects, and fake constants instead of integrating with the database. **This is permanently banned in NovaMart.**

### Strict Non-Negotiable Rules:
1. **Zero In-Memory Mock Arrays:**
   - NEVER create or export mock arrays (`const MOCK_... = []`) in components, services, or data files.
   - NEVER hardcode inline product cards, tailor reviews, bundle combinations, or capacity meters in UI files.
2. **Mandatory Real Database Persistence:**
   - Every entity (Products, Tailors, Services, Orders, Categories, Measurements, Bundles) MUST have a Prisma model in `packages/database/prisma/schema.prisma`.
   - All backend services must query the PostgreSQL database (`prisma.<entity>.findMany(...)`) or MongoDB.
   - Frontend components must fetch data from typed API routes or server actions connected to the Service Layer.
3. **Database Seeding Over Code Hardcoding:**
   - If initial, demo, or testing data is required, it must be authored in `packages/database/prisma/seed.ts` and seeded into PostgreSQL via `pnpm db:seed`.
   - The application runtime MUST query the database, never local static JSON/TS arrays.

---

## 5. The Plan-Act-Verify-Commit Discipline

Every single modification must follow this rigorous 4-step loop:

```mermaid
flowchart LR
    Plan["1. Plan<br>Check Types & Docs"] --> Act["2. Act<br>Surgical Diffs"]
    Act --> Verify["3. Verify<br>pnpm build & curl"]
    Verify --> Commit["4. Commit<br>Atomic Git Push"]
```

1. **Plan:**
   - Locate the target file and read its existing structure.
   - Verify the relevant contracts in `packages/types/src/index.ts`.
   - Formulate a clear, surgical diff strategy.
2. **Act:**
   - Make modular, minimal changes.
   - Never replace an entire 300-line file when a 5-line edit is needed.
   - Preserve existing formatting, imports, and component conventions.
3. **Verify:**
   - Run `pnpm build` across the monorepo to ensure zero TypeScript errors.
   - Test endpoints with `curl` or runtime checks to verify `HTTP 200 OK`.
   - Verify that no static assets return `404 Not Found`.
4. **Commit:**
   - Create clean, conventional Git commits (`feat:`, `fix:`, `docs:`, `refactor:`).
   - Push to remote only upon user request or completion of milestone.

---

## 6. Technology Document Quick-References for NovaMart

When working on these specific subsystems, follow these verified rules:

| Technology | Ground Rule / Current Constraint |
| :--- | :--- |
| **Next.js 15 App Router** | Dynamic route `params` are Promises. Server Actions must be declared with `'use server'`. `poweredByHeader: false` in `next.config.mjs`. |
| **Tailwind CSS** | Use standard CommonJS `postcss.config.js`. Strictly follow the 8-point spatial rhythm from `UI_GUIDELINES.md`. Never use arbitrary hex values in class names. |
| **Prisma ORM** | Schema lives in `packages/database/prisma/schema.prisma`. Run `prisma generate` after any schema edits. Never write raw SQL concatenation. |
| **Zustand** | Stores live in `apps/web/src/store/`. Keep state immutable. Avoid putting non-serializable objects (functions, classes) inside the store state. |
| **Database Ports** | Postgres on **`5434`**, Mongo on **`27018`**, Redis on **`6380`**. Never revert back to default host ports (`5432`, `27017`, `6379`). |

---

## 7. The AI Self-Correction Oath

Before submitting any code output, the AI must silently affirm:
> *"I did not hardcode any mock arrays or fake constants. I persisted and read all entities from the real database. I did not guess any database fields. I did not invent any props or functions. I verified the types in `@ecom/types`. I did not install any unapproved libraries. I verified that the code compiles cleanly with `pnpm build`."*

---
*This document is the absolute law of engineering discipline for AI agents working on NovaMart.*

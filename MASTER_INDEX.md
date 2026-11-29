# MASTER_INDEX.md - The Central AI Instruction Hub & Architecture Router for NovaMart

> **MANDATORY AI ENTRY POINT:**  
> When an AI agent (Gemini, Claude, GPT, or custom assistant) works on this repository, **THIS IS THE FIRST FILE TO READ**.
>
> Do not attempt to guess business logic, frontend styles, security protocols, or algorithms. Every engineering domain in NovaMart is governed by a dedicated ground-truth specification file. Locate your active task below, open the corresponding `.md` file, and follow its instructions unconditionally.

---

## 🗺️ Master Domain Routing Map

```mermaid
flowchart TD
    Start["🤖 AI Agent Lands on Repository<br>MASTER_INDEX.md (or AGENTS.md)"] --> Decision{"What are you working on right now?"}
    
    Decision -->|"🎨 Frontend, Tailwind, Components, Mobile UX"| UI["UI_GUIDELINES.md<br>(ui.md)"]
    Decision -->|"🧵 Business Model, Pricing, Logistics, Masterjis"| Ground["GROUND_REALITY.md"]
    Decision -->|"🔒 Auth, Payments, Webhooks, IDOR, Zod, Secrets"| Sec["SECURITY.md"]
    Decision -->|"🧠 Tailor Match Score, Fabric Rules, Upsells"| Rec["RECOMMENDATION_ALGORITHMS.md"]
    Decision -->|"🛑 Writing Code, Adding Packages, Next 15 Rules"| Guard["AI_GUARDRAILS.md<br>(guardrails.md)"]
    Decision -->|"🌿 Git Commits, Branches, Conflicts, DevOps, Docker"| GitDev["GIT_AND_DEVOPS.md<br>(git.md / devops.md)"]
    Decision -->|"⚙️ Architecture, Ports, Docker, Turborepo Commands"| Arch["AGENTS.md<br>(agent.md)"]
    Decision -->|"🛠️ Troubleshooting, RCA, Step-by-Step Playbook"| Skill["SKILL.md"]
```

---

## 📚 The NovaMart Master Specification Matrix

| Domain & Working Task | Master File | Short Alias | When Must an AI Read This File? |
| :--- | :--- | :--- | :--- |
| **Architectural Laws & Ports** | [`AGENTS.md`](./AGENTS.md) | `agent.md` | **Before starting any new feature or route.** Governs the 5 Non-Negotiable Laws, decoupled ports (3000, 3001, 5434, 27018, 6380), service layer pattern, and zero tech disclosure. |
| **Git, GitHub & DevOps Protocols** | [`GIT_AND_DEVOPS.md`](./GIT_AND_DEVOPS.md) | `git.md` / `devops.md` | **When committing, pushing, managing branches, or configuring Docker/CI.** Conventional commits, conflict resolution, duplicate branch pruning, Docker commands, and deployment safety. |
| **Grounded Engineering & Anti-Hallucination** | [`AI_GUARDRAILS.md`](./AI_GUARDRAILS.md) | `guardrails.md` | **Before writing or refactoring any code.** Enforces "Read Docs First", Next.js 15/React 19 rules, self-correction triggers, and the **Zero-Random-Library mandate** (no `pnpm add` without explicit user permission). |
| **Enterprise UI & Design System** | [`UI_GUIDELINES.md`](./UI_GUIDELINES.md) | `ui.md` | **When building or styling any frontend UI, card, modal, or input.** Enforces 100% Light Warm Royal Luxury palette (absolute restriction on dark themes/canvases), the 8-point spatial system, 6 mandatory component states, typography scale, tabular numbers, and mobile ergonomics. |
| **Ground Reality & Business Model** | [`GROUND_REALITY.md`](./GROUND_REALITY.md) | — | **When designing customer flows, pricing, or tailor onboarding.** Contains deep field research on Indian local tailors, customer psychology, the 2-inch inner margin law, reverse-logistics, and unit economics. |
| **Enterprise Security & Defense** | [`SECURITY.md`](./SECURITY.md) | — | **When working on Auth, Checkout, API routes, or Database queries.** Enforces zero client trust, server-side pricing, HMAC SHA-256 webhooks, IDOR protection, Zod validation, httpOnly cookies, and DPDP Act compliance. |
| **Recommendation & Matching Engine** | [`RECOMMENDATION_ALGORITHMS.md`](./RECOMMENDATION_ALGORITHMS.md) | — | **When implementing search, discovery, or personalized suggestions.** Mathematical models for Masterji Match Score ($S_{\text{match}}$), fabric-to-silhouette compatibility, Bayesian ratings, and smart bundle affinity. |
| **Monorepo Operational Playbook** | [`SKILL.md`](./SKILL.md) | — | **When debugging, building, or following the Senior Engineer loop.** Step-by-step Plan-Act-Verify-Commit workflows, dev server troubleshooting runbooks, and pre-flight checklists. |
| **Public Project Overview** | [`README.md`](./README.md) | — | High-level summary of the monorepo architecture, Docker container setup, and quick-start scripts. |

---

## 🧭 Step-by-Step Protocol for the AI Agent

Whenever you receive a prompt or task from the user:

### Step 1: Identify the Task Domain
- Is it a UI/styling task? $\rightarrow$ Read [`UI_GUIDELINES.md`](./UI_GUIDELINES.md).
- Is it a new API route or database change? $\rightarrow$ Read [`SECURITY.md`](./SECURITY.md) & [`AGENTS.md`](./AGENTS.md).
- Is it related to tailor matching, search ranking, or garment options? $\rightarrow$ Read [`RECOMMENDATION_ALGORITHMS.md`](./RECOMMENDATION_ALGORITHMS.md).
- Is it related to business logic, order stages, or pricing? $\rightarrow$ Read [`GROUND_REALITY.md`](./GROUND_REALITY.md).
- Are you writing code or considering adding an npm package? $\rightarrow$ Read [`AI_GUARDRAILS.md`](./AI_GUARDRAILS.md).

### Step 2: Open and Read the Document First
Do not write code from memory. Use `read_file` to inspect the exact section governing your task. Verify data types in `packages/types/src/index.ts`.

### Step 3: Execute Surgical, Modular Code
Adhere strictly to the contracts. Never overwrite an entire 300-line file when a 5-line diff suffices.

### Step 4: Verify Before Declaring Done
Run `pnpm build` across the monorepo. Verify runtime endpoints return `HTTP 200 OK`. Ensure zero 404s on static assets.

---

## ⚡ The 5 Non-Negotiable System Constants
Every file in this system assumes and enforces these constants:
1. **Customer Storefront:** `http://localhost:3000`
2. **Admin Operations Portal:** `http://localhost:3001`
3. **PostgreSQL 16 (Relational/Ledger):** Port `5434`
4. **MongoDB 7.0 (Catalog/Reviews):** Port `27018`
5. **Redis 7 (Sessions/Cache):** Port `6380`

---
*Keep this Master Index updated whenever a new architectural specification file is introduced to the repository.*

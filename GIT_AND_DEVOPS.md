# GIT_AND_DEVOPS.md - Enterprise Git, GitHub & DevOps Protocols for AI

This specification defines the mandatory Git workflow, GitHub repository hygiene, branch management, merge conflict resolution, and DevOps/CI/CD deployment protocols for the **NovaMart Enterprise Platform**.

Any AI agent or software engineer performing Git operations, managing branches, or configuring infrastructure **MUST strictly follow the standards detailed below**.

---

## 1. Git Philosophy & Core Tenets

1. **Atomic & Reversible Commits:** Every commit must represent a single, self-contained, logical unit of work. Never bundle an unrelated UI fix with a database migration.
2. **Zero Breaking Pushes to Protected Branches:** The `main` branch must remain in a deployable, green state at all times (`pnpm build` must pass before every push).
3. **Strict Ban on Destructive Commands:**
   - ❌ **NEVER run `git push --force` or `git push -f`** on `main` or shared remote branches.
   - ❌ **NEVER run `git reset --hard`** without first verifying `git status` and confirming uncommitted changes are safely stashed or discarded intentionally.
4. **Secrets Hygiene:** Never commit `.env`, credentials, PEM certificates, or Docker volume data. Always inspect `git status` and `git diff --staged` before running `git commit`.

---

## 2. Conventional Commits Specification

All commit messages in this repository must strictly adhere to the [Conventional Commits v1.0.0](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <short imperative description in lowercase>

[optional body explaining WHY the change was made]

[optional footer referencing issues or PRs]
```

### Approved Types:
| Type | Usage Context | Example |
| :--- | :--- | :--- |
| `feat` | A new user-facing feature or API endpoint | `feat(storefront): add 3-step doorstep tailoring hero section` |
| `fix` | A bug fix or patch | `fix(auth): prevent timing attack in webhook signature verification` |
| `docs` | Documentation updates, architectural manuals | `docs(security): establish DPDP Act customer PII masking guidelines` |
| `refactor`| Code restructuring without feature or bug changes | `refactor(services): extract haversine calculation into location.util` |
| `perf` | Performance improvement or latency reduction | `perf(redis): cache candidate tailor sets for 15-minute TTL` |
| `test` | Adding or updating unit/integration tests | `test(cart): add test coverage for cotton astar upsell calculations` |
| `chore` | Build scripts, dependencies, configs, Docker | `chore(docker): configure isolated container ports for Postgres 5434` |

---

## 3. Branch Lifecycle & Management (Duplicate Prevention)

Amateur development creates branch chaos (e.g., `temp-branch`, `test2`, `new-fix`, `fix-urgent`). 

### A. Standard Branch Naming Taxonomy
```bash
feature/<feature-name>       # e.g., feature/tailor-job-cards
fix/<bug-description>        # e.g., fix/navbar-cart-counter-jitter
docs/<doc-subject>           # e.g., docs/master-architecture-index
perf/<target-area>           # e.g., perf/homepage-lcp-optimization
chore/<task-name>            # e.g., chore/upgrade-next-15-2
```

### B. Detecting & Deleting Stale or Duplicate Branches
When multiple branches address the same topic or are already merged into `main`:

1. **List all branches with tracking status:**
   ```bash
   git branch -vv
   git branch -r
   ```
2. **Identify and prune deleted remote branches locally:**
   ```bash
   git fetch --prune
   ```
3. **Delete merged local branches safely:**
   ```bash
   # Deletes branch only if already merged into main
   git branch -d feature/old-branch
   ```
4. **Delete stale remote branch (after merging):**
   ```bash
   git push origin --delete feature/old-branch
   ```
5. **Handle Duplicate or Abandoned Work:**
   - If two branches (`feature/blouse-v1` and `feature/blouse-v2`) contain duplicate work:
     1. Inspect diff: `git diff feature/blouse-v1..feature/blouse-v2`.
     2. Cherry-pick the best commits into the canonical branch.
     3. Delete the redundant branch permanently.

---

## 4. Resolving Merge Conflicts & Code Duplication

When changes conflict on `git pull` or `git merge`:

1. **Stop & Assess:** Never run `git merge --abort` blindly or overwrite files with `--ours` or `--theirs` without inspecting.
2. **Identify Conflicted Files:**
   ```bash
   git status --short
   ```
3. **Read the Conflict Markers (`<<<<<<<`, `=======`, `>>>>>>>`):**
   - Retain the architectural intent of both changes.
   - For package lockfiles (`pnpm-lock.yaml`), never resolve by hand; re-run `pnpm install` to let PNPM regenerate the resolved lockfile.
4. **Verify Compilation:**
   ```bash
   pnpm build
   ```
5. **Stage and Commit the Resolution:**
   ```bash
   git add <resolved-files>
   git commit -m "fix(merge): resolve conflicts between main and feature branch"
   ```

---

## 5. DevOps Architecture & Docker Orchestration

NovaMart operates a decoupled multi-container infrastructure to ensure zero host conflicts.

### A. Isolated Service Port Matrix
| Service | Technology | Host Port | Container Port | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Storefront** | Next.js 15 | `3000` | — | Customer-facing marketplace |
| **Admin Portal** | Next.js 15 | `3001` | — | Operations, inventory, fulfillment |
| **PostgreSQL 16** | Relational DB | `5434` | `5432` | Relational ledger, users, orders |
| **MongoDB 7.0** | Document Store | `27018` | `27017` | Flexible product catalog, reviews |
| **Redis 7** | In-Memory Cache | `6380` | `6379` | Cart sessions, rate limits |

### B. Standard Docker DevOps Commands
```bash
# 1. Start all databases in background
docker compose --env-file .env -f docker/docker-compose.yml up -d

# 2. Check container health status
docker compose -f docker/docker-compose.yml ps

# 3. View live logs for specific container (e.g. Postgres)
docker compose -f docker/docker-compose.yml logs -f postgres

# 4. Stop all database containers
docker compose -f docker/docker-compose.yml down

# 5. Full volume reset (CAUTION: wipes local database data)
docker compose -f docker/docker-compose.yml down -v
```

---

## 6. Continuous Integration (CI) Workflow (GitHub Actions)

Every pull request to `main` must pass an automated CI pipeline before merge approval:

### The 4-Stage CI Matrix:
1. **Lint & Formatting Check:**
   `pnpm run lint`
2. **Typecheck & Monorepo Build:**
   `pnpm run build` (Ensures zero TypeScript compilation defects across `@ecom/types`, `web`, and `admin`).
3. **Security Audit:**
   Scans for vulnerable dependencies and checks for committed secrets.
4. **Docker Health Check:**
   Validates that `docker-compose.yml` config passes syntax verification:
   `docker compose -f docker/docker-compose.yml config`

---

## 7. Production Deployment Guidelines

### A. Environment Variable Validation
- Production platforms (Vercel, Railway, AWS ECS) must have all required environment variables defined in their dashboard.
- Use a runtime config validator (`env.mjs` or Zod) to assert that variables like `DATABASE_URL` and `RAZORPAY_KEY_SECRET` exist on boot, crashing early if any are missing.

### B. Zero-Downtime Database Migrations (Prisma)
- Never run `prisma migrate reset` in staging or production.
- Always use `prisma migrate deploy` in production CI/CD pipelines to apply pending migration SQL files safely.
- Follow the expand-contract pattern when modifying columns:
  1. **Phase 1 (Expand):** Add new nullable column. Deploy code that reads from either and writes to both.
  2. **Phase 2 (Migrate):** Backfill historical data in database.
  3. **Phase 3 (Contract):** Remove deprecated column references from code. Drop old column.

---

## 8. The AI Pre-Push & Pre-PR Checklist

Before running `git push` or declaring a Git task complete, the AI must verify:
- [ ] **Clean Working Tree:** `git status` shows no stray uncommitted debug files or temporary logs.
- [ ] **No Secrets Staged:** Verified that `.env` and local credentials are NOT in `git diff --cached`.
- [ ] **Build Verified:** `pnpm build` exited with code `0`.
- [ ] **Conventional Message:** Commit message follows `<type>(<scope>): <description>` format.
- [ ] **No Force-Push:** Standard `git push origin <branch>` without `--force`.

---
*Follow these instructions unconditionally whenever performing any Git, GitHub, or DevOps task.*

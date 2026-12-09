# AWWA

Product: Running Coach (temp name), adaptive running coach, Arabic + English.
Source of truth: `docs/`. `docs/04-mvp-scope-v1.0.md` wins on any conflict (MVP-20 supersedes).
MVP release = responsive web only. Training engine = deterministic rules, no runtime AI.
Never implement a training or safety threshold that is not approved in `docs/`. If missing, stop and ask.

Monorepo. One Expo universal app ships to iOS, Android and web.

## Layout
- `apps/app` Expo (Router, SDK 58). Read `apps/app/AGENTS.md` before touching it.
- `packages/shared` types, schemas, API contract shared by all clients.
- Backend: Supabase (not wired yet). Analytics, flags, A/B: PostHog (not wired yet).

## Commands (bun, never npm/yarn/pnpm)
- `bun install` / `bun run dev` / `bun run web` / `bun run ios`
- `bun run typecheck` and `bun run lint` must pass before any PR.
- Add Expo deps with `bunx expo install <pkg>` inside `apps/app`.

## Rules
- One task = one branch = one PR. Never push to `main`. Humans merge.
- API/DB changes are additive only. Removing or renaming a field or endpoint needs human sign-off (old app versions keep running).
- No secrets in code. Env vars via `.env.local` (gitignored).
- Agents never get production credentials or run production migrations.
- Every user-facing feature ships with PostHog events for its funnel step (AARRR).

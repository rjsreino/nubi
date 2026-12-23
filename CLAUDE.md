# Nubi: guide for Claude Code

Nubi is a cloud character in an Expo app that sets the light and sound of a room. The "room device" is a web page on a second screen. Read `SPEC.md` before changing messages, tables, AI actions or limits. If a request conflicts with `SPEC.md`, say so before coding.

## Working with Reino

- This is a portfolio project. Reino must be able to explain all of it in an interview.
- For the schema, message format, memory and state logic, ask for Reino's attempt first, then critique it.
- Do one task from `SPEC.md` section 13 at a time and finish with its check. Do not start the next one unasked.
- Explain new ideas in plain language. Say directly when an idea is weak, too big or insecure.
- Ask before adding a dependency, service or table. No Kafka, Kubernetes or microservices.
- Suggest entries for `DECISIONS.md` and `AI_REVIEW.md` only for things that really happened.

## Stack

Node 26, TypeScript 6.0 (not 7: Nest CLI and Expo expect 6), pnpm workspaces, NestJS 12, PostgreSQL with Drizzle, Aedes MQTT broker inside the server, Expo SDK 58, React with Vite, Zod, Vitest, Claude Haiku 5.5, Sentry. Hosted on Fly.io (one machine) and Neon. Use `npx expo install` for app packages so versions match the SDK.

## Folders

```
apps/server       NestJS: auth, rooms, commands, broker, agent, memories, operator
apps/mobile       Expo app
apps/web          Vite app: /room (room screen) and /operator (dashboard)
packages/shared   Zod message formats, limits, sounds, default room
tools/simulator   Fake room screens that can drop, delay and repeat messages
tools/evals       The 30 test conversations and their runner
```

## Commands

Each script is added by the task that needs it; the task is shown until it exists. Keep this list correct.

```
pnpm check               Lint, types and tests, same as GitHub Actions
pnpm test <file>         One test file
docker compose up -d     Start local PostgreSQL                (task 1.2)
pnpm db:generate         Create a migration from the schema    (task 1.2)
pnpm db:migrate          Apply migrations                      (task 1.2)
pnpm dev                 Server and web pages                  (tasks 1.2, 1.8)
pnpm dev:mobile          Expo app                              (task 1.10)
pnpm evals               The 30 conversations. Costs money, so ask first (task 2.10)
pnpm simulate            Simulated room screens                (task 1.6)
```

## Rules that must always hold

1. Wanted and reported state are stored separately. Never show or say a change happened before the screen confirms it. Nubi's colour comes only from `reported`.
2. Every command has an ID, version, expiry and one final status: `confirmed`, `failed` or `expired`. Update status only `WHERE status = 'pending'`.
3. Screen: lower version, ignore. Same version, change nothing and resend the reply. Higher version, apply.
4. On hello, save what the screen reports, then resend only the latest command. Never replay old ones or create a new one.
5. Messages carry the complete room state, never a change.
6. The AI has four actions: `set_room`, `suggest_room`, `save_memory`, `undo`. The server checks format and limits each time. Manual control must work when the AI is down.
7. Deleting a memory erases it, its linked versions and their source messages, and moves `chat_visible_from` to now.
8. Never save health, relationship or other private matters as a memory.
9. Every query for user data filters by the user ID from the login, never one from the request. Another user's item returns 404.
10. Nubi says it is an AI when asked, and never discourages leaving.
11. No secrets, real personal data or chat text in code, logs, Sentry, tests or the dashboard.

## Coding rules

- Define each message once in `packages/shared`. Check all outside input with Zod: HTTP, WebSocket, MQTT and Claude's actions.
- No `any`. Handle every status explicitly, so a new one causes a type error.
- Change wanted state, version and command in one transaction. Publish only after it commits.
- Get the time from an injected clock, never `Date.now()` in rules, so tests can fix it. Store UTC.
- Change the schema only through migrations. Never edit one that has been deployed.
- Nothing may query the database on a short timer, and `/health` must not touch it. Neon's free hours depend on it sleeping.
- Tokens are random, stored only as hashes and never placed in URLs.
- Commits follow Conventional Commits: `type: short summary` in lowercase, for example `feat: add pairing codes`. Types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`. One logical change per commit. Pull request titles use the same format.
- App text goes in language files from the start (English, then Korean).
- Claude: model name from `AI_MODEL`, strict tools, at most 3 calls per turn. Handle timeouts, `refusal` and `max_tokens`. Read content by block type. Check current docs before using an API feature.

## How to test

- Write the test with the change. For a bug, write the failing test first.
- **Unit:** version rules, limits, merging, undo, times around 07:00 and 22:00.
- **Integration, with real PostgreSQL and the real broker:** ownership, repeated and late messages, expiry, reconnect, deletion, pairing limits.
- **AI:** ordinary tests use a fake Claude and never call the API. `pnpm evals` uses the real one, 3 runs each. Report the real score, including failures.
- Never skip or weaken a test to make it pass. After a failure, re-run only what failed, then `pnpm check` once at the end.
- Before saying a task is done, run its check from `SPEC.md` and show the result. Say plainly what you did not test.

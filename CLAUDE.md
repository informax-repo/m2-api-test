# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install` — install deps
- `npm run dev` — start dev server with hot reload (`node --watch --env-file=.env src/index.js`)
- `npm start` — start server (no watch)
- `npm test` — run full test suite (vitest run)
- `npx vitest run test/api.test.js` — run a single test file
- `npx vitest run -t "responds with a json message"` — run tests matching a name
- `npm run lint` — eslint --fix over `src`

## Architecture

Express v5 API starter, ESM (`"type": "module"`), no build step — runs directly via `node --env-file=.env`.

- [src/index.js](src/index.js) — entry point; boots HTTP server, handles `EADDRINUSE`/listen errors.
- [src/app.js](src/app.js) — builds the Express app (morgan, helmet, cors, json body parsing), mounts routes, exported (not started) so tests can import it directly with supertest without binding a port.
- [src/env.js](src/env.js) — validates `process.env` against a zod schema at import time; process exits on invalid env. This is the only place allowed to read `process.env` directly (enforced by eslint rule `node/no-process-env`) — everywhere else must import `env` from here.
- [src/middlewares.js](src/middlewares.js) — `notFound` (404) and `errorHandler` (final error handler; hides stack trace when `NODE_ENV=production`), mounted last in app.js.
- [src/api/index.js](src/api/index.js) — root API router, mounted at `/api/v1` in app.js; sub-resources are mounted here as their own routers (see `emojis.js` for the pattern).

Adding a new API resource: create a router module under `src/api/`, mount it in `src/api/index.js` the same way `emojis.js` is mounted.

Tests (vitest + supertest) live in `test/`, import `app` directly (no live server needed), and assert against JSON responses.

## Conventions

- ESLint config is `@antfu/eslint-config` ([eslint.config.mjs](eslint.config.mjs)): double quotes, semicolons, 2-space indent, kebab-case filenames, sorted imports, `no-console` warns (index.js explicitly disables it around its startup log).
- Env vars must be added to the zod schema in `src/env.js` before use.

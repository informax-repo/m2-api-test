src/api/emojis.js:12 — LOGIC BUG. res.json(EMOJIS.slice(0, limit + 1)) off-by-one: any ?limit= request returns one extra emoji beyond requested count.

src/api/emojis.js:15-25 — UNTESTED PATH. New GET /:index route, branch for out-of-range index (404) vs valid index — zero test coverage.

src/api/emojis.js:8 — SECURITY. Hardcoded secret EMOJI_ANALYTICS_API_KEY = "emoji-analytics-key-4f8b2c9d0a1e6f3b" in source, not .env — worse, leaked back to client via X-Analytics-Key response header at line 23.

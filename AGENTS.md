# Agent notes

- SvelteKit with adapter-node (Svelte 5 runes); built with `vite build`, started with `node build`.
- Add a database: `[databases.db]` in figala.toml and read `process.env.DATABASE_URL` in a server load or endpoint.
- Deployed on Figala; `figala.toml` is the configuration. Health: `GET /health` answers 200.
- Never commit secrets or `.env` files; set variables with `figala env set` (secrets are encrypted).
- Deploy: push to the default branch. Logs: `figala logs`; status: `figala status`.

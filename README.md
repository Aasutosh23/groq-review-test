# Groq Review Test

A deliberately small TypeScript + Express repository for testing repository code-review scans.

## Run locally

```bash
npm install
npm run dev
```

The server listens on port 3000 by default.

## Test endpoints

- `GET /health`
- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`

This repository intentionally contains several review findings. Do not use it in production.

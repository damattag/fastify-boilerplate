# Fastify Boilerplate

A production-ready Fastify boilerplate with TypeScript.

## Getting Started

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env

# Start development server (with hot reload)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## Available Scripts

| Script          | Description                                |
| --------------- | ------------------------------------------ |
| `pnpm dev`      | Start dev server with hot reload           |
| `pnpm build`    | Compile TypeScript to `dist/`              |
| `pnpm start`    | Run compiled production build              |
| `pnpm lint`     | Lint source files with Biome               |
| `pnpm format`   | Format source files with Biome             |
| `pnpm check`    | Lint + format with auto-fix                |

## Project Structure

```
src/
├── config/          # Environment config & schema
│   └── index.ts
├── plugins/         # Fastify plugins
│   ├── cors.ts
│   └── sensible.ts
├── routes/          # Route handlers
│   ├── health.ts
│   └── root.ts
├── app.ts           # App builder (plugin & route registration)
└── server.ts        # Entry point (starts the server)
```

## Environment Variables

| Variable   | Default       | Description               |
| ---------- | ------------- | ------------------------- |
| `PORT`     | `3000`        | Server port               |
| `HOST`     | `0.0.0.0`     | Server host               |
| `NODE_ENV` | `development` | Environment mode          |

## Tech Stack

- **[Fastify](https://fastify.dev/)** — Fast, low-overhead web framework
- **[TypeScript](https://www.typescriptlang.org/)** — Type-safe JavaScript
- **[tsx](https://github.com/privatenumber/tsx)** — TypeScript execution with hot reload
- **[Biome](https://biomejs.dev/)** — Linting & formatting

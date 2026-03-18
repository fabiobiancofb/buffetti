# NestJS Boilerplate

A production-ready, type-safe, and highly performant NestJS boilerplate leveraging the latest ecosystem tools for modern Node.js development.

## 🚀 Core Technology Stack

- **Framework**: [NestJS 11](https://nestjs.com/) (Express-based)
- **Runtime**: Node.js with [SWC](https://swc.rs/) for ultra-fast compilation
- **Database Architecture**:
  - **Query Builder**: [Kysely](https://kysely.dev/) (Type-safe SQL query builder)
  - **Migrations/Seeds**: [Kysely-CTL](https://github.com/kysely-org/kysely-ctl)
  - **Type Generation**: [Kysely-Codegen](https://github.com/Robin-S/kysely-codegen) (Auto-generates TypeScript interfaces from DB schema)
- **Validation & Serialization**: [Zod](https://zod.dev/) via [nestjs-zod](https://github.com/risen7/nestjs-zod)
- **Observability**: [Sentry](https://sentry.io/) (Global filter & interceptor integration)
- **Tooling (High Performance)**:
  - **Linter**: [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) (10-100x faster than ESLint)
  - **Formatter**: [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html)
- **Security**:
  - **Auth**: JWT-based authentication with `HTTP-only` cookies
  - **Hashing**: Bcrypt

---

## 🏗 Architecture & Design Decisions

### Type-Safe Database Layer

Unlike traditional ORMs (TypeORM/Prisma), this project uses **Kysely**. This provides:

- **Zero runtime overhead**: It compiles directly to SQL.
- **Perfect Type Safety**: Every query is checked against your actual database schema via `kysely-codegen`.
- **Flexibility**: Write raw SQL when needed without losing type safety.

### Validation Strategy

We use **Zod** as the single source of truth for validation:

- **Env Validation**: Validates `process.env` at startup using a strict schema (see `src/config/config.validation.ts`).
- **Request Validation**: `ZodValidationPipe` handles DTO validation across all controllers.

### Authentication & Authorization

The `AuthModule` implements a robust security flow:

- **Strategy**: JWT stored in `HTTP-only` signed cookies to mitigate XSS/CSRF risks.
- **Guards**: `AuthGuard` handles token verification.
- **Decorators**: `@Public()` for bypassing auth and `@Permissions()` for granular RBAC.

### Performance Tooling

The project replaces the standard ESLint/Prettier setup with **Oxc-based tools** (`oxlint` and `oxfmt`). This significantly reduces CI/CD pipeline duration and local development latency.

---

## 📂 Project Structure

```text
├── src/
│   ├── $types/            # Shared Zod schemas and global TypeScript definitions
│   ├── auth/              # Authentication logic (JWT, Guards, Cookies)
│   ├── config/            # Environment-aware configuration with Zod validation
│   ├── database/          # Kysely service, module, and generated types
│   ├── not-found/         # Custom interceptors for 404 handling
│   ├── app.module.ts      # Main application module
│   └── main.ts            # Entry point with Swagger & Middleware setup
├── migrations/            # SQL/TS database migrations
├── seeds/                 # Database seed data
├── scripts/               # DB management and health-check utilities
└── test/                  # E2E test suites
```

---

## 🛠 Database Workflow

### 1. Migrations

Create a new migration:

```bash
npm run db:migrate:new -- name_of_migration
```

Apply pending migrations:

```bash
npm run db:migrate:latest
```

### 2. Type Generation

After modifying the database schema (via migrations), regenerate the TypeScript interfaces:

```bash
npm run db:codegen
```

This updates `src/database/types/db.d.ts`, ensuring your TypeScript code is always in sync with your schema.

### 3. Seeding

```bash
npm run db:seed:run
```

---

## ⚙️ Environment Configuration

The application requires the following environment variables (validated via `src/config/config.validation.ts`):

| Variable       | Description                             | Default / Note                                 |
| -------------- | --------------------------------------- | ---------------------------------------------- |
| `NODE_ENV`     | Deployment environment                  | `development`, `staging`, `production`, `test` |
| `PORT`         | API Port                                | `3000`                                         |
| `DATABASE_URI` | PostgreSQL connection string            | **Required**                                   |
| `JWT_SECRET`   | Secret for JWT signing                  | **Required** in production                     |
| `HOSTNAME`     | Server hostname                         | `localhost`                                    |
| `CORS_ORIGINS` | Comma-separated list of allowed origins | Defaults to empty                              |
| `SENTRY_DSN`   | Sentry Data Source Name                 | Optional                                       |

---

## 📜 Available Scripts

- `npm run start:db`: Spins up the local database infrastructure (Docker/PostgreSQL).
- `npm run dev`: Full bootstrap (waits for DB, resets migrations/seeds, starts Nest in watch mode).
- `npm run build`: Production build using Nest CLI and SWC.
- `npm run check`: Runs `oxfmt` and `oxlint` for code quality checks.
- `npm run test`: Executes unit tests via Jest.
- `npm run test:e2e`: Executes end-to-end integration tests.
- `npm run db:reset`: Rollback all migrations, re-apply them, and re-seed the database.

---

## 🛡 Security Note

This project uses signed cookies. Ensure you provide a consistent and secure environment for cookie parsing and JWT generation in production.

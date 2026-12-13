# Album Production Diary

The production diary of an album: a Next.js site collecting notes, studio sessions, photos, and materials from the making of the record.

> Provisional project name — subject to change.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) 4
- ESLint 10 + `eslint-config-next`

## Requirements

- Node.js 20+
- npm

## Getting started

```bash
# install dependencies
npm install

# start the development server (http://localhost:3000)
npm run dev
```

## Available scripts

| Script            | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts the development server with hot reload |
| `npm run build`   | Creates a production build                    |
| `npm start`       | Serves the production build                   |
| `npm run lint`    | Runs ESLint across the project                |
| `npm run db:seed` | Seeds the development database with diary entries |
| `npm run db:reset`| Resets the database and re-applies migrations and seed |

## Environment variables

Copy the example file and fill in the values you need:

```bash
cp .env.example .env.local
```

Currently required:

| Variable       | Description                                                        |
| -------------- | ------------------------------------------------------------------ |
| `DATABASE_URL` | Database connection string. `file:./dev.db` in local development.  |

Never commit secrets: use `.env.local` files or environment variables only.

## Database

Prisma is the ORM, with SQLite as the development database.

```bash
# 1. create your local env files (only if you have not done it yet)
cp .env.example .env         # read by the Prisma CLI
cp .env.example .env.local   # read by Next.js

# 2. create the database and apply all migrations
npx prisma migrate dev

# 3. inspect and edit data in the browser
npx prisma studio
```

- `DATABASE_URL` points to `file:./dev.db`, relative to the `prisma/` folder.
- The Prisma CLI only loads `.env`, not `.env.local`: both files are needed locally.
- After changing `prisma/schema.prisma`, run `npx prisma migrate dev --name <migration-name>`.
- `prisma generate` runs automatically on `npm install` through the `postinstall` script.
- SQLite is used in development only; the migration to Postgres is planned before deploy.

## Authentication

Authentication is handled by [Auth.js](https://authjs.dev) (NextAuth v5) with a Prisma adapter and email magic links. No password is required.

### How to test

1. Run `npm run dev`.
2. Visit `/signin` and submit an email address.
3. Check the terminal running the dev server: the magic link is printed there.
4. Click the link: you are signed in.
5. Verify in `npx prisma studio` that a `User` row was created.

> Note: email delivery is stubbed in development and will be wired to a real provider in a later task.

### AUTH_SECRET

Generate a secret with `openssl rand -base64 32` and place it in `.env` as `AUTH_SECRET`. Never commit real secrets.

## Production diary

Public pages:

| Route           | Description                    |
| --------------- | ------------------------------ |
| `/diary`        | List of published entries      |
| `/diary/[slug]` | Single entry, rendered from Markdown |

- Data comes from Prisma (`DiaryEntry`). Drafts (`published: false`) are hidden from the public list and return `404` on detail.
- Seed in development: `npm run db:seed`
- Reset / DB in development: `npm run db:reset`
- Cache: entries are cached with `cacheTag('diary')` (list: `cacheLife('hours')`, detail: `cacheLife('days')`) through the `use cache` directive. There is no admin UI and no revalidation endpoint yet, so after editing rows in Prisma Studio the cached output stays the same until the cache entry expires. The simplest workaround is to restart the dev server (`Ctrl+C`, then `npm run dev`); a dev-only endpoint calling `revalidateTag('diary')` is deliberately not part of this task.

## Pre-order

- The homepage shows a progress bar driven by the `Order` model (status: `paid`).
- Stripe checkout is not yet wired (planned for a later task). For now, orders can be created manually via Prisma Studio for testing.
- The progress goal is configurable via `PREORDER_GOAL` (default `200`).
- Cache: orders are cached with the tag `orders` (`cacheLife('minutes')`) through the `use cache` directive. After manually changing an order status in Prisma Studio, restart the dev server to see the change.

## Project structure

```
app/          # routes and layouts (App Router)
components/   # small, reusable UI components
lib/          # shared utilities and logic
content/      # album diary content (text, metadata)
prisma/       # Prisma schema and migrations
public/       # static assets
```

## Language

The site and platform are English-only: all UI copy, content, metadata, and documentation are written in English.

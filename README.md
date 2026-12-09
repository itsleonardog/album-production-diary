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

| Script          | Description                                 |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Starts the development server with hot reload |
| `npm run build` | Creates a production build                   |
| `npm start`     | Serves the production build                  |
| `npm run lint`  | Runs ESLint across the project               |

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

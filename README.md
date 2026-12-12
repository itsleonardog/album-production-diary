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

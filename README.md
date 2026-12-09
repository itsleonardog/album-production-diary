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

No variables are currently required. Never commit secrets: use `.env.local` files or environment variables only.

## Project structure

```
app/          # routes and layouts (App Router)
components/   # small, reusable UI components
lib/          # shared utilities and logic
content/      # album diary content (text, metadata)
prisma/       # database schema and migrations (not configured yet)
public/       # static assets
```

## Language

The site and platform are English-only: all UI copy, content, metadata, and documentation are written in English.

# Simple Secure Next.js App

Stack: **Next.js (App Router)** + **Tailwind CSS** + **Prisma** + **Postgres** + **NextAuth (Credentials/JWT)**

## Prerequisites

- Node.js 18+
- Postgres running locally
  - Username: `postgres`
  - Password: `root`
  - Database: `claude-nectjs-app1`

## 1) Create the database

Using psql:

```bash
psql -U postgres -h localhost -c "CREATE DATABASE \"claude-nectjs-app1\";"
```

or with createdb:

```bash
createdb -U postgres -h localhost claude-nectjs-app1
```

## 2) Configure environment

Copy `.env.example` to `.env` and update values if needed.

Generate a strong NEXTAUTH_SECRET (once):

```bash
openssl rand -base64 32
```

## 3) Install and setup

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
# (optional) seed an admin user: admin@example.com / ChangeMe123!
npm run seed
```

## 4) Run the app

```bash
npm run dev
```

Now open http://localhost:3000

- Sign up at **/sign-up**
- Sign in at **/sign-in**
- Go to **/dashboard** (protected)

## Notes

- Passwords are hashed with **bcryptjs** (12 rounds).
- JWT sessions (no DB adapter) via NextAuth.
- Rate limiting (very simple, in-memory) guards `/api/register` and the credentials authorize flow.
- To switch to DB-backed sessions, add the Prisma Adapter and NextAuth tables, then change `session.strategy` to `database`.

# ProjectHub Security Demo

This repository contains an intentionally vulnerable Next.js 15 + Prisma + PostgreSQL application for classroom demonstrations. **Do not deploy in production.**

## Stack
- Next.js (App Router, React Server Components)
- TailwindCSS
- Prisma ORM
- PostgreSQL
- JWT authentication (intentionally flawed in some routes)

## Known Vulnerabilities (for teaching only)
1. Middleware only checks for the presence of a token (no verification).
2. Insecure admin API uses `jwt.decode()` instead of `jwt.verify()`.
3. Insecure projects endpoint returns all records without ownership filtering.
4. Admin UI is hidden for non-admins, but insecure endpoints skip server-side RBAC.

## Getting Started
1. Install dependencies: `npm install`
2. Create `.env` from `.env.example` and configure `DATABASE_URL` + `JWT_SECRET`.
3. Run migrations and seed data:
   ```bash
   npx prisma migrate dev --name init
   npm run prisma:seed
   ```
4. Start the dev server: `npm run dev`
5. Demo users: `admin@demo.test / admin123` and `user@demo.test / user123`.

Use the Dashboard and Admin pages to compare insecure vs. secure API behavior.

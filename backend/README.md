# SubTrack Backend – Setup Guide

## Prerequisites

| Tool       | Version  | Install                                      |
|------------|----------|----------------------------------------------|
| Node.js    | ≥ 18     | https://nodejs.org                           |
| npm        | ≥ 9      | Comes with Node.js                           |
| PostgreSQL | ≥ 14     | https://www.postgresql.org/download/         |

---

## 1. Clone & Install Dependencies

```bash
cd backend
npm install
```

---

## 2. Configure Environment Variables

Copy the example file and edit it:

```bash
cp .env.example .env
```

Open `.env` and set your values:

```env
PORT=3000
NODE_ENV=development

# Replace with your actual PostgreSQL connection string
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/subtrack?schema=public"

JWT_SECRET=change-this-to-a-strong-random-string
JWT_EXPIRES_IN=7d

BCRYPT_SALT_ROUNDS=12
```

---

## 3. Create the Database

Open a terminal and connect to PostgreSQL:

```bash
psql -U postgres
```

Then run:

```sql
CREATE DATABASE subtrack;
\q
```

---

## 4. Run Database Migrations

This creates all tables in the database:

```bash
npx prisma migrate dev --name init
```

---

## 5. Generate Prisma Client

```bash
npx prisma generate
```

---

## 6. Seed Sample Data

Populates the database with test users, products, taxes, subscriptions, and more:

```bash
node prisma/seed.js
```

---

## 7. Start the Server

**Development** (auto-restarts on file changes):

```bash
npm run dev
```

**Production**:

```bash
npm start
```

The server starts on `http://localhost:3000`.

---

## 8. Verify It's Running

```bash
curl http://localhost:3000/api/health
```

Expected response:

```json
{ "status": "ok", "timestamp": "2026-02-07T..." }
```

---

## Test Credentials

| Role     | Email                  | Password      |
|----------|------------------------|---------------|
| Admin    | admin@subtrack.com     | Admin@123     |
| Internal | sales@subtrack.com     | Internal@123  |
| Portal   | john@example.com       | Portal@123    |

---

## Login Example

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@subtrack.com", "password": "Admin@123"}'
```

Copy the `token` from the response and use it in subsequent requests:

```bash
curl http://localhost:3000/api/products \
  -H "Authorization: Bearer <your-token>"
```

---

## Available npm Scripts

| Command              | Description                        |
|----------------------|------------------------------------|
| `npm run dev`        | Start with nodemon (hot reload)    |
| `npm start`          | Start in production mode           |
| `npm run db:migrate` | Run Prisma migrations              |
| `npm run db:push`    | Push schema to DB (no migration)   |
| `npm run db:seed`    | Seed sample data                   |
| `npm run db:studio`  | Open Prisma Studio (DB GUI)        |
| `npm run db:generate`| Regenerate Prisma Client           |
| `npm run db:reset`   | Reset DB and re-run migrations     |

---

## Prisma Studio (Visual DB Browser)

```bash
npx prisma studio
```

Opens a browser UI at `http://localhost:5555` where you can browse and edit data.

---

## API Endpoints Overview

### Auth
- `POST /api/auth/signup` – Register (portal users only)
- `POST /api/auth/login` – Login
- `POST /api/auth/reset-password` – Request password reset
- `POST /api/auth/reset-password/confirm` – Confirm reset
- `POST /api/auth/logout` – Logout
- `GET  /api/auth/me` – Current user info

### Products
- `GET / POST       /api/products`
- `GET / PUT / DEL  /api/products/:id`
- `PATCH            /api/products/:id/archive`

### Subscriptions
- `GET / POST       /api/subscriptions`
- `GET / PUT        /api/subscriptions/:id`
- `POST             /api/subscriptions/:id/send`
- `POST             /api/subscriptions/:id/confirm`
- `POST             /api/subscriptions/:id/create-invoice`
- `POST             /api/subscriptions/:id/renew`
- `POST             /api/subscriptions/:id/upsell`
- `POST             /api/subscriptions/:id/cancel`
- `POST             /api/subscriptions/:id/close`
- `GET              /api/subscriptions/:id/history`

### Invoices
- `GET              /api/invoices/:id`
- `POST             /api/invoices/:id/confirm`
- `POST             /api/invoices/:id/cancel`
- `POST             /api/invoices/:id/reset-draft`
- `POST             /api/invoices/:id/pay`

### Cart & Checkout (Portal)
- `GET              /api/cart`
- `POST             /api/cart/add`
- `PUT              /api/cart/:itemId`
- `DELETE           /api/cart/:itemId`
- `POST             /api/cart/apply-discount`
- `DELETE           /api/cart/discount`
- `POST             /api/cart/checkout`

### Portal Orders
- `GET              /api/my/orders`
- `GET              /api/my/orders/:id`
- `POST             /api/my/orders/:id/renew`
- `POST             /api/my/orders/:id/close`

### Config (Admin/Internal)
- `/api/taxes` – CRUD
- `/api/attributes` – CRUD + values
- `/api/recurring-plans` – CRUD
- `/api/quotation-templates` – CRUD
- `/api/payment-terms` – CRUD
- `/api/discounts` – CRUD (admin only for create/edit/delete)
- `/api/contacts` – CRUD

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `P1001: Can't reach database` | Check PostgreSQL is running and `DATABASE_URL` is correct |
| `EADDRINUSE: port 3000` | Another process is using port 3000. Change `PORT` in `.env` or kill the process |
| `bcrypt build error` | Run `npm rebuild bcrypt` or ensure you have Python & build tools installed |
| Prisma schema changes not reflected | Run `npx prisma generate` after editing `schema.prisma` |

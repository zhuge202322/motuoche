# HONLG Walton Motorcycle Website

Next.js website and admin backend for HONLG Walton motorcycles and motorcycle parts.

## Deploy To Vercel

Use the repository root as the Vercel project root directory.

Required environment variables:

```env
DATABASE_URL="file:./prisma/dev.db"
ADMIN_JWT_SECRET="replace-this-with-a-long-random-string"
PAYPAL_ENV="sandbox"
PAYPAL_CLIENT_ID=""
PAYPAL_CLIENT_SECRET=""
PAYPAL_CURRENCY="USD"
```

The repository includes:

- product and category seed data in `prisma/site-data.generated.json`
- SQLite database snapshot in `prisma/dev.db`
- Prisma schema and seed script in `prisma/`
- public product, company, history, and video assets in `public/site-assets/`

For PayPal checkout, add real PayPal credentials in Vercel environment variables before production use.

## Local Development

```bash
npm install
npm run dev
```

The local dev script uses port `6661` by default. You can override it with:

```bash
npx next dev -p 6662
```

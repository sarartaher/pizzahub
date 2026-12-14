# PizzaHub — Pizza Ordering & Delivery Platform (Client)

Next.js (App Router) frontend for PizzaHub: customers discover local pizza shops and order; vendors manage menus, orders and their Premium subscription; admins moderate users, menu items and transactions.

**Live site:** https://<your-client>.vercel.app
**Client repo:** https://github.com/<you>/pizzahub-client · **Server repo:** https://github.com/<you>/pizzahub-server

## Important features
- Role-based dashboards (customer / vendor / admin) with server-verified access, sidebar layouts, Recharts statistics.
- Better Auth: email/password (6+ chars, upper+lower validation) + Google OAuth; role chosen at sign-up (vendor/customer only — admin is assigned server-side).
- Home: animated hero (Framer Motion), 6 featured approved items, 6 categories, “Why Choose PizzaHub?” and “How PizzaHub Works” sections.
- Browse Menu: live search, category + location filters, price sorting (asc/desc), loading & empty states. Item details with gallery, reviews/ratings, and an order form (delivery date/address/message) with duplicate-order protection.
- Vendor: menu CRUD with ImgBB file upload, approval workflow (pending → approved/rejected), free-plan cap of 3 active items, order accept/reject, Stripe Checkout subscription with webhook-verified Premium activation.
- Admin: user search/filter + block/unblock (block feature implemented; optional per assignment update), menu moderation, read-only transactions.
- Extras: dark/light mode toggle, favorites (heart on cards), order status timeline, toast notifications (Sonner — no `alert()`), custom 404, loading states, fully responsive UI.

## Tech stack (npm packages)
Next.js 15, React 19, Tailwind CSS v4 (+ `@tailwindcss/postcss`), shadcn-style components (`@radix-ui/react-slot`, `class-variance-authority`, `clsx`, `tailwind-merge`), `better-auth` (react client), `framer-motion`, `recharts`, `sonner`, `lucide-react`.

## Environment variables (see `.env.example`)
`NEXT_PUBLIC_SERVER_URL`, `NEXT_PUBLIC_BETTER_AUTH_URL`. Server secrets (MongoDB, Better Auth, JWT, Stripe, Google, ImgBB) live only in the server repo's `.env` — never commit `.env` files.

## Run locally
```bash
npm install
cp .env.example .env.local   # point at your server (default http://localhost:5000)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```
Run the server alongside it (see server README). To get an admin: sign up with the admin email, then promote the `role` to `admin` in MongoDB (or run the server seed script).

## Challenge implementation notes
- **Search & sorting:** the Browse page sends `search`, `category`, `location`, `sort=price-asc|price-desc` as query parameters; the Express/MongoDB API applies filtering and sorting server-side.
- **JWT/token verification:** after sign-in the client fetches `GET /api/auth-token`, stores the JWT, and sends it as a Bearer token alongside the Better Auth session cookie. The server's `requireAuth`/`requireRole` middleware verifies either credential, reloads the user, rejects blocked accounts, and returns 401/403 — frontend role checks are never trusted alone. Dashboard routes wait for the session + profile before redirecting, so reloading a private route never bounces a logged-in user to Sign In.

## Test payment
Stripe test card `4242 4242 4242 4242` (any future date/CVC) on the vendor Subscription page → Upgrade to Premium.

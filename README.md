# PizaViza

A food-ordering app built with Next.js 14 (App Router), Redux Toolkit, and
MongoDB. Browse a menu, filter by Veg/Non-Veg, add items to a cart, check
out, and view past orders.

This is a restructured and redesigned version of the original project —
same core features, cleaner code, and a new wood-fired/order-ticket visual
identity in place of the old neon-gradient look.

## Getting started

```bash
npm install
cp .env.example .env   # then fill in DB_URL and JWT_SECRET
npm run seed            # loads src/data/menu-seed.json into MongoDB
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `DB_URL` | MongoDB connection string (Atlas or local). |
| `JWT_SECRET` | Secret used to sign/verify login session tokens. Use a long random string — `openssl rand -base64 48` works well. |
| `NEXT_PUBLIC_BASE_URL` | Base URL the browser uses to call this app's own API routes, e.g. `http://localhost:3000`. |
| `RAZORPAY_KEY_ID` | Razorpay key ID used to create checkout orders. It is returned to the browser for the Razorpay widget. |
| `RAZORPAY_KEY_SECRET` | Razorpay key secret used only by the server to create and verify payments. Never expose or commit it. |

Never commit `.env` — it's already in `.gitignore`.

Use the sun/moon control in the navigation bar to switch between light and dark themes. Your choice is saved in this browser.

## Project structure

```
src/
  app/
    api/                    API routes, grouped by resource
      auth/signup/route.js  POST   create an account
      auth/login/route.js   POST   log in, returns a JWT
      menu/route.js         GET    list all menu items
      menu/seed/route.js    POST   bulk-insert menu items (one-off use)
      orders/route.js       POST   save a checkout, GET fetch order history
    (routes)/                Pages that share the main layout (route group —
      cart/page.js            doesn't affect the URL, just organizes files)
      login/page.js
      signup/page.js
      orders/page.js
    layout.js                Root layout: fonts, providers, nav/footer
    page.js                  Home page: hero + filterable menu
    globals.css

  components/
    layout/                 Navbar, Footer
    home/                   Hero carousel, MenuCard, CategoryFilter
    cart/                   CartRow
    ui/                     Small shared pieces: Button, FoodTypeBadge

  store/                    Redux + auth context
    store.js                configureStore
    StoreProvider.js        <Provider> wrapper
    AuthContext.js          React Context for login state
    slices/cartSlice.js     Cart reducers (add/remove/qty/checkout)

  lib/
    db/connect.js           Single cached Mongoose connection helper
    auth/jwt.js             Sign/verify JWTs
    auth/password.js        Hash/compare passwords (bcrypt)

  models/                   Mongoose schemas: User, MenuItem, Order
  data/menu-seed.json       Starter menu data
  hooks/useAuth.js          Convenience wrapper over AuthContext

scripts/seed-menu.mjs       Standalone script: `npm run seed`
```

### What changed from the original structure

- API routes were named `api`, `apione`, `apitwo`, `apithree`, `apifour`,
  `apifinal` with no indication of what each did. They're now grouped by
  resource: `api/auth/*`, `api/menu*`, `api/orders`.
- `apithree` (save order) and `apifour` (fetch orders) were merged into one
  RESTful `api/orders` resource — `POST` to save, `GET` to fetch.
- The six near-identical copies of `connectDB()` became one shared,
  connection-cached helper in `lib/db/connect.js`.
- Password hashing and JWT signing moved into `lib/auth/`, instead of being
  re-implemented in every route file with a hardcoded secret string.
- `Redux/`, `wrapper/`, and stray top-level files moved into a single
  `store/` folder; `CounterSlice` (a leftover name from a tutorial) is now
  `cartSlice`.
- An unused duplicate Mongoose model (`cartdata`, identical to the menu
  schema) was removed.
- Everything now lives under `src/`, which is the conventional location for
  app code in a Next.js project and keeps config files at the root
  uncluttered.

### Bugs fixed along the way

- Signup previously saved `localStorage.setItem("token", ...)`'s return
  value (`undefined`) instead of the actual token, because the variable
  holding the response was reassigned. Login/signup now go through a single
  `useAuth().login()` call that stores the token correctly.
- The login API's `GET` handler referenced an undefined `error` variable
  in its catch-all path, which would throw a confusing secondary error
  instead of a clean failure response.
- Cart line totals were recomputed by dividing the running price by the
  running quantity to recover a unit price — this drifts after a few
  updates. Cart items now store `unitPrice` once and compute totals as
  `qty * unitPrice` wherever needed.
- The Mongo connection string and JWT secret were committed in a plaintext
  `.env` file. The repo now ships only `.env.example` with placeholders —
  **if you're reusing the credentials from the original zip, rotate them**,
  since they were already exposed.

## Functionality you can add next

A few natural directions, roughly easiest to most involved:

- **Order status** — add a `status` field to the `Order` model
  (`placed` → `preparing` → `out for delivery` → `delivered`) and show it
  on the orders page.
- **Search** — a text input on the home page filtering `menuItems` by name,
  no backend change needed.
- **Quantity stepper on the cart page** — already half-built; `CartRow`
  has increment/decrement wired up.
- **Admin menu management** — a protected `/admin` page that calls
  `POST /api/menu/seed` or new `PATCH`/`DELETE` routes on `/api/menu` to
  edit items without touching MongoDB directly.
- **Server-verified sessions** — right now the JWT is issued but never
  checked on protected routes (cart checkout, orders) beyond trusting
  `localStorage`. Add a middleware or route check that verifies the token
  via `lib/auth/jwt.js`'s `verifyAuthToken` before trusting the username
  sent from the client.
- **Image uploads for menu items** — swap the seed-data `image` URL field
  for actual file uploads (e.g. via an S3-compatible bucket) if you want to
  manage your own product photography instead of hot-linking images.
- **Order confirmation email** — trigger an email (Resend, SendGrid, etc.)
  from `api/orders`'s `POST` handler after a successful checkout.

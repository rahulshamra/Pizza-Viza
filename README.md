# PizaViza

PizaViza is a full-stack food-ordering application built with Next.js. Customers
can browse a restaurant menu, manage a personal cart, pay through Razorpay, and
review their orders. Administrators can manage listings and review customer
ratings. MongoDB stores users, menu listings, carts, and orders.

## Features

### Customer experience

- Browse menu items grouped by category.
- Filter menu items by vegetarian or non-vegetarian type.
- View product photos, prices, details, and customer ratings.
- Create an account and sign in with a username and password.
- Add items to a per-user cart. Adding items requires sign-in; cart changes are
  saved to MongoDB and restored on a later visit .
- Change quantities, remove items, and clear the cart.
- Pay in INR through Razorpay and view order history.
- Submit or update a rating and review for a product.
- Switch between dark and light themes. The selected theme is saved in the
  browser and shared by the customer and admin navigation bars.

### Admin experience

- Sign in at `/admin/login` using the admin credentials configured in `.env`.
- View menu listings and product ratings.
- Create listings with one or more images uploaded to Cloudinary.
- Use the same theme switcher and visual palette as the customer application.

## Technology

- Next.js 14 App Router and React 18
- JavaScript and Tailwind CSS
- MongoDB with Mongoose
- Redux Toolkit for client cart state
- React Context for client authentication state
- JSON Web Tokens and bcryptjs for customer authentication
- Cloudinary for admin listing images
- Razorpay for checkout
- `react-hot-toast` for notifications

## Requirements

- Node.js 18.17 or newer (Node.js 20 LTS recommended)
- npm
- A MongoDB database (MongoDB Atlas or a local MongoDB server)
- Cloudinary credentials for admin image uploads
- Razorpay credentials for payment checkout

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file from the example:

   **PowerShell**

   ```powershell
   Copy-Item .env.example .env
   ```

   **macOS/Linux**

   ```bash
   cp .env.example .env
   ```

3. Replace the placeholder values in `.env`. Never commit this file or share its
   secrets. `.env` is ignored by Git.

4. Make sure MongoDB is reachable. For MongoDB Atlas, add the development
   machine's public IP address under **Security → Network Access**. In
   production, allow the application server's outbound IP.

5. Seed the menu if the database needs initial listings:

   ```bash
   npm run seed
   ```

   **Warning:** this script deletes all existing `NewListing` documents before
   inserting the contents of `src/data/menu-seed.json`. Back up data before
   running it against a database with listings you want to keep.

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000).

## Environment variables

See [.env.example](./.env.example) for a placeholder template.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DB_URL` | Yes | MongoDB connection string. |
| `JWT_SECRET` | Yes | Signs customer authentication tokens. Use a long, random value. |
| `ADMIN_JWT_SECRET` | Yes | Signs administrator authentication tokens. Use a different long, random value. |
| `ADMIN_USERNAME` | Yes | Admin sign-in username. |
| `ADMIN_PASSWORD` | Yes | Admin sign-in password. Use a unique, strong password. |
| `CLOUDINARY_CLOUD_NAME` | For listing uploads | Cloudinary cloud name. |
| `CLOUDINARY_API_KEY` | For listing uploads | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | For listing uploads | Cloudinary API secret. Keep this server-side. |
| `RAZORPAY_KEY_ID` | For checkout | Razorpay key ID. |
| `RAZORPAY_KEY_SECRET` | For checkout | Razorpay key secret. Keep this server-side. |

Browser API requests use relative same-origin paths. The API key ID is sent to
the browser for the Razorpay checkout widget; never expose
`RAZORPAY_KEY_SECRET`, database credentials, or JWT secrets.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Run the local development server. |
| `npm run build` | Create a production build. |
| `npm start` | Serve a previously built production app. |
| `npm run lint` | Run the Next.js ESLint checks. |
| `npm run seed` | Replace menu listings with the seed data. |

The home page loads menu data directly from MongoDB at request time, so the
database must be reachable when serving the application. It is not queried
during the production build.

## Pages

| URL | Description |
| --- | --- |
| `/` | Hero carousel and filterable menu. |
| `/[id]` | Product details and reviews. |
| `/signup` | Customer registration. |
| `/login` | Customer sign-in. |
| `/cart` | Signed-in customer's cart and checkout. |
| `/orders` | Customer order history and review submission. |
| `/admin/login` | Administrator sign-in. |
| `/admin` | Admin listings and ratings dashboard. |

## API overview

| Method and path | Purpose |
| --- | --- |
| `GET /api/menu` | Read menu listings. |
| `GET /api/productdetails/:id` | Read a product listing. |
| `POST /api/auth/signup` | Create a customer account. |
| `POST /api/auth/login` | Authenticate a customer. |
| `GET /api/cart` | Load the signed-in customer's cart. |
| `POST /api/cart` | Add an item to the signed-in customer's cart. |
| `PUT /api/cart` | Save cart quantity or item changes. |
| `DELETE /api/cart` | Clear the signed-in customer's cart. |
| `GET /api/orders?username=...` | Read order history for a username. |
| `POST /api/orders` | Save an order after checkout. |
| `POST /api/orders/payment/create_order` | Create a Razorpay payment order. |
| `POST /api/orders/payment/verify` | Verify a Razorpay payment signature. |
| `POST /api/rating` | Add or update a product rating. |
| `POST /api/admin/login` | Authenticate an administrator. |
| `GET /api/admin/listings` | Read admin listing data. |
| `POST /api/admin/listings` | Create a listing and upload its images. |
| `POST /api/menu/adddata` | Insert a supplied array of menu listings. |

Cart endpoints require the customer's bearer token. Admin page routes are
redirected to `/admin/login` when there is no admin token. The menu seeding
script is the recommended way to load the checked-in sample menu.

## Data models

- **User** — unique username, email, password hash, and rating references.
- **NewListing** — restaurant and seller names, product details, category,
  food type, size-based prices, image URLs, and embedded ratings.
- **Cart** — one cart per user, with product, size, quantity, and unit price
  information for each cart item.
- **Order** — username, order data, order/payment dates and payment ID, plus
  payment status.

## Architecture

PizaViza is a modular monolith: the Next.js application serves the customer and
admin interfaces as well as the backend API route handlers. MongoDB is the
persistent data store; Razorpay and Cloudinary are external integrations.

```mermaid
flowchart LR
  customer[Customer] --> browser
  admin[Admin] --> browser

  subgraph client[Browser]
    browser[Next.js and React UI]
    state[Auth Context and Redux cart]
    checkout[Razorpay Checkout widget]
    browser --- state
    browser --- checkout
  end

  browser -->|Pages and same-origin API requests| app

  subgraph server[Next.js application server]
    app[App Router pages and API handlers]
    helpers[JWT and password helpers<br/>Mongoose connection<br/>Cloudinary upload helper]
    app --> helpers
  end

  app -->|Server-rendered menu and API data| mongo[(MongoDB)]
  app -->|Create payment order and verify signature| razorpay[Razorpay API]
  checkout <-->|Payment flow| razorpay
  app -->|Upload listing images| cloudinary[Cloudinary]
```

### Request and data flow

- **Menu browsing:** the home page loads listings from MongoDB on the server and
  passes them to the UI. Other menu and product operations use API route
  handlers.
- **Customer cart:** Redux holds the cart for the interactive UI. For a signed-in
  customer, cart API requests send a bearer JWT; the API verifies it and
  persists that customer's cart in MongoDB.
- **Checkout:** the browser requests a Razorpay order from the server, opens
  Razorpay Checkout, and sends the payment response for server-side signature
  verification. After successful verification, the app saves the order in
  MongoDB and clears the cart.
- **Admin listings:** middleware protects admin page navigation. The listing
  API verifies the admin token, uploads images to Cloudinary, and saves the
  listing and image URLs in MongoDB.

Customer authentication state is managed in React Context; the Redux Toolkit
store manages cart state. Customer and admin authentication use separate JWT
secrets and token handling.

### Interview notes

When presenting the design, describe it as a single Next.js application with
clear UI, API, shared-library, and data-store responsibilities—not as
microservices. A production hardening item is to authenticate order read/write
requests and calculate or validate checkout totals on the server rather than
trusting client-submitted usernames or amounts.

## Project structure

```text
src/
  app/
    (routes)/
      [id]/                 Product detail page
      admin/                Admin dashboard, navigation, and login
      cart/                 Cart and checkout
      login/                Customer login
      orders/               Order history
      signup/               Customer registration
    api/                    Next.js API route handlers
    globals.css              Theme and global styles
    layout.js                Root providers, navigation, and page shell
    page.js                  Home page
  components/
    cart/                    Cart rows and cart synchronization
    home/                    Hero, menu cards, and menu filters
    layout/                  Customer navigation and footer
    ui/                      Shared buttons and food-type badge
    ListingTab/               Admin listing table
    RatingTab/                Admin ratings view
    StatCard/                 Admin summary card
    Bage/                     Admin food-type badge
    Stars/                    Star rating display
    newlistingform/           Admin listing creation form
  data/menu-seed.json         Sample menu listings
  hooks/                      Authentication and theme hooks
  lib/
    auth/                     Password and JWT helpers
    db/connect.js             Mongoose connection helper
    Cloudinary/                Image upload helper
    cart.js                   Browser cart API helper
  models/                     Mongoose schemas
  store/                      Redux store, cart slice, and auth context
public/                       Local images and site assets
scripts/seed-menu.mjs         MongoDB menu seed script
```

## Troubleshooting

- **MongoDB connection errors:** check `DB_URL`, cluster status, database
  credentials, and the Atlas Network Access allowlist. The allowlist must
  include the machine or server connecting to MongoDB.
- **Home page cannot load menu:** verify that MongoDB is reachable and menu
  listings have been seeded.
- **Admin uploads fail:** check all Cloudinary variables and confirm the server
  can reach Cloudinary.
- **Checkout cannot start:** check the Razorpay key ID and secret, and use
  credentials for the correct Razorpay mode.
- **Environment changes have no effect:** restart the Next.js development
  server after editing `.env`.


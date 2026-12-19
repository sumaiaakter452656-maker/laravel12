# ShopSphere → Laravel + Inertia.js + React frontend kit

A complete multi-vendor e-commerce frontend: storefront, customer account, seller centre and admin panel — 42 pages built as Inertia React pages, laid out the same way as the Rivora integration kit.

Every page works **today with no backend**: in `demo` mode the catalog, orders and sessions come from `resources/js/ShopSphere/data` and the browser's localStorage. Switch to `server` mode when your Laravel controllers are ready and the same pages render the props you pass and POST to your routes.

## Contents
- `public/shopsphere/css/shopsphere.css` — the whole design system (scoped under `.ss`, light + dark themes, responsive). No Bootstrap/jQuery/Tailwind needed.
- `resources/js/Components/ShopSphere/` — header, footer, mini-cart, product card, quick view, product illustrations, charts, data table, order views, UI primitives, icon set.
- `resources/js/Layouts/ShopSphere/` — `StoreLayout` (persistent storefront shell), `DashboardLayout` (customer / vendor / admin sidebar), `AuthLayout`.
- `resources/js/Pages/ShopSphere/` — `Store/*`, `Auth/*`, `Account/*`, `Vendor/*`, `Admin/*`.
- `resources/js/ShopSphere/` — `config.js`, `lib/` (store, actions, routes, auth, format), `data/` (demo catalog + operations data).
- `laravel/` — `routes/shopsphere.php`, `app/Http/Controllers/ShopSphere/PageController.php`, `config/shopsphere.php`.
- `integration-snippets/` — Blade head, Inertia shared props, page resolver notes.
- `preview/` — standalone Vite harness that runs the frontend without Laravel (`npm i && npm run dev`).

## Pages
| Area | Pages |
|---|---|
| Storefront | Home, Shop / Category / Search (filters, sort, grid/list, pagination), Product (gallery + zoom, variants, reviews, seller box), Flash deals, Stores, Vendor store, Cart (grouped by seller), 3-step Checkout, Order success, Wishlist, Compare, Track order, About, Contact, Help/FAQ, Become a seller, 404 |
| Auth | Login (with demo accounts), Register (shopper / seller), Forgot password |
| Customer | Overview, Orders, Order detail (tracking, cancel, return, buy again), Addresses, Profile & security |
| Vendor | Dashboard (sales chart, low stock, top products), Products (inline stock edit, bulk actions), Add/Edit product (image upload, variants, specs, live preview), Orders, Order detail (accept → ship with tracking → deliver), Earnings & payouts, Reviews (reply), Store settings |
| Admin | Overview (GMV, commission, category mix), Orders (drawer + status), Products (moderation), Vendors (+ applications), Customers, Categories, Payouts, Coupons, Settings |

## 1. Copy files
- `public/shopsphere` → your project's `public/shopsphere`
- `resources/js/*` → merge into your `resources/js` (nothing outside the `ShopSphere` folders is overwritten)
- `laravel/routes/shopsphere.php` → `routes/`, then in `routes/web.php`: `require __DIR__.'/shopsphere.php';`
- `laravel/app/...` and `laravel/config/shopsphere.php` → matching folders

If you already have Breeze routes for `/`, `/login`, `/register`, remove the duplicates from one side.

## 2. Wire up Inertia
- Page resolver must find nested pages — see `integration-snippets/app.jsx.resolver.txt`.
- Load the stylesheet and config — see `integration-snippets/app.blade.head.txt`.
- Share the user with a `role` (`customer` | `vendor` | `admin`) — see `integration-snippets/HandleInertiaRequests.share.txt`.
- `npm run dev`, open `/`.

## 3. Demo mode (default)
`SHOPSPHERE_MODE=demo` (or unset). Try it:
- Sign in at `/login` with a demo button: **customer** `ava@shopsphere.example`, **seller** `vendor@shopsphere.example`, **admin** `admin@shopsphere.example` — any password.
- Place an order as a shopper, then sign in as the seller and accept/ship it; the customer's tracker updates.
- Add a product as the seller; it appears in search and the admin's moderation list.
Demo data is sample content — every product, seller, review and order is invented.

## 4. Going live (server mode)
1. Set `SHOPSPHERE_MODE=server` in `.env`.
2. Fill `PageController::props()` with real data. Each page accepts optional props and falls back to demo data when they're missing, so you can migrate one page at a time:
   - `Store/Home`: `categories, vendors, featured, deals, newArrivals, topRated`
   - `Store/Shop`: `products` (Laravel paginator: `data, total, current_page, last_page, from, to`), `filters`, `category`
   - `Store/Product`: `product, reviews, related` · `Store/VendorStore`: `vendor, products` · `Store/Vendors`: `vendors` · `Store/Deals`: `deals`
   - `Store/OrderSuccess`, `Store/TrackOrder`, `Account/OrderDetail`, `Vendor/OrderDetail`: `order`
   - `Account/*`, `Vendor/Orders`, `Admin/Orders`: `orders` · `Vendor/Products`, `Admin/Products`: `products` · `Admin/Customers`: `customers`
   - Auth and form pages accept `errors` (Inertia validation errors) and `status`.
3. Implement the write endpoints listed at the bottom of `routes/shopsphere.php`. All writes go through `resources/js/ShopSphere/lib/actions.js` — that is the one file to adapt if your URLs differ.
4. Product shape: `{ id, slug, name, vendorId, category, sub, price, compareAt, rating, reviewsCount, stock, sold, images[], colors[[name,hex]], sizes[], description, specs{}, tags[], status }`. When `images` has URLs they replace the illustrated placeholders.
5. Protect `/vendor/*` and `/admin/*` with role middleware (the client guard only runs in demo mode).
6. Payments: card entry is a placeholder for your provider's hosted field (Stripe Elements etc.); never post raw card data to Laravel.

Cart, wishlist, compare and recently viewed stay in localStorage in both modes; sync them to the server on login if you need cross-device carts.

## 5. Customise
- Brand colours, radius and fonts: CSS variables at the top of `shopsphere.css`.
- Currency, tax, free-shipping threshold, commission: `config/shopsphere.php` / `.env`.
- URLs: `resources/js/ShopSphere/lib/routes.js` (keep in sync with `routes/shopsphere.php`, or swap for Ziggy's `route()`).

## Standalone preview
```bash
cd preview
npm install
npm run dev            # http://localhost:5173
npm run build:single   # dist/index.html — one self-contained file
```
The preview aliases `@inertiajs/react` to a small hash-router shim (`preview/src/inertia-shim.jsx`); it is not used in Laravel.

## Before production
- Replace demo copy, contact details and policies.
- Implement the backend endpoints, validation, authorisation policies and payment/payout providers.
- Test with real data volumes (tables paginate client-side in demo mode; paginate server-side in production).

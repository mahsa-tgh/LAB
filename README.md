# SHAH LAB — bilingual catalogue + admin

A Next.js bilingual (Persian RTL / English LTR) product catalogue. This is an enquiry showcase, **not** an online shop: no checkout, card payments, or order fulfilment are implemented.

## What the site does
- Shows product names, reference codes, categories, short descriptions and enquiry status.
- Lets visitors search and filter the catalogue, choose quantities, and build a compact enquiry list.
- Opens the contact destination configured by the administrator with a pre-filled message containing product names, codes, quantities and selected destination.
- Supports Telegram username, Telegram URL, WhatsApp number, email address, or a custom contact URL.
- Bilingual homepage copy, five theme palettes, dark/light mode.

## Admin panel
- URL: `/admin`
- Password: set `ADMIN_PASSWORD` in the deployment environment.
- Manage product records (English/Persian name, category, code, status, description), homepage copy, theme and contact destination.
- `Save & publish` stores the shared site configuration in PostgreSQL; the public catalogue reads that same configuration.
- Product categories in the public filter are generated from the saved product list.

## Telegram contact behavior
For a human support account, choose **Telegram username** and enter `@your_username`, or choose **Telegram link** and enter `https://t.me/your_username`. The visitor's selected products and quantities are encoded as a draft message when Telegram supports the deep link. The visitor still presses Send inside Telegram.

For a Telegram bot, enter its public username/link as the destination. A bot cannot receive and process arbitrary enquiry text merely by setting its username. Automated bot intake requires a private bot token and a server-side webhook integration. Never put the bot token in the admin's public contact field or any `NEXT_PUBLIC_` variable. No bot token is included in this project.

## Liara connection — intentionally left for the final deployment stage
1. Create a Liara PostgreSQL database.
2. Configure `DATABASE_URL` and `DATABASE_SSL=true` as Liara environment variables.
3. Set a strong `ADMIN_PASSWORD` in Liara environment variables.
4. Deploy this Next.js app to Liara (Node 22; port 3000).
5. Open `/admin`, sign in, replace sample catalogue entries with verified records, configure the contact destination, then Save & publish.

The API creates its single-row JSONB configuration table automatically on first access. Until `DATABASE_URL` is set, shared publishing is not active; the site returns an explicit database-not-connected response rather than pretending local browser changes are live.

## Environment variables
See `.env.example`. Keep secrets server-side only.

## Current limitations
- Product image upload / persistent media storage is not included. The current catalogue focuses on names, codes, categories, descriptions and quantity as requested. Image hosting can be added later using Liara Object Storage.
- Telegram direct links prefill the visitor's message where the Telegram client supports it; the visitor must manually send it. Automated bot delivery requires a separately configured bot webhook.
- Admin uses one environment-configured password and an HTTP-only, SameSite session cookie. Use HTTPS in production and a long unique password.
- Replace sample products and publish only information that is verified and lawful for the destination market.


## Build / source audit note

The admin-auth imports use explicit relative paths so the build does not depend on the `@/` alias for these API routes. The expected paths are `app/api/admin/login/route.ts` → `lib/admin-auth.ts` and `app/api/config/route.ts` → `lib/admin-auth.ts`.

A successful live deployment still requires a fresh Vercel build against the uploaded repository and the required server environment variables. The shared publishing API requires `DATABASE_URL`; admin login requires `ADMIN_PASSWORD`.


## Storefront redesign revision
This revision refreshes the public storefront styling and responsive presentation only. It preserves the existing homepage sections, catalogue filtering, quantity selection, enquiry drawer, destination selection, and contact-link behavior. No new admin panel was created in this revision.


### Mobile-first vial update
The public hero is tuned for narrow screens first. The vial is a realistic glass-vial image with a separate SHAH LAB label overlay, remains still by default, and responds to horizontal pointer/touch dragging and arrow keys. The rest of the public storefront and enquiry flow are retained.


### Catalogue-led redesign
The hero is intentionally retained. All sections below it are reorganized into a compact catalogue-first hierarchy inspired by the reference site's information density: catalogue first, destination information next, then quality and support. Mobile product cards are compact horizontal rows with responsive type and spacing. No reference site's product claims, prices, or payment instructions have been copied.

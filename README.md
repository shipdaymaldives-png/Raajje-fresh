# Raajje Fresh

Raajje Fresh is a Maldives-wide B2B produce marketplace connecting verified farmers with verified business buyers.

## Current status
This repository contains the initial Next.js application shell and public landing page. It is an early development build, not yet a production marketplace.

## Product rules
- Public visitors can browse public information and produce listings.
- Only verified business buyers can place orders.
- Farmers must be verified before publishing listings or receiving orders.
- Farmers confirm availability for each order and deliver directly to business buyers.
- Default commission is 0%; administrators can configure rates and effective dates.
- Only active Premium sellers earn Raajje Fresh Coins: 1 coin per MVR 1,000 eligible completed sales; 1 coin = MVR 2.50.
- Free and Trial sellers, and buyers, do not earn coins.
- Seller subscriptions: Free, Premium and Trial; administrators control pricing and assignment.
- Seller bank details and identity documents must be private, encrypted and access-controlled.
- English is the launch language.

## Local development
```bash
npm install
npm run dev
```

## Planned implementation
1. Authentication and role-based access (buyer, farmer, administrator).
2. PostgreSQL schema, migrations and audit logs.
3. Farmer listings and per-order availability confirmation.
4. Buyer RFQs, split supplier orders, delivery confirmation and disputes.
5. Verification workflows and private document storage.
6. Seller subscriptions, commission settings and Premium-only rewards.
7. Notification preferences and delivery providers.
8. Fly.io deployment, database backups, monitoring and security review.

Never commit secrets, identity documents, bank details, or production environment files.

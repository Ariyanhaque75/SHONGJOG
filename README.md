# SHONGJOG (সংযোগ)

> **Smarter Stock. Stronger Connections.**  
> A B2B FMCG Retail & Distribution Management Platform prototype built for **Aethermind 2026 – National Innovation Challenge**, aligned with **UN SDG 12.3** (reducing food waste and losses across supply chains).

---

## Overview

**SHONGJOG** (meaning *Connection*) bridges traditional neighborhood retail shops (*Mudi Dokan*) and FMCG distributors/wholesalers in Bangladesh through a unified digital platform.

> **Note:** This repository is a **frontend-only interactive prototype**. All product catalogs, sales figures (in BDT `৳`), AI demand insights, and order workflows run locally in browser state using illustrative mock datasets with no backend or external APIs.

---

## Key Modules

### Public Landing Page (`/`)
- Product overview, problem breakdown, and retailer/distributor value propositions
- Six core platform pillars and 3-step onboarding workflow
- UN SDG 12.3 food-waste reduction showcase
- Instant **Demo Role Selector** (*Continue as Retailer* / *Continue as Distributor*)

### Retailer Portal (`/retailer/*`)
- **Overview:** BDT sales & inventory valuation KPIs, `Today` / `7 Days` / `30 Days` filters, sales charts, inventory health, low-stock & expiry alerts, and simulated AI recommendations
- **My Inventory:** Searchable, filterable, sortable SKU table with Add/Edit/View/Delete interactions
- **Daily Sales:** Interactive POS-style sales entry that updates daily revenue, transaction history, customer credit records, and stock quantities in real time
- **Expiry Monitor:** Batch tracking across Expired, 7-Day, 30-Day, and Safe buckets with one-click clearance discounts and expired-batch removal
- **Demand Insights:** Simulated AI demand forecasting, expiry risk detection, smart restock suggestions, and Fast/Slow/High/Low demand classification
- **Place Orders & My Distributors:** Browse connected wholesale distributors, build a cart, submit demo orders (synced live to the Distributor Portal), and contact suppliers
- **Customer Notebook:** Digital customer ledger (*Khata*) for tracking customer details, purchase history, and dues
- **Reports & Settings:** Category valuation charts, CSV inventory export, and shop profile settings

### Distributor Portal (`/distributor/*`)
- **Overview:** Wholesale KPIs, monthly revenue chart, top-selling SKUs, recent orders, and low-stock alerts
- **My Products & Inventory Management:** Wholesale SKU CRUD, batch expiry watchlist, and incoming/outgoing/adjustment stock movement logging
- **Retailer Network:** Searchable retailer directory with profiles, credit limits, and order activity
- **Orders Management:** End-to-end order status workflow (`Pending` → `Confirmed` → `Processing` → `Shipped` → `Delivered` / `Cancelled`) synced with Retailer orders
- **Sales & Revenue, Stock Alerts, Reports & Settings:** Wholesale revenue analytics, one-click warehouse restocking, and CSV export

---

## Tech Stack

- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS (`Inter` & `Noto Sans Bengali`)
- **Routing:** React Router (`react-router-dom`)
- **Charts:** Recharts
- **Icons:** Lucide React

---

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   *(On Windows PowerShell, if script execution is restricted, run `npm.cmd run dev`.)*
3. Build for production:
   ```bash
   npm run build
   ```

# CAMPUSBITE — Smart Campus Food Network

**Tagline:** *Better Food. Lower Cost. Smarter Campus.*

An interactive frontend prototype built for the **Swiggy Food for Thought 2.0 Hackathon**, demonstrating how campus-pooled group ordering, budget-first meal discovery, and monthly student expense tracking can improve food affordability for Indian college students while increasing order density and basket size for delivery platforms.

> **Prototype Disclaimer:** CAMPUSBITE is an independent hackathon prototype powered purely by client-side HTML5, CSS3, Vanilla JavaScript, and browser `LocalStorage`. All restaurant listings, campus deals, group orders, and order statuses are simulated demonstration data — no live Swiggy backend, API integration, or payment processing is connected.

---

## Core Problem & Solution

1. **The Student Affordability Gap:** Individual ₹90–₹140 student meals often incur ₹40–₹55 in fixed delivery, packaging, and platform fees (30–45% overhead), while solo baskets fail to qualify for tiered discounts.
2. **Smart Campus Group Ordering (Central Innovation):** Students at the same hostel block, library, or academic quad create a shared order pool with a 6-character invite code (e.g., `HOSTEL4`), add meals independently, remove only their own items, and split fixed delivery fees automatically across members while unlocking pooled discounts.
3. **Strategic Value for Swiggy:** Consolidated drop-point deliveries reduce last-mile rider cost per order, lift average order value (AOV), and drive habitual student retention across campus clusters.

---

## Features Implemented

- **Landing Page (`#home`):** Editorial hero with live group-split preview, clickable popular campus food categories, 3-step workflow explanation, featured demonstration deals, and a **Why CampusBite?** hackathon thesis section.
- **Smart Campus Group Ordering (`#group-orders`):**
  - Create a new group order with automatic unique invitation code generation.
  - Join existing groups via code (includes pre-seeded demo codes `HOSTEL4` and `LIB202`).
  - Acting-as-student switcher for single-device testing by judges.
  - Member ownership enforcement (members can add dishes and remove only their own items).
  - Real-time calculation of individual subtotals, delivery fee split, solo-vs-group savings, group tier discounts, and combined order total.
  - Order lifecycle progression (`Collecting Orders` → `Locked & Ready` → `Placed (Simulated)` → `Delivered`).
  - One-click **Judge Demonstration Mode** (`Load Demo Group`, `+ Simulate Friend Joining`, `Reset Demo Data`).
- **Smart Food Finder (`#explore`):** Live search, Veg/Non-Veg filter, category selector, price bracket pills, budget range slider (₹60–₹250), sort options, empty states, and direct `Add to Order` integration.
- **Student Dashboard (`#dashboard`):** Personalized student summary, daily budget, monthly spending, remaining monthly budget, active group orders, recent order history, and budget-matched meal recommendations.
- **Campus Deals (`#deals`):** Filterable demonstration offers across student combos, affordable lunches, group pools, and restaurant offers with working actions that apply promo codes to active groups or pre-filter the catalog.
- **Food Expense Tracker (`#expenses`):** Editable monthly and daily budget targets, utilization progress bar, add/delete meal expense entries with validation, category filtering, and `LocalStorage` persistence.
- **Rule-Based AI Food Assistant (`#assistant`):** Transparent deterministic recommendation engine scoring meals by budget, dietary preference, meal goal, and time of day — explaining *why* each dish is recommended without pretending to use an external AI API.
- **Simulated Student Login (`Login` modal):** Quick-switch between 3 sample student profiles or sign in with custom student details.

---

## Project Structure

```text
campusbite/
├── index.html          # Semantic HTML5 multi-view application structure
├── style.css           # Responsive editorial & SaaS-inspired stylesheet
├── script.js           # Vanilla JS state management, calculations & LocalStorage
├── README.md           # Project overview, setup, and GitHub Pages guide
└── assets/             # Local editorial Indian food photography (4:3)
    ├── hero-thali.jpg
    ├── veg-thali.jpg
    ├── masala-dosa.jpg
    ├── paneer-bowl.jpg
    ├── chole-bhature.jpg
    └── rajma-chawal.jpg
```

---

## Running Locally & Deploying to GitHub Pages

### Option 1: Open Directly in Browser
Double-click `index.html` (or open it in Chrome, Edge, Firefox, or Safari). All core views, `LocalStorage` persistence, and group ordering features work without any build step or server.

### Option 2: Local Static Server (Recommended for Testing)
```bash
cd campusbite
python -m http.server 8080
```
Then open `http://localhost:8080`.

### Option 3: GitHub Pages Deployment
1. Push the contents of `campusbite/` to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your live prototype will be published directly at `https://<username>.github.io/<repo-name>/`.

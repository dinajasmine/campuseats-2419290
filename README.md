# CampusEats

**Live site:** https://campuseats-2419290.web.app 

CampusEats is a food ordering web app for IIUM students. Students browse mahallah cafe menus and order for pickup. Vendors manage their own menu and orders, and an admin approves new shops.

Built for BICS 3301 Cross-Platform Software Development.

- **Name:** Dina Jasmine binti Mohd Jemanon
- **Matric no.:** 2419290
- **Personal feature (last digit 0):** Search menu by name

## Features

- Register and log in with email and password, or Google
- Browse approved vendors and their menus, updated live from Firestore
- Search a menu by name, with each user's last 5 searches saved as quick buttons
- Cart saved in the browser, and one order placed per vendor
- Live order tracking: Received, Preparing, Ready, Collected
- Change the pickup time or cancel an order while it is still Received
- Roles: student, vendor and admin, with pages for each
- Vendor dashboard: incoming orders with status buttons, menu add, sold out, delete, and editable search words
- Admin page to approve shop applications
- Firestore security rules so each role can only do what it is allowed to

## Tech stack

React, Vite, React Router, Firebase (Authentication, Cloud Firestore, Hosting), Vitest and React Testing Library.

## Run it locally

1. Install the packages:
   ```
   npm install
   ```
2. Create a file named `.env.local` in the project root with your own Firebase values:
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```
   This file is not committed to Git.
3. Start the app:
   ```
   npm run dev
   ```
4. To load the demo shops, log in as an admin and open `/seed` once (development only).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production into `dist` |
| `npm run test:run` | Run all tests once |
| `npm run deploy` | Build, then deploy to Firebase Hosting and publish the Firestore rules |

## Roles

| Role | Can do |
|---|---|
| Student | Browse, order, track and change their own orders |
| Vendor | Manage their own shop's menu and orders |
| Admin | Approve shops and load demo data |

New accounts start as students. A student can apply to open a shop at `/become-vendor`, and an admin approves it.

## Project structure

```
src/
  components/   reusable pieces (cards, forms, route guards)
  context/      AuthProvider and CartProvider
  hooks/        useAuth, useCart, useVendor, useSubscription and others
  pages/        one file per page
  services/     all Firestore code (vendors, orders, users)
  __tests__/    Vitest tests
firestore.rules   security rules
firebase.json     hosting and rules config
```

## Tests

`npm run test:run` runs the tests for checkout validation, the menu item card, the protected route, and my personal feature (menu search).

## Credits

- Course starter code and lab instructions: BICS 3301, IIUM
- Demo shops from classmates: 
    - Bulan Brew (copied from Nur Athiqah Natasha)
    - Ihsan Hub Cafe (copied from Nurnayli)
    - 

## AI use

I used Claude as a coding helper. The details for each week are in [AI_USAGE.md](AI_USAGE.md).
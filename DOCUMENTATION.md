# OtakuBox Platform — Complete Documentation

**Version**: 2.0.0 (Next.js Edition)  
**Last Updated**: April 17, 2026  
**Status**: Stable / Feature Freeze

---

> For design conventions, colors, component patterns, and badge usage, see `DESIGN_SYSTEM.md`.

## Table of Contents

1. [Overview](#1-overview)
2. [Quick Start](#2-quick-start)
3. [Project Structure](#3-project-structure)
4. [Application Shell & Navigation](#4-application-shell--navigation)
5. [Modules & Pages](#5-modules--pages)
6. [Authentication & Session Management](#6-authentication--session-management)
7. [Data Layer](#7-data-layer)
8. [Type System](#8-type-system)
9. [Error Handling](#9-error-handling)
10. [Constants & Configuration](#10-constants--configuration)
11. [Troubleshooting](#11-troubleshooting)
12. [Version History](#12-version-history)

---

## 1. Overview

**OtakuBox** is a high-performance, immersive anime collectible platform built on **Next.js 15**. It merges traditional e-commerce with a gamified **Blind Box Unboxing** system. The platform features high-fidelity "Spotlight" terminals for pre-orders, a digital "Loot Room" (Vault) for collectors, and a seamless checkout flow that intercepts physical artifacts for digital unboxing.

### Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15.5+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4.0-alpha + Custom Glassmorphism |
| Icons | Lucide React |
| Animations | CSS Transitions + Framer Motion (Modals) |
| State Management | React Context API (Auth, Cart, Vault, Wishlist) |
| Persistence | `localStorage` (Auth session & Local Repositories) |

### Key Capabilities

- **Gamified Unboxing**: Immersive 3D-style CSS animations for revealing common, rare, and secret tier figures.
- **The Sanctuary**: A centralized operative dashboard for tracking orders, wishlists, and vault synchronization.
- **Spotlight Terminals**: High-fidelity technical readouts for premium pre-order figures (Megumi Fushiguro, etc.).
- **Vault Persistence**: Digital collection tracking with rarity-based categorization and "Replay" capability for past pulls.
- **Checkout Intercept**: Automatic logic that identifies Blind Box purchases and routes them to the Vault inventory instead of standard shipping.
- **Auth Guarding**: Route-level protection for secure zones like Checkout and the Loot Room.

---

## 2. Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
# App runs at http://localhost:3000
```

### Production Build
```bash
npm run build
npm run start
```

### Authentication Credentials (Local Mode)
The platform uses local persistence for accounts. Any registered account can be accessed via:
```
Email:    mae@otakubox.com (or any registered email)
Password: [Your Password]
```

---

## 3. Project Structure

```
app/
├── (auth)/             # Login & Registration flows
├── (public)/           # Public Shop, Products, Cart, Checkout
├── account/            # The Sanctuary (Protected Dashboard)
├── pre-order/          # Spotlight Terminal (Megumi Figure)
├── vault/              # The Loot Room (Unboxing & Gallery)
├── layout.tsx          # Global Shell & Provider Stack
└── globals.css         # Neon Design System & Globals

components/
├── shared/             # Navbar, Footer, Section Headers
├── ui/                 # Rarity Badges, Glass Panels, Buttons
└── features/
    ├── home/           # Hero, Limited Drop Banners
    ├── products/       # Filters, Product Cards
    ├── checkout/       # Order Summary, Payment Forms
    └── vault/          # BoxRevealModal, Display Case
    
context/
├── AuthContext.tsx     # Session management & User Profile
├── CartContext.tsx     # Shopping basket & Pricing logic
├── VaultContext.tsx    # Inventory, History & Unboxing state
└── WishlistContext.tsx # Item bookmarks

lib/
├── repositories/       # Data Access Layer (Products, BlindBoxes)
├── data/               # JSON datasets (Single sources of truth)
└── utils/              # formatPrice, rarityUtils, classMerger
```

---

## 4. Application Shell & Navigation

### Global Layout (`app/layout.tsx`)

The application is wrapped in a multi-provider hierarchy:
1. `ThemeProvider` (Design tokens)
2. `AuthProvider` (Session check)
3. `CartProvider` / `VaultProvider` / `WishlistProvider` (Logic layers)

### Navigation (`components/shared/Navbar.tsx`)

- **Sticky Glass Header**: Blur-heavy header with neon border-bottom.
- **Dynamic Search**: Desktop-only expanding search bar with hydration-mismatch protection.
- **Operative Status**: Real-time display of user name and rank (Elite rank by default).
- **Cart Indicator**: Live ping for item counts.

---

## 5. Modules & Pages

### 5.1 The Loot Room (`/vault`)
The core gamified experience.
- **Unopened Transmissions**: List of pending blind boxes purchased during checkout.
- **BoxRevealModal**: Immersive modal that handles the "Pull" logic, generating a random item based on series-specific rarity probabilities.
- **Display Case**: Grid view categorized by series (JJK, Naruto, etc.), showing "Unlocked" vs "Total" metrics.
- **Mission Log**: table of past pulls with "Replay" button to relive the unboxing animation.

### 5.2 Spotlight Terminal (`/pre-order`)
A specialized detail page for premium releases.
- **Megumi Fushiguro Shibuya Scramble Figure**: Technical display with material info (PVC/ABS) and scaled diagrams.
- **Purchase Protocol**: Direct link to checkout with pre-order item injection.

### 5.3 Technical Shop (`/products`)
- **Advanced Filtering**: Sidebar with Series, Rarity, and Condition filters.
- **Price Range Radar**: Interactive slider for tactical budget alignment.

### 5.4 The Sanctuary (`/account`)
- **Operative Stats**: Profile overview with "Total Pulls" and "Vault Value".
- **Wishlist Terminal**: Collection of bookmarked artifacts.

---

## 6. Authentication & Session Management

### Login Flow
1. Credential submission → `AuthContext` validation.
2. Success → JSON session stored in `localStorage` (`otakubox_auth_session`).
3. User profile initialized with `avatar_placeholder.webp` if no custom avatar exists.

### Security Guards
Protected routes (`/checkout`, `/vault`, `/account`) utilize a `useEffect` guard that checks `isAuthenticated` and performs an `X-Auth-Redirect` to `/login` if no session is detected.

---

## 7. Data Layer

### Repository Pattern
Data is managed via `lib/repositories/`, abstracting the raw JSON files in `lib/data/`.

- **Product Repository**: Handles standard figure inventory.
- **Blind Box Repository**: Manages mystery box series and their internal probability tables.

### Persistence Lifecycle
1. **Purchase**: Blind Box IDs are saved to `otakubox_vault_boxes`.
2. **Unboxing**: `consumeBox(boxId)` removes the box from the queue.
3. **Storage**: The revealed item is pushed to `otakubox_vault_history` and the `otakubox_vault_collections` state.

---

## 8. Type System

### Figure Rarity
```typescript
enum RarityTier {
  COMMON = 'COMMON',
  RARE = 'RARE',
  SECRET = 'SECRET'
}
```

### Figure Condition
```typescript
enum ProductCondition {
  NEW_SEALED = 'NEW_SEALED',
  MINT_IN_BOX = 'MINT_IN_BOX',
  PRE_OWNED = 'PRE_OWNED'
}
```

---

## 9. Error Handling

- **Hydration Sync**: Navbar inputs use `suppressHydrationWarning` to tolerate browser extension interference.
- **Routing**: 404 handles catch all unmapped digital sectors.
- **Auth Intercept**: Automatic redirection for unauthorized access attempt to encrypted zones.

---

## 10. Constants & Configuration

- `IMAGES_PATH`: Standardized to `/images/` (legacy `/src/assets/` purged).
- `AUTH_SESSION_KEY`: `otakubox_auth_session`.

---

## 11. Troubleshooting

### Unboxing Not Triggering
- Ensure `VaultContext` is wrapping the page.
- Check `localStorage` for `unopenedBoxes` array presence.

### Images Not Rendering
- Verify paths do not start with `@/assets` or `/src/assets`. All assets must reside in `public/images/`.

---

## 12. Version History

### v2.0.0 (Next.js Edition)
- Full migration from React/Vite to Next.js 15 App Router.
- Refactored Unboxing system to use immmersive modal logic.
- Standardized asset pathing to `/public/images/`.
- Implemented Hydration bug fixes for high-traffic navigation elements.

---

**End of Documentation**

# OtakuBox - Complete Creation & Architecture Journey

This document serves as a comprehensive retrospective on how the **OtakuBox Premium Anime Collectibles** ecommerce platform was built. It details the step-by-step evolution from initial concepts, through connecting AI generation tools (Stitch MCP + Antigravity), to establishing the final technical architecture.

---

## Part 1: Setup & Stitch MCP Integration

### 1.1 The Environment Paradigm
The project began as a modern web application built on **Next.js (App Router)** and **React**. The primary goal was to create a highly visual, premium user experience characterized by "glassmorphism," deep dark-mode backgrounds, and vibrant neon accents (magenta, cyan, gold).

### 1.2 Connecting Stitch to Antigravity
The core of the rapid prototyping phase involved utilizing the **Stitch MCP Server** alongside **Antigravity**. 
*   **Design System Initialization:** A base `DESIGN_SYSTEM.md` was established detailing the colors, typography, sizing, and premium visual expectations. Stitch used this to configure internal assets.
*   **Prompt-to-UI Pipeline:** Antigravity actively utilized Stitch MCP's capabilities (`generate_screen_from_text`, `apply_design_system`) to take high-level UI descriptions (e.g., "A premium blind box unboxing modal") and instantly generate robust, responsive React components using Tailwind CSS and Vanilla CSS.
*   **Iterative Refinement:** Stitch generated the visual structure piece-by-piece, while Antigravity refined the logical layer (TypeScript, Context, Routing).

### 1.3 Generating Page by Page
Development followed a component-driven, page-by-page generation approach:
1.  **Global Shell structure:** Generated the `Navbar` and `Footer` ensuring a consistent layout shell. 
2.  **Home Page (`/`):** Composed of high-impact visual sections (`HeroSection`, `TrendingUniverses`, `PreOrderSpotlight`).
3.  **Product Catalog (`/products`):** Generated robust filtering systems (`SidebarFilters`) and a responsive masonry/grid layout (`ProductsContainer`) filled with `ProductCard` components.
4.  **Blind Box Alley & Vault (`/blind-boxes`, `/vault`):** Specialized interactive regions where users can purchase "mystery" boxes, trigger unboxing animations (`BoxRevealModal`), and review their historical loot.
5.  **Product Details Route (`/products/[id]`):** Generated a 360-degree image viewer layout alongside extensive metadata displays.

---

## Part 2: Project Structure & File Architecture

The codebase is strictly organized around scalability, separating UI presentation from business logic and data persistence.

```text
otaku-ecommerce/
├── app/                      # Next.js App Router (Routing Layer)
├── components/               # React Components (Presentation Layer)
├── context/                  # React Contexts (Global State Management)
├── lib/                      # Business Logic, Data, and Services (Core Engine)
├── public/                   # Static Assets (Images, Icons)
└── types/                    # TypeScript Type Definitions
```

### `app/` Directory (Routing)
*   **`(public)/`**: Contains public-facing pages grouped logically (`/products`, `/blind-boxes`, `/cart`, `/checkout`).
*   **`account/` & `vault/`**: Protected routes that rely on user authentication.
*   **`pre-order/`**: Dedicated sub-routing structure specifically showcasing upcoming releases.
*   **`layout.tsx`**: The global HTML shell, integrating `Providers`.
*   **`providers.tsx`**: Wraps the application in React Query, Auth, Cart, and Wishlist context providers. 

### `components/` Directory (Presentation)
Segmented to keep the component tree manageable.
*   **`features/`**: High-level, feature-specific components.
    *   `/home/`: `HeroSection.tsx`, `TrendingUniversesSection.tsx`.
    *   `/products/`: `ProductCard.tsx`, `ProductsContainer.tsx`, `SidebarFilters.tsx`. Contains the shop grid mechanics.
    *   `/vault/`: `BlindBoxCard.tsx`, `BoxRevealModal.tsx`. Contains the heavy gacha-mechanic interaction elements.
    *   `/shop/`: `ShopBySeries.tsx` (Handles interactive visual filtering by franchise).
*   **`shared/`**: Global UI elements (`Navbar.tsx`, `Footer.tsx`).
*   **`ui/`**: Low-level, reusable atoms (`Button.tsx`, `RarityBadge.tsx`, `CountdownTimer.tsx`).

### `context/` Directory (State Management)
*   **`AuthContext.tsx`**: Simulates user authentication, gating premium interactions (wishlisting, unboxing history).
*   **`CartContext.tsx`**: Manages the global cart array, persisting to local storage. 
*   **`WishlistContext.tsx`**: Keeps track of user hearts/likes, interacting heavily with `AuthContext` to prevent guest modifications.

### `lib/` Directory (Core Engine)
This is where the platform's simulated backend resides, providing a clean separation of concerns.
*   **`data/`**: 
    *   `products.json`: The central catalog of static data containing standard products, imported directly from verified sources like Crunchyroll.
    *   `blindBoxes.json`: Contains specialized loot box definitions, odds, and possible item drops.
*   **`repositories/`**: 
    *   `productRepository.ts`, `blindBoxRepository.ts`: Acts as the mock database layer. Directly imports JSON files and previously used `delay()` functions (which were optimized out for performance) to simulate DB queries.
*   **`services/`**: 
    *   `productService.ts`, `vaultService.ts`: The business logic layer. These wrap repository calls to handle complex logic, like filtering by `franchise`, picking weighted random items out of a blind box (`vaultService.ts`), and calculating costs.
*   **`enums/`**: 
    *   `ReleaseStatus.ts`: Strongly typed enumerations for `IN_STOCK`, `PRE_ORDER`, and `SOLD_OUT`.

---

## Part 3: The Technical Evolution and Key Milestones

### 1. From Visuals to Functionality
Initially, the application was composed of raw, static mockups generated by the **Stitch MCP**. 
*   *Phase 1*: Antigravity mapped variables into TypeScript `interfaces` (`types/index.ts`).
*   *Phase 2*: All hardcoded JSON within components was ripped out and centralized into `lib/data/` files.
*   *Phase 3*: React Query (`useQuery`) was introduced to fetch data gracefully via `lib/services/`.

### 2. Gating and Persistence
A major milestone was enforcing **State Persistence** and **Authentication Checks**.
*   Local storage integrations were injected into the `Context` providers so user carts wouldn't vanish on refresh.
*   Components like `ProductCard` and the `Navbar` were updated to actively listen to `AuthContext`. Guest users clicking "Add to Cart" or "Heart" are aggressively redirected to `/login`, matching real-world UX patterns.

### 3. Sourcing Authentic Data
To break away from "Lorem Ipsum" and generic placeholder goods, the engine was pointed toward real-life products.
*   We leveraged web-scraping sub-tasks and API emulation to populate the store with authentic Figma, Nendoroids, and Scale Figures from sites like the **Crunchyroll Store** (e.g., *Attack on Titan*, *Frieren*, *Dandadan*).

### 4. Performance Optimization
As the JSON files grew massively, routing slowed down due to simulated database network latency.
*   Antigravity audited the service layer, stripping out artificial thread `delay()` functions.
*   Component refactors took place across `ProductCard` and banners, replacing blocky native HTML `<img>` tags with strictly optimized `next/image` `<Image fill priority />` elements, establishing near-instantaneous Local Contentful Paints across the grid layouts. 

## Summary Statement
The resulting platform successfully blends **AI-generated visual capabilities (Stitch MCP)** with **robust frontend software architecture (Antigravity)**. It proves that a production-ready, highly complex interactive application (blurring the line between Ecommerce and Gaming) can be rapidly engineered when design primitives are effectively mapped to strong data service layers.

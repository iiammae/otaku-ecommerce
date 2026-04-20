# OtakuBox Platform — Requirements Documentation

---

## 1. Core Functional Requirements

These are the **must-haves** that define the platform’s utility.

### A. Advanced Catalog & Metadata Engine

- **Multi-Taxonomy Filtering**  
  Users must be able to filter by:
  - Franchise (e.g., *Jujutsu Kaisen*)
  - Product Type (e.g., Scale Figure, Nendoroid, Manga)
  - Manufacturer (e.g., Good Smile, Kotobukiya)
  - Release Status (Pre-order, In-stock, Back-order)

- **Condition Tiering**  
  Clear labels for:
  - New / Sealed  
  - Box Damaged  
  - Pre-owned  
  *(Critical for collectors)*

---

### B. Gamified "Blind Box" Experience (Pop Mart Iteration)

- **Virtual Unboxing**  
  A specialized checkout or post-purchase flow where users can virtually open a blind box before shipping.

- **Probability Transparency**  
  Display the odds for:
  - Secret figures  
  - Chase figures  
  *(Required for modern gacha-style systems)*

---

### C. Collector-Specific Checkout

- **Payment Flexibility**
  - Buy Now, Pay Later (BNPL)
  - Pre-order deposit system (e.g., 20% upfront, 80% upon release)

- **Shipping Logic**
  - Hold in Warehouse (combine orders to save shipping)
  - Collector-Grade Packaging (extra protection like double boxing)

---

## 2. Technical & Performance Requirements

Ensures system stability during high-demand events.

- **Elastic Scaling**  
  Backend (e.g., Spring Boot) must handle up to **10x traffic spikes** during limited drops.

- **Real-Time Inventory Locking**  
  - Soft-lock items (5–10 minutes) when added to cart  
  - Prevent overselling of limited stock (e.g., 1-of-100 items)

- **Edge Caching (CDN)**  
  - High-resolution images must load in **under 2 seconds globally**  
  - Use distributed edge servers

- **SEO & Schema Markup**  
  - Automated JSON-LD generation  
  - Support:
    - Product schema  
    - Offer schema  
  - Enables price and stock visibility in search engines

---

## 3. UX & Visual Design Requirements (The "Cool" Factor)

Enhances engagement and brand identity.

- **The "Library" View**
  - Toggle between standard list and "Shelf View"
  - Mimics real-life display shelves for collectors

- **Dynamic Theming**
  - UI colors adapt based on franchise:
    - Example: Green/Black (Demon Slayer)
    - Example: Orange/Blue (Dragon Ball)

- **Mobile-First "Thumb" Navigation**
  - All primary actions (Add to Cart, Filters) must be easily reachable
  - Optimized for one-handed use

---

## 4. Requirement Summary Table

| Category | Requirement | Why It Matters |
|--------|------------|----------------|
| UX | 360° Product Viewer | Collectors need to inspect figures from all angles before purchasing |
| Logic | Pre-order Management | Handles delays and automated balance payments |
| Social | "The Loot Room" | Public profile to showcase user collections |
| Safety | Scalper Protection | Prevents bots and enforces purchase limits (e.g., 1 per customer) |

---

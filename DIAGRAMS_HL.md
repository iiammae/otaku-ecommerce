# OtakuBox Platform — High-Level Diagrams

**Version**: 2.0.0 (Next.js Edition)  
**Last Updated**: April 17, 2026

---

## 01. Site Map (Next.js App Router)

The hierarchical structure of the Next.js application, showing the modular route grouping.

```mermaid
graph TD
    ROOT["app/ (Root Layout)"]
    ROOT --> PUBLIC["(public)/ Group"]
    ROOT --> AUTH["(auth)/ Group"]
    ROOT --> DASH["account/ (The Sanctuary)"]
    ROOT --> VAULT["vault/ (The Loot Room)"]
    ROOT --> PRE["pre-order/ (Spotlight Terminal)"]

    PUBLIC --> HOME["/ Home"]
    PUBLIC --> PRODUCTS["/products Hub"]
    PUBLIC --> CART["/cart (Checkout Flow)"]

    AUTH --> LOGIN["/login"]
    AUTH --> REGS["/register"]

    DASH --> DASH_HOME["/account Overview"]
    DASH --> WISH["/account (Wishlist Support)"]

    VAULT --> UNOPENED["Unopened Transmissions"]
    VAULT --> DISPLAY["Personal Display Case"]
```

---

## 02. The Blind Box Acquisition Lifecycle

How physical purchases translate into digital unboxing experiences.

```mermaid
flowchart TD
    A([User clicks Shop All]) --> B[Adds Blind Box series to Cart]
    B --> C[Checkout Interface]
    C --> D{Item Analysis}
    
    D -->|Standard Figure| E[Direct Ownership]
    D -->|Blind Box| F[Digital Transmission Queue]
    
    F --> G([User enters /vault])
    G --> H[Clicks 'Access' on Transmission]
    H --> I["REVEAL PROTOCOL (CSS Animations)"]
    I --> J[Rare Roll Check]
    J --> K[Item Added to Display Case]
```

---

## 03. Unboxing Probability Logic

The sequence of rarity generation within the `BoxRevealModal`.

```mermaid
flowchart LR
    START([Trigger Reveal]) --> ROLL[Generate Random 0-99]
    
    ROLL -->|0-4| SECRET[Secret Pull - Magenta Glow]
    ROLL -->|5-19| RARE[Rare Pull - Cyan Glow]
    ROLL -->|20-99| COMMON[Common Pull - White Glow]
    
    SECRET --> SAVE[Save to Vault History]
    RARE --> SAVE
    COMMON --> SAVE
```

---

## 04. State Persistence Model

How the platform maintains memory across sessions.

```mermaid
flowchart TD
    UI["UI Components"] --> CONTEXT["Context Layer Providers"]
    
    subgraph PROVIDERS["Logical Domains"]
        AUTH["AuthContext"]
        CART["CartContext"]
        VAULT["VaultContext"]
    end
    
    CONTEXT --> PROVIDERS
    
    PROVIDERS --> LOCAL["LocalStorage (Physical Layer)"]
    
    LOCAL -->|otakubox_auth_session| AUTH
    LOCAL -->|otakubox_cart_items| CART
    LOCAL -->|otakubox_vault_boxes| VAULT
    LOCAL -->|otakubox_vault_history| VAULT
```

---

## 05. Spotlight Terminal (Pre-Order) Flow

```mermaid
sequenceDiagram
    participant User
    participant HP as Home Page
    participant SP as Spotlight Terminal
    participant CO as Checkout

    User->>HP: Clicks 'Secure Now' on Banner
    HP->>SP: Navigate to /pre-order
    SP->>SP: Load Technical Diagrams (Scale/Material)
    User->>SP: Clicks 'Initiate Pre-Order'
    SP->>CO: Redirect with Item-ID Injection
    CO-->>User: Render Secure Checkout Terminal
```

---

**End of Diagrams**

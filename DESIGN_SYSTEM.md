# OtakuBox E-Commerce — Design System

> **Single source of truth** for all visual decisions in the OtakuBox E-Commerce platform.
> Next.js 15 (App Router) + Tailwind CSS 4.0-alpha.
> Every new component, page, and feature MUST reference this document to maintain the premium cyberpunk immersive aesthetic.
> Global Styles: `./index.css` (mapping CSS variables to Tailwind tokens).

---

## 1. Brand Identity

| Property | Value |
|---|---|
| Product Name | OtakuBox Anime Collectibles |
| Brand Tone | Premium, immersive, gamified, vibrant |
| Aesthetic Style | Cyber-neon, glassmorphism, dark-mode exclusive |
| Typography Vibe | Futuristic but legible, high-contrast |

---

## 2. Color System

All colors are natively scoped as CSS custom properties in `:root` inside `./index.css`.

### 2.1 Brand & Action Colors

| CSS Var | Hex / RGBA | Usage |
|---|---|---|
| `--clr-primary` | `#06B6D4` (Cyan) | Primary CTAs, glow highlights, active UI. |
| `--clr-accent` | `#E879F9` (Fuchsia) | Gamified actions, unboxing triggers. |
| `--clr-gold` | `#FBBF24` (Amber) | Legendary/Chase rarity, star ratings. |

### 2.2 Surface & Neutral Colors

| CSS Var | Hex / RGBA | Usage |
|---|---|---|
| `--clr-bg` | `#0F172A` (Slate 900) | Global body background. |
| `--clr-surface` | `rgba(255, 255, 255, 0.05)` | Card backgrounds, panels (with blur). |
| `--clr-text` | `#F1F5F9` (Slate 50) | Core body headers and text. |

---

## 3. Typography

| Role | Font Family | Class |
|---|---|---|
| Display / Headline | `Space Grotesk` | `font-display` |
| Monospace / Technical | `JetBrains Mono` | `font-mono` |
| Body / Descriptions | `DM Sans` | `font-body` |

---

## 4. Component Patterns

### 4.1 Glassmorphism (`.glass-panel`)
The core UI building block for cards and containers.
```css
.glass-panel {
  background: var(--clr-surface);
  border: 1px solid var(--clr-border);
  backdrop-filter: blur(12px);
  border-radius: var(--radius-card);
}
```

### 4.2 Icons
We use **Lucide React** for all UI iconography to maintain weight consistency and easy coloring.
- Standard sizes: `16px` (UI hints), `24px` (Section headers).

### 4.3 Neon Glows
Custom utility classes are used for volumetric lighting effects:
- `shadow-glow-cyan`
- `shadow-glow-magenta`
- `shadow-glow-gold`

---

## 5. Rarity System

| Rarity | Style |
|---|---|
| **LEGENDARY** | Gold pulse, Amber glow, High impact labels. |
| **SECRET** | Magenta/Fuchsia accents, glass-depth. |
| **RARE** | Cyan accents, sleek borders. |
| **COMMON** | Muted Slate/Silver accents. |

---

## 6. Do / Don't

| Do | Don't |
|---|---|
| Use `font-display` for all uppercase headings. | Use standard sans-serif for high-impact labels. |
| Apply `backdrop-blur-3xl` on global overlays. | Use solid opaque backgrounds for modals. |
| Use `Lucide React` for consistency. | Mix multiple icon sets (Material/FontAwesome). |

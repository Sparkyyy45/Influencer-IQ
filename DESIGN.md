# 🎨 InfluencerIQ — Design System & Style Guidelines

This document outlines the styling standards, color tokens, typography systems, and UI patterns used across the InfluencerIQ investor prototype.

---

## 🌈 Brand Color System (OKLCH Color Space)

InfluencerIQ uses modern **OKLCH** color values inside Tailwind CSS v4 to provide vibrant, high-gamut colors that look premium on modern displays.

| Token | CSS Variable Name | Color | Visual Rationale |
| :--- | :--- | :--- | :--- |
| **Brand Primary** | `--color-brand-primary` | `oklch(0.62 0.24 285)` | **Electric Violet** — Used for primary actions, buttons, and matching highlights. |
| **Brand Secondary** | `--color-brand-secondary` | `oklch(0.68 0.22 320)` | **Magenta Pink** — Used for sub-metrics, status indicators, and gradient fades. |
| **Brand Accent** | `--color-brand-accent` | `oklch(0.84 0.18 140)` | **Neon Mint Green** | Used for successful transactions, matched indicators, and positive ROI metrics. |
| **Space Black** | `--color-bg-dark` | `oklch(0.11 0.01 250)` | Deep cosmic black background providing rich contrast. |
| **Sleek Card** | `--color-card-dark` | `oklch(0.15 0.015 250)` | Elevated backdrop for panels and modals. |
| **Cosmic Border** | `--color-border-dark` | `oklch(0.22 0.02 250)` | Subtle border separators keeping cards integrated. |

---

## 🔠 Typography System

InfluencerIQ leverages Google Fonts loaded asynchronously to optimize rendering performance:

* **Display Font (Headers)**: `Outfit` — A geometric, modern sans-serif that feels clean and futuristic. Used for page titles, modal titles, and match scores.
* **Sans Font (Body Text)**: `Inter` or `SF Pro` — Designed for maximum readability on mobile screen sizes. Used for stats grid, labels, guides, and text descriptions.
* **Mono Font (Metadata)**: `JetBrains Mono` or `Fira Code` — Used for database IDs, proxy IP addresses, and console logs.

---

## 💎 Custom Visual Patterns

### 1. Glassmorphism Panels
To achieve a premium glassmorphic feel, cards use:
```css
.glass-panel {
  background: rgba(20, 21, 30, 0.7);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.07);
}
```

### 2. Smooth Floating Interactions
Interactive elements use custom ease-in-out transformations to lift on hover:
```css
.glass-panel-hover {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.glass-panel-hover:hover {
  transform: translateY(-3px);
  background: rgba(24, 25, 38, 0.85);
  border-color: rgba(170, 59, 255, 0.25);
  box-shadow: 0 16px 36px -12px rgba(170, 59, 255, 0.2);
}
```

### 3. Shimmer Loading State
When matching operations are invoked, custom keyframe loaders indicate active calculations:
```css
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
.shimmer-loader {
  background: linear-gradient(90deg, rgba(255,255,255,0.02) 25%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.02) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.6s infinite linear;
}
```

---

## 📱 Mobile-First Guidelines

* **Touch Targets**: All buttons and selects are structured with at least `py-2.5` (minimum 44px height) to accommodate touch gestures on mobile devices.
* **Form Grid**: The campaign form adapts from a standard vertical column on small screens to a side-by-side split grid on larger screens.
* **Side-by-Side Comparison**: The comparison drawer slides up from the bottom on mobile screens, shifting to a sticky horizontal overlay on desktops.
* **Masked Content Guidelines**: Masked text fields (e.g. coordinates under privacy locks) retain structured widths so UI components do not shift when elements decrypt.

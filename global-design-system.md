# VYOMARC Global Section Header Design System

This document captures the exact HTML structure, CSS styling, color palette, typography, spacing, and animation rules used for section headers across `vyomarctech.com` (extracted from `index.html`, `css/style.css`, and `script.js`).

---

## 1. Section Header Structure (HTML)

The website uses two primary section header patterns:
1. **Standard Centered Pill-Badge Header** (used in **Our Core Offerings**, **What We Do**, **Industries We Serve**, **Free Tools**, etc.)
2. **Left-Aligned Dash-Badge Header** (used in **Our Process / The Engineering Lifecycle**)

### Pattern A: Standard Centered Pill-Badge Header (`What We Do` / `Our Core Offerings`)

```html
<div class="section-header">
  <span class="section-badge">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
      <polyline points="2 17 12 22 22 17"></polyline>
      <polyline points="2 12 12 17 22 12"></polyline>
    </svg>
    <span>What We Do</span>
  </span>

  <h2 class="section-title">
    End-to-End
    <span class="highlight-text">
      Digital Solutions
      <svg class="wwd-sparkle-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
        <line x1="16" y1="4" x2="22" y2="2"></line>
        <line x1="18" y1="10" x2="23" y2="9"></line>
        <line x1="13" y1="2" x2="16" y2="7"></line>
      </svg>
      <svg class="wwd-underline-svg" viewBox="0 0 220 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M4 13C55 4 165 4 216 13" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
      </svg>
    </span>
  </h2>

  <p class="section-sub">End-to-end digital craftsmanship from concept to scale.</p>
</div>
```

### Pattern B: Left-Aligned Dash-Badge Header (`Our Process`)

Instead of a pill badge, **Our Process** uses a small horizontal yellow dash (`<span class="lifecycle-badge-dash">`) before uppercase text:

```html
<div class="lifecycle-header">
  <div class="lifecycle-badge">
    <span class="lifecycle-badge-dash" aria-hidden="true"></span>
    <span class="lifecycle-badge-text">OUR PROCESS</span>
  </div>

  <h2 class="lifecycle-title">
    The Engineering
    <span class="highlight-text">
      Lifecycle
      <svg class="lifecycle-sparkle-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
        <line x1="16" y1="4" x2="22" y2="2"></line>
        <line x1="18" y1="10" x2="23" y2="9"></line>
        <line x1="13" y1="2" x2="16" y2="7"></line>
      </svg>
      <svg class="lifecycle-underline-svg" viewBox="0 0 180 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M4 11C45 3 135 3 176 11" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
      </svg>
    </span>
  </h2>

  <p class="lifecycle-sub">A battle-tested methodology for shipping software that works.</p>
</div>
```

### Key Structural Notes
- **Color Variation:** Achieved by wrapping the emphasized word(s) inside `<span class="highlight-text">` (blue `#0284c7`) or `<span class="arch-highlight">` (navy `#0a192f`).
- **Yellow Underline Implementation:** Implemented as an inline `<svg>` `<path>` (curved stroke) positioned absolutely beneath the `<span>` text, NOT a CSS `::after` pseudo-element or external image. Optional 3-line sparkle accent (`wwd-sparkle-svg` / `lifecycle-sparkle-svg`) sits at the top-right corner of the highlighted span.
- **Subtitle Paragraph:** Uses `<p class="section-sub">` (or `<p class="lifecycle-sub">`).

---

## 2. Section Header Styling (CSS)

### Exact Hex Color Palette
| Role | Hex Code | Usage |
| :--- | :--- | :--- |
| **Navy Text (Primary Heading)** | `#0a192f` | `.section-title`, `.lifecycle-title`, `.lifecycle-badge-text`, `.arch-highlight` |
| **Navy Text (Base Fallback)** | `#0b2c4a` | Base `.section-title` and `body` text |
| **Blue Highlight Text** | `#0284c7` | `.highlight-text`, `.section-badge svg` |
| **Pill Badge Background** | `#e0f2fe` | `.section-badge` background |
| **Pill Badge Text** | `#0369a1` | `.section-badge` text |
| **Yellow Underline & Accents** | `#fbbf24` | Underline SVG `stroke`, Sparkle SVG `stroke`, `.lifecycle-badge-dash` background |
| **Gray Subtitle Text** | `#64748b` | `.what-we-do-section .section-sub`, `.lifecycle-sub` |
| **Darker Slate Subtitle Text** | `#475569` / `#4a5b6e` | `.enterprise-solutions-section .section-sub`, base `.section-sub` |

### Typography
- **Font Family:**
  - Headings (`h1, h2, h3, h4`): `"Poppins", "Inter", sans-serif`
  - Body, Badges & Subtitles: `"Inter", sans-serif`
- **Font Sizes & Weights:**
  - `.section-badge`: `0.88rem`, `font-weight: 700`, `letter-spacing: -0.01em`
  - `.lifecycle-badge-text`: `0.85rem`, `font-weight: 700`, `letter-spacing: 0.14em`, `text-transform: uppercase`
  - `.section-title` (Section-specific): `clamp(2.2rem, 5vw, 2.9rem)`, `font-weight: 800`, `letter-spacing: -0.03em`, `line-height: 1.2`
  - `.lifecycle-title`: `clamp(2.3rem, 4.2vw, 3.2rem)`, `font-weight: 800`, `letter-spacing: -0.03em`, `line-height: 1.15`
  - `.section-sub`: `clamp(1rem, 2vw, 1.125rem)` (or `1.05rem`), `font-weight: 400`, `line-height: 1.6` to `1.65`

### Exact CSS Classes

```css
/* Pill Badge */
.section-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: #e0f2fe;
  color: #0369a1;
  border-radius: 999px;
  padding: 6px 18px;
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-bottom: 18px;
}
.section-badge svg {
  color: #0284c7;
  flex-shrink: 0;
}

/* Dash Badge (Our Process) */
.lifecycle-badge {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.lifecycle-badge-dash {
  width: 28px;
  height: 3px;
  background-color: #fbbf24;
  border-radius: 2px;
}
.lifecycle-badge-text {
  font-size: 0.85rem;
  font-weight: 700;
  color: #0a192f;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

/* Highlight Span & Yellow Underline SVG */
.highlight-text {
  position: relative;
  display: inline-block;
  color: #0284c7;
}
.highlight-text .wwd-underline-svg,
.lifecycle-underline-svg,
.arch-underline-svg {
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 100%;
  height: 12px; /* 14px for wwd-underline-svg */
  pointer-events: none;
}
.highlight-text .wwd-sparkle-svg,
.lifecycle-sparkle-svg {
  position: absolute;
  top: -12px; /* -14px for lifecycle-sparkle-svg */
  right: -24px;
  pointer-events: none;
}
```

### Yellow Underline SVG Properties
- **Stroke Color:** `#fbbf24`
- **Stroke Width:** `4`
- **Stroke Linecap:** `round`
- **Position:** `position: absolute; left: 0; bottom: -8px; width: 100%; pointer-events: none;`
- **Animation:** Static crisp curve (no stroke-dashoffset animation).

---

## 3. Spacing & Animations

### Spacing Values
- **Section Container Padding:** `85px 0 80px` (`.enterprise-solutions-section`), `95px 0 105px` (`.lifecycle-section`).
- **Header Wrapper (`.section-header`):** `max-width: 820px; margin: 0 auto 52px; text-align: center;` (base `.section-header` uses `max-width: 700px; margin: 0 auto 56px;`).
- **Left-Aligned Header (`.lifecycle-header`):** `max-width: 780px; margin-bottom: 40px; text-align: left;`
- **Badge to Title Gap:** `margin-bottom: 18px` on `.section-badge` and `.lifecycle-badge`.
- **Title to Subtitle Gap:** `margin-bottom: 16px` on `.section-title` and `.lifecycle-title`.
- **Subtitle Max Width:** `620px` to `720px` (`margin: 0 auto;` when centered).

### Scroll & Load Animations
- **Section Headers:** Static on load (no `IntersectionObserver` or fade-up classes attached to `.section-header` or `.lifecycle-header` so headings render immediately with zero CLS).
- **Child Cards:** Cards beneath the headers use `.fade-up` and `.scroll-fade-up` classes for subtle entrance transitions, while the header itself remains immediately visible.

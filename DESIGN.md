---
name: Executive Logistics Suite
colors:
  surface: '#effcf8'
  surface-dim: '#cfddd9'
  surface-bright: '#effcf8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#e9f7f3'
  surface-container: '#e3f1ed'
  surface-container-high: '#ddebe7'
  surface-container-highest: '#d8e5e2'
  on-surface: '#121e1c'
  on-surface-variant: '#414848'
  inverse-surface: '#273330'
  inverse-on-surface: '#e6f4f0'
  outline: '#717878'
  outline-variant: '#c1c8c7'
  surface-tint: '#446463'
  primary: '#052827'
  on-primary: '#ffffff'
  primary-container: '#1e3e3d'
  on-primary-container: '#88a9a7'
  inverse-primary: '#abcdcb'
  secondary: '#38608f'
  on-secondary: '#ffffff'
  secondary-container: '#a2c9fd'
  on-secondary-container: '#2a5482'
  tertiary: '#331f00'
  on-tertiary: '#ffffff'
  tertiary-container: '#4f3300'
  on-tertiary-container: '#c79b57'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c7e9e7'
  primary-fixed-dim: '#abcdcb'
  on-primary-fixed: '#00201f'
  on-primary-fixed-variant: '#2c4c4b'
  secondary-fixed: '#d2e4ff'
  secondary-fixed-dim: '#a2c9fd'
  on-secondary-fixed: '#001c37'
  on-secondary-fixed-variant: '#1c4975'
  tertiary-fixed: '#ffddb0'
  tertiary-fixed-dim: '#efbe77'
  on-tertiary-fixed: '#281800'
  on-tertiary-fixed-variant: '#614002'
  background: '#effcf8'
  on-background: '#121e1c'
  surface-variant: '#d8e5e2'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-md-medium:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  label-xs:
    fontFamily: Hanken Grotesk
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 1.5rem
  margin-desktop: 2.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system establishes an executive-tier, high-density operations command platform tailored for logistics supervisors and tracking operators. It bridges high-throughput industrial telemetry with executive polish. The aesthetic is modern, restrained, and strictly focused on cognitive clarity, transforming operational monitoring from an administrative utility into a precise decision cockpit.

The visual style is Corporate Modern with crisp low-radius geometry and high-contrast slate-teal data density. It prioritizes information stability over decorative flourishes: razor-sharp division lines, muted structural layers, subtle tactile interactions, and uncompromising typographic hierarchy. The design communicates authoritative composure, continuous operational control, and effortless tracking across intensive monitoring shifts.

## Colors

The palette balances authoritative deep pine and slate teal with functional semantic tones designed specifically for long observation cycles without visual fatigue. All contrast pairings strictly respect WCAG 2.2 AA standards (yielding a minimum 4.5:1 ratio for running copy and 3:1 for interactive bounds and glyphs).

### Surface & Foundation
- **Canvas Base:** `#F6F7F6` — Clean neutral ground that softens monitor glare during sustained daylight monitoring.
- **Card & Table Surface:** `#FFFFFF` — Pure white foreground anchor providing crisp isolation for data records.
- **Subtle Layering / Hover:** `#F0F5F3` — Soft tint applied to table rows on pointer hover, interactive pill backgrounds, and resting control states.
- **Structural Dividing Line:** `#E4E9E7` — Precision divider tone defining boundaries without heavy drop shadows.

### Core Brand & Interaction
- **Primary Base (`#1E3E3D`):** Deep Slate Teal. Serves as key interactive emphasis, header navigation anchors, primary action controls, and high-priority metrics.
- **Primary Hover (`#274C4A`):** Controlled step upward in brightness for clear tactile responsiveness.
- **Primary Soft Tint (`#E8F0EE`):** Low-saturation teal backing for highlighted rows, active filtering chips, and selected states.

### Data & Content Contrast
- **Main Text (`#202B2A`):** Near-black slate providing 13.5:1 contrast against `#FFFFFF` surfaces for maximum legibility of order identifiers, timestamps, and recipient addresses.
- **Secondary Body (`#687572`):** Calm mid-tone neutral delivering 4.8:1 contrast for secondary metadata, labels, and table column titles.
- **Muted / Inactive (`#929D99`):** De-emphasized slate for placeholders, table sorting inactive indicators, and disabled border states.

### Semantic Telemetry Badges
Status indicators pair muted pastel surfaces with deep saturation typography to prevent visual noise across dense data grids:
- **New Order (Signal Blue):** Text `#365F8D` on Background `#EAF1F8` (Outline: `#D3E1F1`).
- **In Transit (Operational Amber):** Text `#8A6426` on Background `#F7F0E3` (Outline: `#EBD8B7`).
- **Delivered / Completed (Resolved Green):** Text `#34745A` on Background `#EAF3EE` (Outline: `#CFE5DA`).
- **Critical / Error Alert:** Text `#A44848` on Background `#FBEBEB` (Outline: `#F4C7C7`).

## Typography

The typographic architecture combines the structured geometric authority of `Manrope` for display headers and metric summaries with the high-legibility Grotesque balance of `Hanken Grotesk` for dense lists, body copy, and tabular values. 

For Arabic language contexts (RTL), typography relies on system-optimized fallbacks with equivalent vertical balance and metrics, ensuring baseline harmony between Latin numerical characters (tracking IDs, currency amounts, timestamps) and Arabic script glyphs.

### Typographic Rules & Hierarchy
- **Tracking Identifiers & Reference IDs:** Must render in `body-md-medium` with tabular numeric lining enabled (`font-variant-numeric: tabular-nums`) to guarantee clean column alignment across thousands of rows.
- **RTL & Directionality Handling:** When rendering Arabic copy, font sizing must maintain strict minimum line heights to prevent descender and diacritic collisions. Line heights are explicitly scaled at 1.4x to 1.5x minimum.
- **Table Headers:** Strictly assigned to `label-sm` (13px, Medium 500) rendered in secondary text color (`#687572`) to enforce visual distinction between metadata chrome and actionable record entries.
- **Card & Section Titles:** Standardized to `headline-md` (18px, Semibold 600) with compact line spacing to preserve vertical space in dashboard views.

## Layout & Spacing

The layout operates on a disciplined 4px mathematical increment (`0.25rem` scale), optimized for high data density without feeling congested. The system balances spatial economy with visual breathing room so dispatchers can parse critical alerts quickly.

### Grid Structure
- **Desktop (>= 1280px):** 12-column responsive grid with `margin-desktop: 2.5rem` and `gutter-desktop: 1.5rem`. Max container constraint spans 1600px for ultrawide logistics monitoring stations.
- **Tablet (768px - 1279px):** 8-column layout with `margin-tablet: 1.5rem` and `gutter: 1rem`. Data tables seamlessly enable horizontal scroll locks on primary identifier columns.
- **Mobile (< 768px):** 4-column reflow with `margin: 1rem` and `gutter: 1rem`. High-density tabular views automatically collapse into modular vertical card components.

### RTL Spatial Flow Rules
All spacing definitions must mirror automatically based on text direction:
- Right margins become left margins; physical start/end logical properties (`margin-inline-start`, `padding-inline-start`) must be enforced across all CSS and token mappings.
- Icon-to-text gaps use `space-sm` (8px). In RTL layouts, the trailing inline margin moves to the icon's left boundary.

## Elevation & Depth

To preserve an executive, high-precision aesthetic, the design system minimizes heavy drop shadows. Spatial hierarchy is maintained through crisp structural contours, tonal boundary contrast, and shallow ambient deflections.

### Surface Hierarchy
- **Canvas (Layer 0):** Neutral `#F6F7F6` baseline tone.
- **Cards & Data Tables (Layer 1):** `#FFFFFF` surfaces defined by a crisp 1px solid border (`#E4E9E7`) and an ambient micro-shadow: `0 1px 3px 0 rgba(0, 0, 0, 0.04)`.
- **Raised Interactive Dropdowns & Popovers (Layer 2):** `#FFFFFF` container with `border: 1px solid #E4E9E7` and a soft ambient shadow: `0 4px 12px -2px rgba(30, 62, 61, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.03)`.
- **Modals & Slide-over Inspectors (Layer 3):** Highest resting layer, supported by an executive-grade shadow: `0 12px 28px -4px rgba(30, 62, 61, 0.12), 0 4px 8px -2px rgba(0, 0, 0, 0.04)`. Accompanied by a semi-translucent slate backdrop overlay: `rgba(32, 43, 42, 0.35)` with a 2px background blur filter.

### State Transitions
Hover states on interactive surfaces (such as data table rows and actionable metric cards) must not lift or displace coordinates (no `transform: translateY`). Depth changes are signaled through background tone transitions to `#F0F5F3` and border accent shifts.

## Shapes

The interface embraces a low-radius, structured shape language (`roundedness: 1`), reinforcing an architectural, professional, and tool-grade impression. By avoiding overly rounded forms, the screen real estate remains compact and data-aligned.

### Geometry Specifications
- **Micro Badges & Status Chips:** 4px to 6px border radius (`0.25rem` to `0.375rem`). Crisp structural framing that preserves interior space.
- **Interactive Controls (Buttons, Inputs, Select Triggers):** Standardized to 6px border radius (`0.375rem`), balancing modern soft touch with rectangular stability.
- **Containers, Data Tables, & Metric Cards:** 8px to 12px border radius (`0.5rem` to `0.75rem`). Exterior envelopes remain cleanly squared, avoiding soft corners that waste horizontal scanning room.
- **Avatars & Pure Status Icon Anchors:** Strict circular form factors (`rounded-full`) used sparingly only when denoting user profiles or operational agent state pins.

## Components

### Buttons
- **Primary:** Background `#1E3E3D`, Text `#FFFFFF`, font `label-md`. Hover background `#274C4A`. Active scale `0.98`. Focus outline: 2px offset solid `#1E3E3D`.
- **Secondary:** Background `#E8F0EE`, Text `#1E3E3D`, Border 1px solid transparent. Hover background `#DDE8E5`.
- **Outline:** Background `#FFFFFF`, Text `#202B2A`, Border 1px solid `#E4E9E7`. Hover background `#F0F5F3`, border `#D3DBD8`.
- **Disabled:** Background `#F6F7F6`, Text `#929D99`, Border 1px solid `#E4E9E7`, cursor `not-allowed`.
- **Loading:** Shows an inline rotating indicator (size 16px) with an opacity of 0.8; button remains disabled to prevent duplicate submissions.

### Input Fields & Search
- **Height & Spacing:** Uniform 40px height with 12px inline padding (`padding-inline: 0.75rem`).
- **Resting:** Background `#FFFFFF`, Border 1px solid `#E4E9E7`, Text `#202B2A`, Placeholder `#929D99`.
- **Focused:** Border 1.5px solid `#1E3E3D`, subtle glow box-shadow `0 0 0 3px rgba(30, 62, 61, 0.12)`.
- **RTL Search Variant:** Magnifying glass icon anchored to the right inline position (`right: 12px` in RTL, `left: 12px` in LTR) with a clear trigger button mirrored to the opposite boundary.

### Status Semantic Badges
Badges are non-interactive data labels rendered with `label-xs` (11px, weight 600) with 4px vertical and 8px horizontal padding (`padding: 0.25rem 0.5rem`), rounded to 6px.
- **New Order:** Background `#EAF1F8`, Text `#365F8D`, Border 1px solid `#D3E1F1`.
- **In Transit:** Background `#F7F0E3`, Text `#8A6426`, Border 1px solid `#EBD8B7`.
- **Delivered:** Background `#EAF3EE`, Text `#34745A`, Border 1px solid `#CFE5DA`.

### Data Table Architecture
- **Header:** Height 44px, Background `#F6F7F6`, Text `label-sm` (`#687572`), bottom border 1px solid `#E4E9E7`. Text aligned to `inline-start`.
- **Body Rows:** Height 52px, Background `#FFFFFF`, Text `body-md` (`#202B2A`), bottom border 1px solid `#E4E9E7`.
- **Hover State:** Smooth transition to `#F0F5F3` on cursor hover across the full row.
- **Empty State:** Centered container with 48px vertical padding, neutral icon in `#929D99`, primary message in `headline-sm`, and secondary helper text in `body-sm`.
- **Loading State:** Shimmering skeleton rows with pulsating background gradients between `#F6F7F6` and `#EAEFEA`.

### Mobile Card Reflow (Adaptive Data View)
On viewports under 768px, rows reflow into individual cards:
- Container with 12px padding, white background, and 1px solid `#E4E9E7` border.
- Header row with Order ID on `inline-start` and Status Badge on `inline-end`.
- Two-column interior grid displaying timestamp, destination hub, driver, and payload values.

### Feedback Alerts & Banners
- Banner container using 12px padding, 6px border-radius, and 1px border.
- **Success:** Background `#EAF3EE`, Border `#CFE5DA`, Text `#34745A`.
- **Warning:** Background `#F7F0E3`, Border `#EBD8B7`, Text `#8A6426`.
- **Error:** Background `#FBEBEB`, Border `#F4C7C7`, Text `#A44848`.
- **Info:** Background `#EAF1F8`, Border `#D3E1F1`, Text `#365F8D`.

### Select Dropdown & Pagination
- **Select Dropdown:** Native appearance reset, paired with a custom chevron positioned at `inline-end: 12px`. Options panel uses Layer 2 elevation.
- **Pagination:** Compact control displaying record intervals ("1-25 of 1,420") in `body-sm` (`#687572`) flanked by previous/next icon buttons with 1px border `#E4E9E7`. In RTL, forward navigation chevrons point to the left.
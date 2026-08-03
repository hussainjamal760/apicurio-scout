---
name: Monolithic Engineering
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#383939'
  surface-container-lowest: '#0d0e0f'
  surface-container-low: '#1b1c1c'
  surface-container: '#1f2020'
  surface-container-high: '#292a2a'
  surface-container-highest: '#343535'
  on-surface: '#e3e2e2'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e3e2e2'
  inverse-on-surface: '#303031'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#4a4949'
  on-secondary-container: '#bab8b7'
  tertiary: '#ffffff'
  on-tertiary: '#2f3131'
  tertiary-container: '#e2e2e2'
  on-tertiary-container: '#636565'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#121414'
  on-background: '#e3e2e2'
  surface-variant: '#343535'
typography:
  display:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-margin: 24px
  gutter: 16px
  component-padding-xs: 4px 8px
  component-padding-sm: 8px 12px
  component-padding-md: 12px 16px
---

## Brand & Style

This design system is built on the principles of **Modern Brutalism** tailored specifically for high-density engineering environments. The aesthetic prioritizes utility, structural integrity, and raw information over decorative elements. It draws inspiration from command-line interfaces and high-performance developer tools, utilizing a "what you see is what you get" philosophy where the hierarchy is defined by hard borders and structural alignment rather than shadows or depth.

The target audience consists of open-source maintainers and senior engineers who value efficiency, speed, and visual clarity. The emotional response is one of serious authority, focus, and technical precision.

## Colors

The palette is strictly monochrome to minimize cognitive load, with colors reserved exclusively for functional status indications.

- **Canvas:** Pure Black (#000000) is the base for the entire application, providing maximum contrast for code and data.
- **Surfaces:** Dark Charcoal (#121212) is used for secondary containers, sidebars, and nested components to create subtle structural differentiation.
- **Borders:** A consistent Hard Border (#333333) replaces shadows for element separation.
- **Typography:** White (#FFFFFF) for primary actions and headlines; Muted Gray (#888888) for secondary metadata and disabled states.
- **Semantic Accents:** Red, Yellow, and Green are used sparingly for system health, pull request status, and merge conflicts.

## Typography

This design system utilizes a dual-font strategy. **Inter** provides high legibility for UI labels, navigation, and structural messaging. **JetBrains Mono** is utilized for all technical data, contribution metrics, hash IDs, and code-centric content to emphasize the engineering nature of the tool.

- **Headlines:** Use Inter with tight letter spacing for a compact, authoritative look.
- **Data/Labels:** Use JetBrains Mono for consistency in character width, aiding in the scanning of lists and logs.
- **Mobile Scale:** For screens smaller than 768px, `display` typography should scale down to 24px and `headline-lg` to 20px.

## Layout & Spacing

The layout follows a **Strict Grid** model based on a 4px baseline. Components are packed densely to maximize information density, reflecting a "pro-tool" philosophy where utility outweighs whitespace.

- **Desktop Layout:** 12-column fluid grid with 16px gutters.
- **Sidebar:** Fixed at 240px for navigation and secondary filters.
- **Information Density:** Vertical spacing between list items is kept minimal (8px) to allow more data visibility above the fold.
- **Breakpoints:**
  - Mobile: < 640px (1-column, horizontal margins 16px)
  - Tablet: 640px - 1024px (adaptive sidebar, 24px margins)
  - Desktop: > 1024px (fixed sidebar, max-width 1440px or fluid)

## Elevation & Depth

This design system avoids traditional shadows. Depth is communicated through **Tonal Layering** and **Hard Outlines**.

1. **Level 0 (Background):** #000000. Use for the main application canvas.
2. **Level 1 (Surface):** #121212. Use for cards, sidebars, and headers.
3. **Level 2 (Active/Hover):** #1A1A1A. Use for hover states on list items or buttons.

**Borders:** Every interactive element or container must have a 1px solid border (#333333). When an element is focused or active, the border color may transition to #FFFFFF.

## Shapes

The shape language is industrial and precise. 
- **Small Elements:** Buttons, inputs, and tags use a minimal 2px radius (Soft) to prevent a "hostile" feel while maintaining a brutalist aesthetic.
- **Large Elements:** Main layout containers and large cards should maintain sharp 2px corners.
- **Checkboxes:** Must be perfectly square (0px radius) to differentiate them clearly from buttons.

## Components

### Buttons
- **Primary:** White background, Black text. Hard 1px border.
- **Secondary:** Transparent background, White text, 1px #333333 border.
- **State Change:** On hover, primary buttons invert; secondary buttons change border to #FFFFFF.

### Input Fields
- Background: #000000.
- Border: 1px #333333.
- Focus: 1px #FFFFFF border. No "glow" or outer shadow.
- Font: JetBrains Mono for all input text.

### Cards & Lists
- Surface: #121212.
- Border: 1px #333333.
- List items should have a 1px bottom border to separate entries, avoiding outer margins between items for a "monolithic" look.

### Chips/Tags
- Small, uppercase JetBrains Mono labels.
- Background: #1A1A1A.
- Border: 1px #333333.
- Status tags (e.g., "Duplicate") use status colors but only for the text or a small 4px dot, keeping the background neutral.

### Technical Components
- **Code Snippet:** Use a #080808 background with JetBrains Mono font and 1px #333333 border.
- **Diff View:** Use pure status colors for background tints (10% opacity) with 100% opacity status colors for side-markers.
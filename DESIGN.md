---
name: Professional Workwear System
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#974900'
  on-secondary: '#ffffff'
  secondary-container: '#fd974e'
  on-secondary-container: '#6e3300'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#ffdbc7'
  secondary-fixed-dim: '#ffb687'
  on-secondary-fixed: '#311300'
  on-secondary-fixed-variant: '#733600'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  h1:
    fontFamily: Archivo Narrow
    fontSize: 80px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: -0.04em
  h2:
    fontFamily: Archivo Narrow
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h3:
    fontFamily: Archivo Narrow
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  technical-label:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.08em
  button-text:
    fontFamily: Archivo Narrow
    fontSize: 16px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.04em
spacing:
  base: 8px
  container-max: 1440px
  gutter: 24px
  margin: 48px
  section-gap: 120px
---

## Brand & Style

The design system is engineered for the modern professional, bridging the gap between industrial utility and high-end technical apparel. It evokes a sense of "Tool-Grade Excellence"—where every UI element feels as intentional and durable as the workwear it showcases.

The visual style is a fusion of **Minimalism** and **High-Contrast Boldness**. It prioritizes clarity and efficiency, using aggressive typography and a utilitarian layout to command attention. The aesthetic is unapologetically technical, favoring structural integrity and generous whitespace over decorative flourishes. High-quality editorial photography serves as the emotional anchor, grounding the digital experience in the grit and reality of physical labor.

## Colors

The palette is rooted in industrial safety and architectural materials. **Charcoal Gray (#1A1A1A)** and **Deep Black (#000000)** provide a heavy, grounded foundation, reflecting the durability of the products. 

**Technical Orange (#ff9950)** is used exclusively as a high-visibility accent. While derived from safety wear, this specific shade provides a more refined, technical warmth than standard utility orange. It is reserved for primary actions, critical technical callouts, and performance indicators to ensure they pierce through the neutral backdrop. **White (#FFFFFF)** is used expansively to ensure the photography "breathes" and to maintain a premium, editorial feel that distinguishes the brand from discount retailers.

## Typography

Typography in this design system is treated as a functional component. **Archivo Narrow** is used for headlines to deliver a condensed, high-impact industrial look that maximizes space efficiency. Large-scale headlines should utilize tight tracking and leading to create a "wall of text" effect that feels heavy and robust.

**Inter** provides a clean, neutral balance for body copy, ensuring maximum readability for technical specifications. **Geist** is introduced for small technical labels and data points, utilizing its monospaced-leaning proportions to evoke a "spec-sheet" or blueprint aesthetic.

## Layout & Spacing

The system employs a rigid **12-column fixed grid** with a generous 48px outer margin to frame the content. The layout philosophy is built on "Industrial Rhythm"—using consistent 8px increments to define hierarchy.

Spacing is used aggressively to separate product categories and editorial narratives. While product grids are tight and efficient, lifestyle sections utilize massive vertical gaps (up to 120px) to elevate the brand perception. Content should be aligned to a strict baseline grid to maintain the technical, engineered feel of the interface.

## Elevation & Depth

This design system rejects soft, organic shadows in favor of **Structural Layering** and **Bold Borders**. 

1.  **Flat Surfaces:** Elements exist on clearly defined planes. Depth is communicated via color blocks (e.g., a Black section intersecting a White section) rather than shadows.
2.  **Ghost Outlines:** Use 1px or 2px solid borders in Charcoal (#1A1A1A) for secondary cards and inputs.
3.  **Hard Shadows:** If elevation is required for interactivity (e.g., a button press), use a "Hard Shadow"—a solid offset fill with 100% opacity, creating a 3D architectural extrusion effect.
4.  **Backdrop Masks:** On-image text utilizes high-contrast solid blocks of color rather than blurs to maintain the "Robust" design narrative.

## Shapes

The shape language is strictly **Sharp (0px)**. Roundness is perceived as "soft" or "consumer-grade"; sharp corners communicate precision, resilience, and industrial strength. 

All buttons, cards, input fields, and badges must utilize 90-degree angles. Any deviation (such as the use of circles for icons or avatars) should be framed within a square container to maintain the overall structural integrity of the layout.

## Components

### Buttons
Primary buttons are oversized with high-contrast fills (Black background with White text or Technical Orange background with Black text). They utilize a "hover-shift" interaction where the background and foreground colors invert instantly without transition, mimicking a mechanical switch.

### Technical Badges
Badges (New, Best Seller, -X%) are rendered as solid rectangles with the `technical-label` typography. For high-impact technical features (e.g., "Waterproof"), badges may include a subtle "screwed-in" visual detail or a monospaced ID number.

### Verified Reviews
Review indicators avoid traditional "soft" stars. Instead, use solid bars or a numerical "Score: X/5" format in monospaced type, accompanied by a "Verified Professional" badge that includes the worker's trade (e.g., *Verified: Carpenter*).

### Cards & Structures
Product cards are minimal, using the border-only approach. Information hierarchy is strictly controlled: Large price, bold title, and small-caps technical category.

### Inputs
Text fields are defined by heavy 2px bottom borders or full 1px outlines. Labels remain visible at all times in `technical-label` style above the input area.
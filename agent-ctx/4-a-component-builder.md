# Task 4-a: Favicon + Hero Section Rewrite

**Agent:** Component Builder  
**Task ID:** 4-a

## Summary

Dramatically improved the OPTIC OHM hero section and created a professional SVG favicon.

## Files Created/Modified

### 1. `/public/favicon.svg` — Professional SVG Favicon
- 32×32 viewBox with dark (#0a0a1a) rounded-corner background
- Hexagonal border in emerald with 25% opacity
- Three interconnected nodes forming a triangle (representing Three Zeros)
- Center radial glow in emerald
- Letter "O" rendered as a concentric ring (outer ring + inner cutout) with subtle emerald highlight
- Clean, minimalist, recognizable at 16px sizes

### 2. `/src/components/optic-ohm/hero-section.tsx` — Complete Rewrite
Completely replaced the previous hero section with a premium, Apple/Vercel/Linear-level design:

**Visual Design:**
- Dark background (#050510), full viewport height
- 3 large blurred gradient orbs (emerald, purple, cyan) replacing the 4 smaller ones
- Canvas-based particle constellation field (70 particles, 120px connection distance)
- Removed hex grid pattern, orbital rings, and CSS-based particles

**Layout (top to bottom):**
1. Nobel Laureate badge — subtle pill with border, tiny uppercase text
2. "OPTIC OHM" title — text-6xl to text-9xl, emerald→cyan→purple animated gradient, letter-by-letter stagger reveal with rotateX animation
3. "THE THREE ZERO ECOSYSTEM" tagline — uppercase, letter-spacing-[0.3em], with animated horizontal gradient line expanding from center
4. Description — "Zero Poverty · Zero Unemployment · Zero Net Carbon Emissions" in white/40
5. Three stat boxes — monospace numbers with animated counters (easeOutExpo), colored top borders (emerald/cyan/amber), glass-morphism cards
6. CTA button — "Enter the Ecosystem" with ArrowRight icon, emerald border, hover glow, pulse ring

**Animations:**
- Canvas particle network: 70 particles floating slowly, lines between particles within 120px, emerald/cyan low opacity
- Letter-by-letter title reveal using framer-motion with rotateX + translateY
- Gradient text animation using CSS `gradient-shift` keyframe (6s infinite)
- Animated stat counters (start at mount after 1.2s delay, easeOutExpo easing)
- Horizontal line expanding from center (scaleX: 0 → 1)
- Pulse ring on CTA button using `breathe` keyframe

**Key Technical Details:**
- `useCounter` custom hook with easeOutExpo easing and configurable decimals/suffix
- High-DPI canvas rendering with `devicePixelRatio` support
- Proper cleanup on unmount for canvas animation loop
- Window resize handler for responsive canvas
- All framer-motion variants use professional cubic-bezier easing `[0.22, 1, 0.36, 1]`

### 3. `/src/app/layout.tsx` — Updated Favicon Reference
- Changed icon path from CDN URL to local `/favicon.svg`

## Quality Checks
- ESLint: Clean (zero errors)
- Dev server: Compiles successfully, 200 OK
- All animations and features functional

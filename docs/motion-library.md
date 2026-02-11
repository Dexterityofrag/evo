# Evo Motion Library

> Premium micro-animation system for B2B AI Dashboard  
> **Philosophy**: Subtle, purposeful, minimal—motion that enhances, never distracts.

---

## 10 Premium Micro Animation Patterns

These patterns define our animation vocabulary, inspired by industry-leading SaaS products (Linear, Vercel, Stripe, Notion):

### 1. **Fade-Up Enter** (Stagger Reveal)
Elements fade in while translating upward (12px). Perfect for content mounting.  
**Use**: Cards, list items, page content on load.

### 2. **Scale-Fade** (Gentle Pop)
Subtle scale (0.96 → 1.0) combined with opacity. Never exceeds 1.02 scale.  
**Use**: Modals, tooltips, dropdown menus.

### 3. **Magnetic Lift** (Card Hover)
Upward translation (-2px to -4px) + enhanced shadow on hover.  
**Use**: Interactive cards, product tiles.

### 4. **Press Feedback** (Button Active)
Scale to 0.98 on press. Instant tactile response.  
**Use**: All buttons, chips, toggle switches.

### 5. **Shimmer Pulse** (Loading State)
Gradient sweep animation with reduced opacity. Subtle and non-distracting.  
**Use**: Loading skeletons, processing states.

### 6. **Soft Slide** (Drawer/Modal Entry)
Directional slide (right→left for drawers, bottom→up for modals) with fade.  
**Use**: Navigation drawers, modal dialogs, bottom sheets.

### 7. **Morphing Pill** (Tab Indicator)
Shared layout animation (`layoutId`) with spring physics for active state.  
**Use**: Tab bars, segmented controls, sidebar navigation active state.

### 8. **Elastic Badge** (Notification Appear)
Spring-based scale entrance (0.8 → 1.0) with slight overshoot.  
**Use**: Badge counters, toast notifications.

### 9. **Breathing Glow** (Focus State)
Pulsing glow/ring on focused inputs using box-shadow animation.  
**Use**: Input focus, active search bars.

### 10. **Instant Opacity** (Micro Feedback)
No easing, just immediate state change for hover brightness/opacity shifts.  
**Use**: Icon hover states, subtle text highlights.

---

## Motion Principles

1. **Purposeful Motion**: Every animation serves a clear UX purpose (feedback, hierarchy, attention).
2. **Micro, Not Macro**: Durations under 400ms. No elaborate choreography.
3. **Respect Accessibility**: Honor `prefers-reduced-motion` with instant state changes.
4. **Consistent Physics**: Same easing curves across similar interactions.
5. **Theme Awareness**: Glow intensities adapt to light vs dark mode.
6. **Performance First**: Use GPU-accelerated properties (`transform`, `opacity`). Avoid animating `width`, `height`, `top`, `left`.

---

## Motion Token System

### Duration Tokens

| Token Name | Value | Usage |
|------------|-------|-------|
| `duration.instant` | `0ms` | Reduced motion fallback |
| `duration.fast` | `120ms` | Icon hovers, micro feedback |
| `duration.base` | `200ms` | Standard interactions (button press, card hover) |
| `duration.moderate` | `300ms` | Complex transitions (modals, drawers) |
| `duration.slow` | `400ms` | Page-level animations, stagger parents |

### Easing Tokens

| Token Name | Cubic Bezier | Character | Usage |
|------------|--------------|-----------|-------|
| `ease.standard` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Premium, balanced | Default for all UI transitions |
| `ease.accelerate` | `cubic-bezier(0.4, 0.0, 1, 1)` | Fast exit | Element leaving the screen |
| `ease.decelerate` | `cubic-bezier(0.0, 0.0, 0.2, 1)` | Smooth entry | Element entering the screen |
| `ease.spring` | `{ type: "spring", stiffness: 350, damping: 30 }` | Elastic, playful | Tab indicators, morphing pills |
| `ease.sharp` | `cubic-bezier(0.4, 0.0, 0.6, 1)` | Snappy | Button presses, toggles |

### Distance Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `distance.xs` | `2px` | Subtle lift (icon hover) |
| `distance.sm` | `4px` | Card hover lift |
| `distance.md` | `12px` | Fade-up translation |
| `distance.lg` | `24px` | Drawer/modal slide distance |

### Scale Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `scale.down.subtle` | `0.98` | Button press |
| `scale.down.moderate` | `0.96` | Modal entry start |
| `scale.up.badge` | `1.08` | Badge pop (max overshoot) |

### Glow & Blur Tokens

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `glow.focus` | `0 0 0 3px rgba(0, 183, 199, 0.15)` | `0 0 0 3px rgba(0, 183, 199, 0.25)` | Input focus ring |
| `glow.hover.subtle` | `0 0 12px rgba(0, 183, 199, 0.08)` | `0 0 16px rgba(0, 183, 199, 0.12)` | Icon/button hover glow |
| `blur.glass` | `12px` | `16px` | Glassmorphism backdrop filter |

---

## Component Animation Specifications

### Sidebar (Desktop + Mobile)

**Behavior**: Active state uses shared layout animation (`layoutId`).

| Interaction | Animation |
|-------------|-----------|
| Icon hover | Instant background fade (0ms), color shift to `--outer-text` |
| Active state | Morphing pill background with spring physics |
| Icon press | Scale 0.98, duration: `base` |

**Implementation**:
```tsx
<motion.div layoutId="sidebar-active" transition={transitions.spring} />
```

---

### Header Actions

**Search Bar**:
| Interaction | Animation |
|-------------|-----------|
| Focus | Breathing glow (pulsing ring), duration: `moderate` |
| Typing | None (instant) |

**Icon Buttons**:
| Interaction | Animation |
|-------------|-----------|
| Hover | Opacity 0.7 → 1.0, instant |
| Press | Scale 0.98, duration: `fast` |

**Theme Toggle**:
| Interaction | Animation |
|-------------|-----------|
| Click | Icon swap with fade (200ms cross-fade) |

---

### Cards (Hero, Product, Chart)

| Interaction | Animation |
|-------------|-----------|
| Mount (initial) | Fade-up from 12px, staggered by 50ms |
| Hover | Magnetic lift (-4px) + enhanced shadow, duration: `base` |
| Press | Scale 0.98, duration: `fast` |
| Exit | Fade-out + scale to 0.96, duration: `base` |

**Shadow Transition**:
```css
box-shadow: var(--shadow-card);
transition: box-shadow 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
```

---

### Buttons (Primary, Secondary, Tertiary)

| Interaction | Animation |
|-------------|-----------|
| Hover | Brightness filter 110%, instant |
| Press | Scale 0.98, duration: `fast` |
| Loading | Shimmer pulse on background |

**Variants**:
- **Primary**: Already has glow, increase glow on hover.
- **Secondary/Tertiary**: Subtle background fade on hover.

---

### Chips & Badges

| Interaction | Animation |
|-------------|-----------|
| Mount | Elastic badge (spring scale 0.8 → 1.0) |
| Hover | Scale 1.02, duration: `fast` |
| Remove | Scale 0.9 + fade-out, duration: `base` |

---

### Charts (Recharts Integration)

| Interaction | Animation |
|-------------|-----------|
| Initial render | Staggered bar/line reveal (use Recharts `animationDuration: 400`) |
| Data update | Smooth interpolation (Recharts default) |
| Tooltip appear | Scale-fade from 0.96, duration: `fast` |

---

### Modals & Drawers

**Modal (Center)**:
| Phase | Animation |
|-------|-----------|
| Backdrop | Fade-in from 0 → 0.4 opacity, duration: `moderate` |
| Modal enter | Scale-fade (0.96 → 1.0) + slide up 12px, duration: `moderate` |
| Modal exit | Reverse (scale 1.0 → 0.96), duration: `base` |

**Drawer (Side)**:
| Phase | Animation |
|-------|-----------|
| Enter | Slide from right (24px) + fade, duration: `moderate` |
| Exit | Slide to right + fade, duration: `base` |

---

### Tooltips

| Interaction | Animation |
|-------------|-----------|
| Show | Scale-fade (0.96 → 1.0), duration: `fast` |
| Hide | Instant fade-out (100ms) |

**Positioning**: Use Framer Motion's `initial` direction based on tooltip placement.

---

### Tabs & Segmented Controls

| Interaction | Animation |
|-------------|-----------|
| Active indicator | Morphing pill with spring physics (`layoutId`) |
| Tab switch | Content cross-fade, duration: `base` |

---

### Toggles & Switches

| Interaction | Animation |
|-------------|-----------|
| Toggle | Knob slides with sharp easing, duration: `fast` |
| Background | Color transition, duration: `base` |

---

### Loading States

**Shimmer**:
```css
background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
animation: shimmer 1.5s infinite;
```

**Spinner** (lucide-react `Loader2`):
```tsx
<motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
  <Loader2 />
</motion.div>
```

---

## Implementation Notes for Next.js + Framer Motion

### Prefers-Reduced-Motion

Automatically disable animations for users with motion sensitivity:

```tsx
import { useReducedMotion } from 'framer-motion';

const shouldReduceMotion = useReducedMotion();

const variants = shouldReduceMotion 
  ? { /* instant variants */ }
  : { /* animated variants */ };
```

Alternative: Use CSS `@media (prefers-reduced-motion: reduce)` for global overrides.

---

### Framer Motion Best Practices

1. **Shared Layout Animations**: Use `layoutId` for morphing elements (tabs, sidebar active state).
2. **Exit Animations**: Wrap with `<AnimatePresence>` to allow exit animations.
3. **Stagger Children**: Use `staggerChildren` in parent variants for cascading effects.
4. **GPU Acceleration**: Always animate `transform` and `opacity`, never `height` or `width`.

---

### Performance Optimization

- **Lazy Animation**: Don't animate offscreen elements. Use `whileInView` for scroll-triggered animations.
- **Will-Change**: Add `will-change: transform` to frequently animated elements (cards, buttons).
- **Avoid Layout Thrashing**: Batch DOM reads/writes. Use `transform` instead of `top`/`left`.

---

### Integration with Tailwind v4

Since Evo uses Tailwind v4 with CSS variables, motion tokens are exported as both:
1. **JavaScript constants** (`/lib/motion/tokens.ts`) for Framer Motion.
2. **CSS custom properties** (optional, can add to `globals.css`) for transition overrides.

Example:
```css
/* In globals.css */
:root {
  --motion-duration-base: 200ms;
  --motion-ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

---

## Usage Examples

### Fade-Up Card Grid
```tsx
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.2, 0.8, 0.2, 1] } }
};

<motion.div variants={container} initial="hidden" animate="show">
  {cards.map(card => (
    <motion.div key={card.id} variants={item}>
      {/* card content */}
    </motion.div>
  ))}
</motion.div>
```

### Button with Press Feedback
```tsx
<motion.button whileTap={{ scale: 0.98 }} transition={{ duration: 0.12 }}>
  Click me
</motion.button>
```

### Modal with Backdrop
```tsx
<AnimatePresence>
  {isOpen && (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {/* modal content */}
      </motion.div>
    </>
  )}
</AnimatePresence>
```

---

## Verification Checklist

Before shipping animations, verify:

- [ ] All animations respect `prefers-reduced-motion`.
- [ ] Durations are under 400ms (no slow, distracting animations).
- [ ] Glow intensities adapt correctly in light vs dark mode.
- [ ] No layout shifts during animation (use `transform`, not `margin`/`padding`).
- [ ] Button press feedback is instant and tactile.
- [ ] Card hovers feel magnetic and effortless.
- [ ] Modal/drawer animations feel smooth, not jarring.

---

**End of Motion Library**  
_For implementation details, see `/lib/motion/tokens.ts` and `/lib/motion/variants.ts`._

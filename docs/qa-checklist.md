# QA Test Checklist - Evo Dashboard

## 🎯 Critical System Constraints

### Inverted Background Mapping
- **Dark view:** Outer bg `#F0F5F6` (light), Inner container `#0D1325` (dark)
- **Light view:** Outer bg `#0D1325` (dark), Inner container `#F0F5F6` (light)
- **Sidebar placement:** Always on outer bg, NEVER inside inner container
- **Insets:** Left `66px`, Top/Right/Bottom `20px` (desktop only)

---

## 🔥 Highest Risk Areas

### 🚨 Critical (Test First)
1. **Theme Toggle System** - `components/theme-provider.tsx`, `app/globals.css`
   - Risk: Inverted background mapping breaks easily
   - Test: Both light/dark modes render correct outer/inner bg colors
   
2. **App Shell Layout** - `components/app-shell.tsx`
   - Risk: InnerContentFrame positioning violates inset constraints
   - Test: Desktop insets (66px left, 20px other sides), mobile full viewport

3. **Sidebar Positioning** - `components/app-sidebar.tsx`
   - Risk: Sidebar renders inside inner container instead of outer bg
   - Test: Sidebar text uses `--outer-text` variables, positioned absolutely on outer bg

4. **Responsive Breakpoints** - All components
   - Risk: Mobile bottom nav conflicts with inner container padding
   - Test: Mobile layout at 320px, 375px, 768px, 1024px, 1440px

### ⚠️ High Risk
5. **CSS Custom Properties** - `app/globals.css` lines 11-58
   - Risk: Theme-specific variables not scoped correctly to `:root` vs `.dark`
   - Test: Verify `--outer-bg`, `--bg`, `--outer-text`, `--text` swap correctly

6. **Header Sticky Positioning** - `components/app-header.tsx`
   - Risk: Header bg uses wrong variable causing transparency issues
   - Test: Header should use `--bg` (inner container color), stays fixed on scroll

---

## ✅ Smoke Tests

### Application Launch
- [ ] App loads without console errors at `http://localhost:3000`
- [ ] No TypeScript build errors in terminal
- [ ] No hydration warnings in browser console
- [ ] Fonts load correctly (Poppins weights: 300, 400, 500, 600, 700)
- [ ] Initial theme (light) renders correctly on first visit

### Core Navigation
- [ ] Desktop sidebar icons clickable and display tooltips
- [ ] Mobile bottom nav appears only on screens < 768px
- [ ] Page transitions work for all nav items ("/", "/coach", "/chat", etc.)
- [ ] Active route highlights correctly in both desktop sidebar and mobile nav
- [ ] Framer Motion `layoutId` transitions work smoothly on desktop sidebar

### Data Rendering
- [ ] Hero card displays with "Today's Focus" content
- [ ] Stat cards show "12 days" streak and "5 sessions"
- [ ] Product cards grid renders 3 cards on desktop
- [ ] Charts render without errors (Recharts components)
- [ ] Search input in header is functional

---

## 📐 Layout Tests

### Desktop (≥ 1024px)

#### Outer Frame
- [ ] Body bg color is `var(--outer-bg)` (light: `#0D1325`, dark: `#F0F5F6`)
- [ ] Outer frame fills entire viewport (no scroll on outer level)
- [ ] Sidebar positioned absolutely `left-0 top-0 bottom-0 w-[66px]`

#### Inner Container
- [ ] InnerContentFrame has correct insets:
  - `top: 20px`
  - `right: 20px`
  - `bottom: 20px`
  - `left: 66px`
- [ ] Border radius is `32px` on all corners
- [ ] Border color is `var(--border)` with cyan tint
- [ ] Background color is `var(--bg)` (light: `#F0F5F6`, dark: `#0D1325`)
- [ ] No horizontal scroll inside inner container
- [ ] Vertical overflow scrolls smoothly with custom scrollbar

#### Content Spacing
- [ ] Header height is exactly `72px`
- [ ] Main content has padding: `p-4 md:p-6 lg:p-8`
- [ ] Max width constraint: `max-w-[1280px]` centers content
- [ ] Bottom padding accounts for mobile nav: `pb-20 md:pb-8`

### Tablet (768px - 1023px)
- [ ] Inner container maintains 66px left inset
- [ ] Cards reflow to 2-column or 1-column grid responsively
- [ ] Search bar hides in header (< 768px)
- [ ] Header user details hides on small screens
- [ ] Touch targets are minimum 44x44px

### Mobile (< 768px)

#### Layout Changes
- [ ] Inner container becomes full viewport (no rounded corners)
- [ ] Sidebar disappears completely
- [ ] Mobile bottom nav appears with 5 items
- [ ] Bottom nav height is `64px` (h-16)
- [ ] Bottom nav uses `safe-bottom` class for notch padding

#### Mobile Bottom Nav
- [ ] Positioned `fixed bottom-0 left-0 right-0 z-50`
- [ ] Background is `var(--outer-bg)` (matches inverted system)
- [ ] Top border with `var(--border)` color
- [ ] Active state highlights with `var(--accent)` color
- [ ] Icons are `h-5 w-5` (20x20px)

### Edge Cases
- [ ] Test at exactly 768px breakpoint
- [ ] Test at exactly 1024px breakpoint
- [ ] Test landscape orientation on mobile (e.g., iPhone 14 Pro landscape)
- [ ] Test iPad Pro 12.9" (1024px width)
- [ ] Test ultra-wide monitors (> 1920px width)

---

## 🌓 Theme Toggle Tests

### Initial Load
- [ ] Default theme is "light" (set in `layout.tsx` line 30)
- [ ] Theme persists in localStorage as `evo-theme`
- [ ] System theme preference respected when `enableSystem` is true
- [ ] No flash of unstyled content (FOUC)

### Theme Switch Mechanics
- [ ] Clicking theme button toggles between "light" and "dark"
- [ ] Icon changes from Sun to Moon correctly
- [ ] Button text updates to "Light" or "Dark"
- [ ] `ThemeProvider` mounted check prevents hydration errors

### Color Mapping Verification

#### Light Mode (Inner Light, Outer Dark)
- [ ] **Outer BG:** `#0D1325` (dark blue - body background)
- [ ] **Inner BG:** `#F0F5F6` (light grayish - InnerContentFrame)
- [ ] **Outer Text:** `#FFFFFF` (white - sidebar icons)
- [ ] **Outer Text Muted:** `#99A1AF` (gray - inactive sidebar icons)
- [ ] **Inner Text:** `#0B1220` (dark - content text)
- [ ] **Inner Text Muted:** `#5B6475` (gray - content muted text)
- [ ] **Card BG:** `#F6F9FC` (slightly lighter than inner bg)

#### Dark Mode (Inner Dark, Outer Light)
- [ ] **Outer BG:** `#F0F5F6` (light grayish - body background)
- [ ] **Inner BG:** `#0D1325` (dark blue - InnerContentFrame)
- [ ] **Outer Text:** `#0B1220` (dark - sidebar icons)
- [ ] **Outer Text Muted:** `#5B6475` (gray - inactive sidebar icons)
- [ ] **Inner Text:** `#FFFFFF` (white - content text)
- [ ] **Inner Text Muted:** `#99A1AF` (gray - content muted text)
- [ ] **Card BG:** `#121F33` (slightly lighter than inner bg)

### Transition Quality
- [ ] All theme transitions take 200ms (see `globals.css` lines 73-75)
- [ ] Transitions apply to: `background-color, border-color, box-shadow, color`
- [ ] No jarring flashes during transition
- [ ] Sidebar icons transition smoothly (120ms)
- [ ] Cards maintain hover states during theme change

### Component-Specific Theme Tests
- [ ] **Sidebar:** Icons legible in both themes against inverted outer bg
- [ ] **Header:** Background matches inner container, no transparency issues
- [ ] **Cards:** Shadows update correctly (`--shadow-card` variable)
- [ ] **Borders:** Cyan accent border visible in both themes
- [ ] **Search Input:** Focus ring visible with `var(--accent)/30` opacity

---

## ♿ Accessibility Tests

### Keyboard Navigation
- [ ] Tab order is logical: header → sidebar → content → mobile nav
- [ ] Sidebar links focusable via keyboard
- [ ] Mobile nav links focusable via keyboard
- [ ] Search input focusable with visible focus ring
- [ ] Theme toggle button keyboard activatable (Space/Enter)
- [ ] Buttons have focus-visible states
- [ ] No keyboard traps

### Focus Management
- [ ] Focus rings use `var(--accent)` color with 30% opacity
- [ ] Focus rings have minimum 2px thickness
- [ ] Focus visible on all interactive elements
- [ ] Focus order doesn't jump unexpectedly
- [ ] Active route in sidebar shows both color AND motion indicator

### Screen Reader Support
- [ ] Sidebar icons have `title` attributes (e.g., "Dashboard")
- [ ] Images have alt text (if any)
- [ ] ARIA labels on icon-only buttons
- [ ] Landmark regions defined (`<header>`, `<main>`, `<nav>`, `<aside>`)
- [ ] Theme toggle announces state change

### Color Contrast (Quick Checks)
- [ ] **Light mode:** Dark text `#0B1220` on light bg `#F0F5F6` - should meet WCAG AA
- [ ] **Dark mode:** White text `#FFFFFF` on dark bg `#0D1325` - should meet WCAG AA
- [ ] **Accent color:** `#00B7C7` on both backgrounds - verify minimum 4.5:1
- [ ] **Muted text:** Check ratios for `--text-muted` on card backgrounds
- [ ] **Sidebar icons:** Check `--outer-text-muted` on `--outer-bg`

### Motion & Animation
- [ ] Respect `prefers-reduced-motion` (not currently implemented - potential bug!)
- [ ] Framer Motion animations don't cause motion sickness
- [ ] Transitions can be disabled without breaking functionality

---

## ⚡ Performance Quick Checks

### Scroll Performance
- [ ] No jank when scrolling main content area
- [ ] Sticky header performs smoothly (no repaints)
- [ ] Custom scrollbar renders without layout shifts
- [ ] Large card grids scroll at 60fps
- [ ] Charts don't block scrolling

### Shadow Performance
- [ ] **Card shadows:** Check `--shadow-card` doesn't cause reflow
  - Light: `0 10px 28px rgba(0, 183, 199, 0.12), 0 2px 8px rgba(0, 183, 199, 0.08)`
  - Dark: `0 14px 34px rgba(0, 183, 199, 0.10), 0 2px 10px rgba(0, 0, 0, 0.35)`
- [ ] Hover shadow `--shadow-card-hover` animates smoothly (150ms)
- [ ] No excessive box-shadow blur causing GPU strain
- [ ] Multiple overlapping shadows don't compound lag

### Animation Performance
- [ ] Framer Motion entrance animations don't delay interactivity
- [ ] `layoutId` transitions use GPU acceleration (transform/opacity)
- [ ] Card hover transforms use `translateY(-2px)` - check for jank
- [ ] Theme transitions don't block UI (200ms should feel instant)

### Image & Font Loading
- [ ] Poppins font loads from Google Fonts efficiently
- [ ] `font-display: swap` implicit behavior (Next.js default)
- [ ] No layout shift from font loading (CLS score)
- [ ] SVG icons render instantly (inline, no network request)

### JavaScript Bundle
- [ ] Check bundle size in dev console (Network tab)
- [ ] Recharts library doesn't over-inflate bundle
- [ ] Framer Motion tree-shaking works (only imported components)
- [ ] next-themes loads without blocking initial paint

---

## 🐛 Bug Reproduction Template

Use this template when filing bugs (copy to `/docs/bug-template.md`):

```markdown
## Bug Title
[Clear, concise title describing the issue]

### Environment
- **Browser:** [Chrome 120, Safari 17, Firefox 119, etc.]
- **OS:** [macOS 14, Windows 11, iOS 17, etc.]
- **Screen Size:** [1920x1080, iPhone 14 Pro, etc.]
- **Theme:** [Light / Dark]
- **URL:** [e.g., http://localhost:3000/]

### Steps to Reproduce
1. [First action]
2. [Second action]
3. [Observed issue]

### Expected Behavior
[What should happen]

### Actual Behavior
[What actually happens]

### Screenshots
[Attach screenshots or screen recordings]

### Suspected File(s)
[e.g., components/app-shell.tsx, app/globals.css]

### Proposed Fix
[Optional: Your suggested solution]

### Severity
- [ ] **Critical:** Blocks core functionality, app unusable
- [ ] **High:** Major feature broken, workaround exists
- [ ] **Medium:** Minor feature broken, low user impact
- [ ] **Low:** Cosmetic issue, no functional impact
```

---

## 📋 Pre-Launch Checklist

### Before Handing Off to Stakeholders
- [ ] All smoke tests pass
- [ ] Theme toggle verified in both directions
- [ ] Responsive layout tested on 3+ devices
- [ ] Keyboard navigation tested end-to-end
- [ ] No console errors or warnings
- [ ] Performance profiled (Lighthouse score > 90)
- [ ] All critical bugs filed with reproduction steps

### Known Limitations
- [ ] **Missing:** `prefers-reduced-motion` support
- [ ] **Missing:** Error boundaries for component failures
- [ ] **Missing:** Loading states for async data
- [ ] **Missing:** Playwright e2e tests (create separately)

---

## 🧪 Test Execution Log

| Test Date | Tester | Browser | Pass/Fail | Notes |
|-----------|--------|---------|-----------|-------|
|           |        |         |           |       |

**Legend:**
- ✅ Pass
- ❌ Fail
- ⚠️ Partial (with notes)
- ⏭️ Skipped

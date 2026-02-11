# Bug Report - [Title]

## 📋 Issue Summary
[One-line description of the bug]

---

## 🌍 Environment

| Field | Value |
|-------|-------|
| **Browser** | [Chrome 120.0.6099 / Safari 17.2 / Firefox 119 / Edge 120] |
| **OS** | [macOS 14.2 / Windows 11 / iOS 17.2 / Android 14] |
| **Screen Size** | [1920x1080 / iPhone 14 Pro (393x852) / iPad Pro 12.9"] |
| **Theme** | [Light / Dark] |
| **Build** | [Local dev / Production / Commit hash] |
| **URL** | [e.g., http://localhost:3000/ or specific route] |

---

## 🔄 Steps to Reproduce

1. [First action - be specific with element names/locations]
2. [Second action - include what you clicked/typed]
3. [Continue until bug manifests]
4. [Final step where bug is visible]

**Example:**
1. Navigate to http://localhost:3000/
2. Click the theme toggle button in the top-right header
3. Scroll down to the product cards section
4. Observe that card shadows don't update to dark theme values

---

## ✅ Expected Behavior

[Describe what should happen according to design specs or normal UX expectations]

**Example:**
The card shadows should transition to the dark theme shadow values defined in `globals.css`:
```css
--shadow-card: 0 14px 34px rgba(0, 183, 199, 0.10), 0 2px 10px rgba(0, 0, 0, 0.35);
```

---

## ❌ Actual Behavior

[Describe what actually happens]

**Example:**
The card shadows remain with the light theme values even after toggling to dark mode. The cyan glow is too subtle and the black shadow is absent.

---

## 📸 Screenshots / Recordings

### Before (Expected)
![Expected behavior](path/to/expected-screenshot.png)

### After (Actual Bug)
![Actual behavior](path/to/bug-screenshot.png)

**Recording:** [Link to Loom/screen recording if applicable]

---

## 🔍 Suspected Cause

### File(s) Involved
- [ ] `app/globals.css` - CSS custom properties
- [ ] `components/app-shell.tsx` - Layout structure
- [ ] `components/app-sidebar.tsx` - Sidebar component
- [ ] `components/app-header.tsx` - Header component
- [ ] `components/theme-provider.tsx` - Theme logic
- [ ] `tailwind.config.ts` - Tailwind configuration
- [ ] Other: [Specify file path]

### Technical Hypothesis
[Your best guess at what's causing the issue based on code inspection]

**Example:**
The card components are using inline `boxShadow` styles instead of reading from the `--shadow-card` CSS variable, so they don't react to theme changes.

---

## 💡 Proposed Fix

### Option 1: [Preferred Solution]
[Describe the recommended fix]

**Code change example:**
```tsx
// In components/dashboard/product-cards.tsx
// Change from:
style={{ boxShadow: '0 10px 28px rgba(0, 183, 199, 0.12)' }}

// To:
className="shadow-card"
```

### Option 2: [Alternative Solution]
[If applicable, describe an alternative approach]

---

## 🚨 Severity

Select one:

- [ ] **Critical** - App is unusable, blocks core workflow
  - Examples: Can't login, white screen of death, infinite loop
  
- [ ] **High** - Major feature broken, but workaround exists
  - Examples: Theme toggle completely broken, sidebar doesn't appear
  
- [ ] **Medium** - Minor feature broken, limited user impact
  - Examples: One chart doesn't render, hover state missing
  
- [ ] **Low** - Cosmetic issue, no functional impact
  - Examples: Wrong text color, 1px misalignment, typo

---

## 🏷️ Labels

- [ ] **Regression** (worked before, broken now)
- [ ] **Design Deviation** (doesn't match Figma/specs)
- [ ] **Performance** (slow, janky, high memory)
- [ ] **Accessibility** (keyboard nav, screen reader, contrast)
- [ ] **Responsive** (mobile, tablet, specific breakpoint)
- [ ] **Theme** (light/dark mode specific)
- [ ] **Cross-Browser** (only happens in specific browser)

---

## 📝 Additional Notes

[Any other context, related issues, or observations]

**Example:**
- This might be related to the inverted background mapping system
- Only happens when system theme is "dark" and app theme is "light"
- Works correctly on production build, only broken in dev mode

---

## ✔️ Acceptance Criteria

When can this bug be considered fixed?

- [ ] [Specific criterion 1]
- [ ] [Specific criterion 2]
- [ ] [Verified across all browsers]
- [ ] [Verified on mobile and desktop]

**Example:**
- [ ] Card shadows update immediately on theme toggle
- [ ] Shadow values match `globals.css` variables in both themes
- [ ] No console errors during theme transition
- [ ] Verified in Chrome, Safari, and Firefox

---

## 🔗 Related Issues

- Relates to: [Link to related bug/task]
- Blocked by: [Link to dependency]
- Duplicate of: [Link if this is a duplicate]

---

**Reported by:** [Your name]  
**Date:** [YYYY-MM-DD]  
**Assigned to:** [Developer name or "Unassigned"]  
**Status:** [Open / In Progress / Fixed / Won't Fix / Duplicate]

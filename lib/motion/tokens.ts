/**
 * Motion Tokens for Evo Dashboard
 * 
 * Design system tokens for animations, following premium B2B SaaS standards.
 * All values designed for subtle, purposeful micro-interactions.
 */

// ══════════════════════════════════════════════════════════════
// DURATION TOKENS
// ══════════════════════════════════════════════════════════════

/**
 * Animation duration values (in milliseconds)
 * Philosophy: Keep all animations under 400ms for snappiness
 */
export const duration = {
    /** 0ms - For reduced motion fallback */
    instant: 0,

    /** 120ms - Icon hovers, micro feedback */
    fast: 120,

    /** 200ms - Standard interactions (button press, card hover) */
    base: 200,

    /** 300ms - Complex transitions (modals, drawers) */
    moderate: 300,

    /** 400ms - Page-level animations, stagger parents */
    slow: 400,
} as const;

// ══════════════════════════════════════════════════════════════
// EASING TOKENS
// ══════════════════════════════════════════════════════════════

/**
 * Easing curves for different animation contexts
 * Uses cubic-bezier for consistent, premium feel
 */
export const ease = {
    /** 
     * Standard easing - Balanced, premium feel
     * Use for most UI transitions
     */
    standard: [0.2, 0.8, 0.2, 1] as const,

    /** 
     * Accelerate - Fast exit
     * Use when elements leave the screen
     */
    accelerate: [0.4, 0.0, 1, 1] as const,

    /** 
     * Decelerate - Smooth entry
     * Use when elements enter the screen
     */
    decelerate: [0.0, 0.0, 0.2, 1] as const,

    /** 
     * Sharp - Snappy feel
     * Use for button presses, toggles
     */
    sharp: [0.4, 0.0, 0.6, 1] as const,
} as const;

/**
 * Spring configurations for elastic animations
 * Use for shared layout animations (tabs, morphing pills)
 */
export const spring = {
    /** Standard spring - balanced bounce */
    standard: {
        type: "spring" as const,
        stiffness: 350,
        damping: 30,
    },

    /** Gentle spring - minimal bounce */
    gentle: {
        type: "spring" as const,
        stiffness: 300,
        damping: 35,
    },

    /** Snappy spring - quick, tight */
    snappy: {
        type: "spring" as const,
        stiffness: 400,
        damping: 28,
    },
} as const;

// ══════════════════════════════════════════════════════════════
// DISTANCE TOKENS
// ══════════════════════════════════════════════════════════════

/**
 * Translation distances for various animations
 * Keep subtle for micro-interactions
 */
export const distance = {
    /** 2px - Subtle lift (icon hover) */
    xs: 2,

    /** 4px - Card hover lift */
    sm: 4,

    /** 12px - Fade-up translation, modal slide */
    md: 12,

    /** 24px - Drawer slide distance */
    lg: 24,
} as const;

// ══════════════════════════════════════════════════════════════
// SCALE TOKENS
// ══════════════════════════════════════════════════════════════

/**
 * Scale values for press/hover feedback
 * Never exceed 1.08 to maintain professionalism
 */
export const scale = {
    down: {
        /** 0.98 - Button press */
        subtle: 0.98,

        /** 0.96 - Modal entry start */
        moderate: 0.96,
    },
    up: {
        /** 1.02 - Chip hover */
        subtle: 1.02,

        /** 1.08 - Badge pop (max overshoot) */
        badge: 1.08,
    },
} as const;

// ══════════════════════════════════════════════════════════════
// GLOW & SHADOW TOKENS
// ══════════════════════════════════════════════════════════════

/**
 * Glow values for light mode
 * Lower opacity for contrast against light backgrounds
 */
export const glowLight = {
    /** Input focus ring */
    focus: "0 0 0 3px rgba(0, 183, 199, 0.15)",

    /** Icon/button hover glow */
    hoverSubtle: "0 0 12px rgba(0, 183, 199, 0.08)",
} as const;

/**
 * Glow values for dark mode
 * Higher opacity for visibility against dark backgrounds
 */
export const glowDark = {
    /** Input focus ring */
    focus: "0 0 0 3px rgba(0, 183, 199, 0.25)",

    /** Icon/button hover glow */
    hoverSubtle: "0 0 16px rgba(0, 183, 199, 0.12)",
} as const;

/**
 * Blur values for glassmorphism effects
 */
export const blur = {
    /** Standard backdrop blur for glass effects */
    glass: 12,

    /** Enhanced blur for dark mode */
    glassDark: 16,
} as const;

// ══════════════════════════════════════════════════════════════
// STAGGER TOKENS
// ══════════════════════════════════════════════════════════════

/**
 * Stagger delays for cascading animations
 */
export const stagger = {
    /** 30ms - Tight stagger for small lists */
    tight: 0.03,

    /** 50ms - Standard stagger for card grids */
    base: 0.05,

    /** 80ms - Relaxed stagger for dramatic reveals */
    relaxed: 0.08,
} as const;

// ══════════════════════════════════════════════════════════════
// EXPORT ALL
// ══════════════════════════════════════════════════════════════

export const motionTokens = {
    duration,
    ease,
    spring,
    distance,
    scale,
    glowLight,
    glowDark,
    blur,
    stagger,
} as const;

export type MotionTokens = typeof motionTokens;

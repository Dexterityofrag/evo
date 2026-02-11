/**
 * Framer Motion Variants & Transitions for Evo Dashboard
 * 
 * Pre-built animation variants following the Evo motion system.
 * Import these into components for consistent, premium animations.
 */

import { Variants, Transition } from "framer-motion";
import { duration, ease, spring, distance, scale, stagger } from "./tokens";

// ══════════════════════════════════════════════════════════════
// TRANSITION PRESETS
// ══════════════════════════════════════════════════════════════

/**
 * Reusable transition objects
 * Use these for consistent physics across the app
 */
export const transitions = {
    /** Standard transition - use for most interactions */
    standard: {
        duration: duration.base / 1000,
        ease: ease.standard,
    } as Transition,

    /** Fast transition - micro feedback */
    fast: {
        duration: duration.fast / 1000,
        ease: ease.standard,
    } as Transition,

    /** Moderate transition - modals, drawers */
    moderate: {
        duration: duration.moderate / 1000,
        ease: ease.standard,
    } as Transition,

    /** Accelerate - elements leaving */
    accelerate: {
        duration: duration.base / 1000,
        ease: ease.accelerate,
    } as Transition,

    /** Decelerate - elements entering */
    decelerate: {
        duration: duration.base / 1000,
        ease: ease.decelerate,
    } as Transition,

    /** Spring - elastic animations */
    spring: spring.standard,

    /** Gentle spring - subtle bounce */
    springGentle: spring.gentle,

    /** Snappy spring - quick response */
    springSnappy: spring.snappy,
} as const;

// ══════════════════════════════════════════════════════════════
// ENTER/EXIT VARIANTS
// ══════════════════════════════════════════════════════════════

/**
 * Fade-Up: Standard entrance animation
 * Use for cards, list items, page content
 */
export const fadeUp: Variants = {
    hidden: {
        opacity: 0,
        y: distance.md,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: transitions.decelerate,
    },
    exit: {
        opacity: 0,
        y: -distance.md,
        transition: transitions.accelerate,
    },
};

/**
 * Scale-Fade: Gentle pop animation
 * Use for modals, tooltips, dropdowns
 */
export const scaleFade: Variants = {
    hidden: {
        opacity: 0,
        scale: scale.down.moderate,
    },
    visible: {
        opacity: 1,
        scale: 1,
        transition: transitions.decelerate,
    },
    exit: {
        opacity: 0,
        scale: scale.down.moderate,
        transition: transitions.accelerate,
    },
};

/**
 * Fade-Scale-Up: Combined fade + scale + upward motion
 * Use for modals that need extra polish
 */
export const fadeScaleUp: Variants = {
    hidden: {
        opacity: 0,
        scale: scale.down.moderate,
        y: distance.md,
    },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: transitions.moderate,
    },
    exit: {
        opacity: 0,
        scale: scale.down.moderate,
        transition: transitions.accelerate,
    },
};

/**
 * Slide-Right: Drawer entrance from right
 * Use for side navigation, drawer panels
 */
export const slideRight: Variants = {
    hidden: {
        x: distance.lg,
        opacity: 0,
    },
    visible: {
        x: 0,
        opacity: 1,
        transition: transitions.moderate,
    },
    exit: {
        x: distance.lg,
        opacity: 0,
        transition: transitions.accelerate,
    },
};

/**
 * Slide-Left: Drawer entrance from left
 */
export const slideLeft: Variants = {
    hidden: {
        x: -distance.lg,
        opacity: 0,
    },
    visible: {
        x: 0,
        opacity: 1,
        transition: transitions.moderate,
    },
    exit: {
        x: -distance.lg,
        opacity: 0,
        transition: transitions.accelerate,
    },
};

/**
 * Slide-Up: Bottom sheet entrance
 * Use for mobile bottom sheets, toast notifications
 */
export const slideUp: Variants = {
    hidden: {
        y: distance.lg,
        opacity: 0,
    },
    visible: {
        y: 0,
        opacity: 1,
        transition: transitions.moderate,
    },
    exit: {
        y: distance.lg,
        opacity: 0,
        transition: transitions.accelerate,
    },
};

// ══════════════════════════════════════════════════════════════
// STAGGER CONTAINER VARIANTS
// ══════════════════════════════════════════════════════════════

/**
 * Stagger Container: Parent wrapper for staggered children
 * Use with fadeUp/scaleFade variants on children
 */
export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: stagger.base,
            delayChildren: 0.1,
        },
    },
};

/**
 * Stagger Container (Tight): Faster stagger for small lists
 */
export const staggerContainerTight: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: stagger.tight,
            delayChildren: 0.05,
        },
    },
};

// ══════════════════════════════════════════════════════════════
// INTERACTION VARIANTS
// ══════════════════════════════════════════════════════════════

/**
 * Card Hover: Magnetic lift effect
 * Use on interactive cards
 */
export const cardHover = {
    rest: {
        y: 0,
    },
    hover: {
        y: -distance.sm,
        transition: transitions.standard,
    },
    tap: {
        scale: scale.down.subtle,
        transition: transitions.fast,
    },
};

/**
 * Button Press: Standard button feedback
 * Use on all clickable buttons
 */
export const buttonPress = {
    tap: {
        scale: scale.down.subtle,
        transition: transitions.fast,
    },
};

/**
 * Chip Hover: Subtle scale on hover
 * Use for chips, badges, tags
 */
export const chipHover = {
    rest: {
        scale: 1,
    },
    hover: {
        scale: scale.up.subtle,
        transition: transitions.fast,
    },
    tap: {
        scale: scale.down.subtle,
        transition: transitions.fast,
    },
};

// ══════════════════════════════════════════════════════════════
// SPECIAL EFFECTS
// ══════════════════════════════════════════════════════════════

/**
 * Elastic Badge: Spring entrance for badges
 * Use for notification badges, count indicators
 */
export const elasticBadge: Variants = {
    hidden: {
        scale: 0.8,
        opacity: 0,
    },
    visible: {
        scale: 1,
        opacity: 1,
        transition: transitions.spring,
    },
    exit: {
        scale: 0.9,
        opacity: 0,
        transition: transitions.fast,
    },
};

/**
 * Tooltip: Fast scale-fade for tooltips
 * Use for hover tooltips
 */
export const tooltip: Variants = {
    hidden: {
        opacity: 0,
        scale: scale.down.moderate,
    },
    visible: {
        opacity: 1,
        scale: 1,
        transition: transitions.fast,
    },
    exit: {
        opacity: 0,
        transition: { duration: 0.1 },
    },
};

/**
 * Toast: Slide up from bottom with fade
 * Use for toast notifications
 */
export const toast: Variants = {
    hidden: {
        y: distance.lg,
        opacity: 0,
        scale: scale.down.moderate,
    },
    visible: {
        y: 0,
        opacity: 1,
        scale: 1,
        transition: transitions.springSnappy,
    },
    exit: {
        y: distance.sm,
        opacity: 0,
        transition: transitions.fast,
    },
};

/**
 * Backdrop: Modal backdrop fade
 * Use behind modals, drawers
 */
export const backdrop: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: transitions.moderate,
    },
    exit: {
        opacity: 0,
        transition: transitions.fast,
    },
};

// ══════════════════════════════════════════════════════════════
// LOADING STATES
// ══════════════════════════════════════════════════════════════

/**
 * Shimmer: Loading skeleton animation
 * Use on skeleton loaders
 */
export const shimmer = {
    animate: {
        backgroundPosition: ["200% 0", "-200% 0"],
        transition: {
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
        },
    },
};

/**
 * Spinner: Rotation for loading spinners
 * Use with Lucide's Loader2 icon
 */
export const spinner = {
    animate: {
        rotate: 360,
        transition: {
            duration: 1,
            repeat: Infinity,
            ease: "linear",
        },
    },
};

/**
 * Pulse: Gentle pulsing for "processing" states
 * Use for buttons in loading state
 */
export const pulse = {
    animate: {
        opacity: [1, 0.6, 1],
        transition: {
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
        },
    },
};

// ══════════════════════════════════════════════════════════════
// PREMIUM DASHBOARD ANIMATIONS
// ══════════════════════════════════════════════════════════════

/**
 * Icon Float: Gentle floating/breathing for accent icons
 * Use for hero icons, feature icons, streak flame
 */
export const iconFloat = {
    animate: {
        y: [0, -3, 0],
        transition: {
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut" as const,
        },
    },
};

/**
 * Glow Pulse: Animated glow ring for active elements
 * Use for CTA buttons, active badges, streak indicators
 */
export const glowPulse = {
    animate: {
        boxShadow: [
            "0 0 0 0 rgba(0, 183, 199, 0)",
            "0 0 0 6px rgba(0, 183, 199, 0.15)",
            "0 0 0 0 rgba(0, 183, 199, 0)",
        ],
        transition: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut" as const,
        },
    },
};

/**
 * Progress Reveal: Animated width fill for progress bars
 * Use for skill progress, unlock bars
 */
export const progressReveal = {
    hidden: { width: "0%" },
    visible: (widthPercent: number) => ({
        width: `${widthPercent}%`,
        transition: {
            duration: 0.8,
            delay: 0.5,
            ease: ease.decelerate,
        },
    }),
};

/**
 * Number Counter: Animated number appearance
 * Use for stat numbers, streak counts
 */
export const numberPop: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.5,
        y: 10,
    },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: transitions.spring,
    },
};

/**
 * Add Widget hover: Scale + rotate for the add widget button
 */
export const addWidgetHover = {
    rest: {
        scale: 1,
        rotate: 0,
    },
    hover: {
        scale: 1.1,
        rotate: 90,
        transition: transitions.spring,
    },
};

/**
 * Notification Badge: Entrance with elastic bounce
 * Use for the red dot, notification count
 */
export const notifBadge = {
    initial: {
        scale: 0,
        opacity: 0,
    },
    animate: {
        scale: 1,
        opacity: 1,
        transition: {
            ...spring.standard,
            delay: 0.6,
        },
    },
};

/**
 * Theme Switch: Rotate + scale for icon swap
 */
export const themeIcon = {
    initial: { scale: 0, rotate: -180 },
    animate: {
        scale: 1,
        rotate: 0,
        transition: transitions.spring,
    },
    exit: {
        scale: 0,
        rotate: 180,
        transition: transitions.fast,
    },
};

/**
 * Card Shimmer: Subtle shine sweep on hover
 */
export const cardShine = {
    rest: { backgroundPosition: "200% 0" },
    hover: {
        backgroundPosition: "-200% 0",
        transition: { duration: 0.6, ease: "linear" as const },
    },
};

/**
 * Stagger Container for sections (slower, for page-level stagger)
 */
export const pageStagger: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.02,
        },
    },
};

// ══════════════════════════════════════════════════════════════
// PREFERS-REDUCED-MOTION HELPER
// ══════════════════════════════════════════════════════════════

/**
 * Get variants with reduced motion support
 * Automatically converts animated variants to instant state changes
 */
export function withReducedMotion<T extends Variants>(
    variants: T,
    shouldReduceMotion: boolean
): T {
    if (!shouldReduceMotion) return variants;

    // Convert all transitions to instant (0ms)
    const reduced: any = {};
    for (const [key, value] of Object.entries(variants)) {
        if (typeof value === "object" && value !== null) {
            reduced[key] = {
                ...value,
                transition: { duration: 0 },
            };
        } else {
            reduced[key] = value;
        }
    }
    return reduced as T;
}

// ══════════════════════════════════════════════════════════════
// EXPORTS
// ══════════════════════════════════════════════════════════════

export const motionVariants = {
    fadeUp,
    scaleFade,
    fadeScaleUp,
    slideRight,
    slideLeft,
    slideUp,
    staggerContainer,
    staggerContainerTight,
    cardHover,
    buttonPress,
    chipHover,
    elasticBadge,
    tooltip,
    toast,
    backdrop,
    shimmer,
    spinner,
    pulse,
} as const;

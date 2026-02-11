/**
 * Motion System Example Usage
 * 
 * Living documentation showing all major animation patterns in action.
 * Import and use these patterns in your own components.
 */

"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Check, Loader2, Bell, Info } from "lucide-react"
import {
    fadeUp,
    scaleFade,
    slideRight,
    staggerContainer,
    cardHover,
    buttonPress,
    chipHover,
    elasticBadge,
    tooltip,
    toast,
    backdrop,
} from "@/lib/motion/variants"

export function MotionExamples() {
    const [showModal, setShowModal] = React.useState(false)
    const [showToast, setShowToast] = React.useState(false)
    const [showTooltip, setShowTooltip] = React.useState(false)

    return (
        <div className="p-8 space-y-12 max-w-5xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold text-[var(--text)] mb-2">
                    Motion System Examples
                </h1>
                <p className="text-[var(--text-muted)]">
                    Living documentation of all animation patterns
                </p>
            </div>

            {/* Staggered Card Grid */}
            <section>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4">
                    1. Staggered Fade-Up (Card Grid)
                </h2>
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-4"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                >
                    {["Card 1", "Card 2", "Card 3"].map((label) => (
                        <motion.div
                            key={label}
                            variants={fadeUp}
                            className="p-6 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--card-bg)] shadow-[var(--shadow-card)]"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/10 mb-3 flex items-center justify-center">
                                <Check className="h-6 w-6 text-[var(--accent)]" />
                            </div>
                            <h3 className="font-semibold text-[var(--text)] mb-1">
                                {label}
                            </h3>
                            <p className="text-sm text-[var(--text-muted)]">
                                Fades up with 50ms stagger delay
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* Interactive Cards */}
            <section>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4">
                    2. Card Hover (Magnetic Lift)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <motion.div
                        variants={cardHover}
                        initial="rest"
                        whileHover="hover"
                        whileTap="tap"
                        className="p-6 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--card-bg)] shadow-[var(--shadow-card)] cursor-pointer"
                    >
                        <h3 className="font-semibold text-[var(--text)] mb-2">
                            Hover Me
                        </h3>
                        <p className="text-sm text-[var(--text-muted)]">
                            Lifts -4px on hover, scales 0.98 on press
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Buttons */}
            <section>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4">
                    3. Button Press Feedback
                </h2>
                <div className="flex flex-wrap gap-3">
                    <motion.button
                        variants={buttonPress}
                        whileTap="tap"
                        className="px-6 py-3 rounded-full bg-[var(--accent)] text-white font-semibold"
                    >
                        Primary Button
                    </motion.button>
                    <motion.button
                        variants={buttonPress}
                        whileTap="tap"
                        className="px-6 py-3 rounded-full border border-[var(--border)] bg-[var(--card-bg)] text-[var(--text)] font-semibold"
                    >
                        Secondary Button
                    </motion.button>
                </div>
            </section>

            {/* Chips & Badges */}
            <section>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4">
                    4. Chips & Elastic Badges
                </h2>
                <div className="flex flex-wrap gap-3 items-center">
                    <motion.div
                        variants={chipHover}
                        initial="rest"
                        whileHover="hover"
                        whileTap="tap"
                        className="px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)] text-sm font-medium text-[var(--text)] cursor-pointer"
                    >
                        Hoverable Chip
                    </motion.div>

                    <div className="relative inline-block">
                        <motion.button
                            variants={buttonPress}
                            whileTap="tap"
                            className="p-3 rounded-full hover:bg-[var(--card-bg)] transition-colors"
                        >
                            <Bell className="h-5 w-5 text-[var(--text-muted)]" />
                        </motion.button>
                        <motion.span
                            variants={elasticBadge}
                            initial="hidden"
                            animate="visible"
                            className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center"
                        >
                            3
                        </motion.span>
                    </div>
                </div>
            </section>

            {/* Modal */}
            <section>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4">
                    5. Modal (Scale-Fade + Backdrop)
                </h2>
                <motion.button
                    variants={buttonPress}
                    whileTap="tap"
                    onClick={() => setShowModal(true)}
                    className="px-6 py-3 rounded-full bg-[var(--accent)] text-white font-semibold"
                >
                    Open Modal
                </motion.button>

                <AnimatePresence>
                    {showModal && (
                        <>
                            <motion.div
                                variants={backdrop}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                onClick={() => setShowModal(false)}
                                className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
                            />
                            <motion.div
                                variants={scaleFade}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
                            >
                                <div className="p-6 rounded-[var(--r-xl)] border border-[var(--border)] bg-[var(--bg)] shadow-2xl max-w-md w-full mx-4 pointer-events-auto">
                                    <div className="flex items-start justify-between mb-4">
                                        <h3 className="text-lg font-bold text-[var(--text)]">
                                            Modal Example
                                        </h3>
                                        <button
                                            onClick={() => setShowModal(false)}
                                            className="p-1 rounded-lg hover:bg-[var(--card-bg)] transition-colors"
                                        >
                                            <X className="h-5 w-5 text-[var(--text-muted)]" />
                                        </button>
                                    </div>
                                    <p className="text-[var(--text-muted)] mb-6">
                                        This modal uses scale-fade animation with a backdrop blur.
                                        Exit animation plays when closing.
                                    </p>
                                    <motion.button
                                        variants={buttonPress}
                                        whileTap="tap"
                                        onClick={() => setShowModal(false)}
                                        className="w-full px-6 py-3 rounded-full bg-[var(--accent)] text-white font-semibold"
                                    >
                                        Got it
                                    </motion.button>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </section>

            {/* Toast */}
            <section>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4">
                    6. Toast Notification
                </h2>
                <motion.button
                    variants={buttonPress}
                    whileTap="tap"
                    onClick={() => {
                        setShowToast(true)
                        setTimeout(() => setShowToast(false), 3000)
                    }}
                    className="px-6 py-3 rounded-full bg-[var(--accent)] text-white font-semibold"
                >
                    Show Toast
                </motion.button>

                <AnimatePresence>
                    {showToast && (
                        <motion.div
                            variants={toast}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--bg)] shadow-2xl"
                        >
                            <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                                <Check className="h-4 w-4 text-green-500" />
                            </div>
                            <div>
                                <p className="font-semibold text-[var(--text)] text-sm">
                                    Success!
                                </p>
                                <p className="text-xs text-[var(--text-muted)]">
                                    Your action was completed
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            {/* Tooltip */}
            <section>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4">
                    7. Tooltip (Fast Scale-Fade)
                </h2>
                <div className="relative inline-block">
                    <button
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                        className="p-3 rounded-full border border-[var(--border)] bg-[var(--card-bg)] hover:bg-[var(--accent)]/10 transition-colors"
                    >
                        <Info className="h-5 w-5 text-[var(--text-muted)]" />
                    </button>

                    <AnimatePresence>
                        {showTooltip && (
                            <motion.div
                                variants={tooltip}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg bg-[var(--text)] text-white text-xs font-medium whitespace-nowrap"
                            >
                                This is a tooltip
                                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[var(--text)]" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* Loading States */}
            <section>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4">
                    8. Loading States
                </h2>
                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-[var(--text-muted)] mb-2">
                            Shimmer Loading (skeleton)
                        </p>
                        <motion.div
                            animate={{
                                backgroundPosition: ["200% 0", "-200% 0"],
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="h-12 rounded-lg bg-gradient-to-r from-[var(--card-bg)] via-[var(--border)] to-[var(--card-bg)] bg-[length:200%_100%]"
                        />
                    </div>

                    <div>
                        <p className="text-sm text-[var(--text-muted)] mb-2">
                            Spinner (rotation)
                        </p>
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        >
                            <Loader2 className="h-8 w-8 text-[var(--accent)]" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Drawer */}
            <section>
                <h2 className="text-xl font-bold text-[var(--text)] mb-4">
                    9. Slide Animations (Drawer)
                </h2>
                <p className="text-sm text-[var(--text-muted)] mb-4">
                    The sidebar already demonstrates the slide-right pattern. See{" "}
                    <code className="px-2 py-0.5 rounded bg-[var(--card-bg)] text-[var(--accent)] text-xs font-mono">
                        slideRight
                    </code>
                    ,{" "}
                    <code className="px-2 py-0.5 rounded bg-[var(--card-bg)] text-[var(--accent)] text-xs font-mono">
                        slideLeft
                    </code>
                    , and{" "}
                    <code className="px-2 py-0.5 rounded bg-[var(--card-bg)] text-[var(--accent)] text-xs font-mono">
                        slideUp
                    </code>{" "}
                    variants in the motion library.
                </p>
            </section>

            {/* Code Reference */}
            <section className="border-t border-[var(--border)] pt-8">
                <h2 className="text-xl font-bold text-[var(--text)] mb-4">
                    Usage Reference
                </h2>
                <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-[var(--card-bg)] border border-[var(--border)]">
                        <p className="text-sm font-mono text-[var(--accent)] mb-2">
                            Import variants:
                        </p>
                        <code className="text-xs text-[var(--text-muted)] font-mono">
                            import {"{"} fadeUp, cardHover, buttonPress {"}"} from
                            "@/lib/motion/variants"
                        </code>
                    </div>
                    <div className="p-4 rounded-lg bg-[var(--card-bg)] border border-[var(--border)]">
                        <p className="text-sm font-mono text-[var(--accent)] mb-2">
                            Use in components:
                        </p>
                        <code className="text-xs text-[var(--text-muted)] font-mono">
                            &lt;motion.div variants={"{fadeUp}"} initial="hidden"
                            animate="visible"&gt;
                        </code>
                    </div>
                </div>
            </section>
        </div>
    )
}

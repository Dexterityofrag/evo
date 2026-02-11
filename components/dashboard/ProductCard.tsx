"use client"

import { motion } from "framer-motion"
import { ArrowRight, Lock, type LucideIcon } from "lucide-react"
import {
    fadeUp,
    buttonPress,
    transitions,
} from "@/lib/motion/variants"

// ── Types ────────────────────────────────────────────────────

export interface ProductCardProps {
    title: string
    description: string
    icon: LucideIcon
    badge: string
    badgeColor: string
    subtitle?: string
    cta?: string
    progress: { current: number; total: number }
    locked?: boolean
    /** Index in the list — used for stagger delay */
    index?: number
}

// ── Component ────────────────────────────────────────────────

export function ProductCard({
    title,
    description,
    icon: Icon,
    badge,
    badgeColor,
    subtitle,
    cta,
    progress,
    locked = false,
    index = 0,
}: ProductCardProps) {
    return (
        <motion.div
            variants={fadeUp}
            whileHover={{
                y: locked ? 0 : -4,
                boxShadow: locked
                    ? undefined
                    : "0 8px 30px rgba(0, 183, 199, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)",
                transition: transitions.standard,
            }}
            whileTap={locked ? undefined : { scale: 0.985, transition: transitions.fast }}
            className={`rounded-[var(--r-xl)] border border-[var(--border)] bg-[var(--card-bg)] p-5 shadow-[var(--shadow-card)] flex flex-col justify-between min-h-[220px] relative overflow-hidden ${locked ? "opacity-70" : "cursor-pointer"}`}
        >
            {/* Shine overlay on hover */}
            {!locked && (
                <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{
                        background:
                            "linear-gradient(105deg, transparent 40%, rgba(0, 183, 199, 0.04) 45%, rgba(0, 183, 199, 0.08) 50%, rgba(0, 183, 199, 0.04) 55%, transparent 60%)",
                        backgroundSize: "200% 100%",
                    }}
                />
            )}

            {/* Top row */}
            <div>
                <div className="flex items-start justify-between mb-4">
                    <motion.div
                        whileHover={{ rotate: 8, scale: 1.1 }}
                        transition={transitions.spring}
                        className="w-10 h-10 rounded-[var(--r-sm)] bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center"
                    >
                        <Icon className="h-5 w-5 text-[var(--accent)]" />
                    </motion.div>
                    <div className="flex items-center gap-1.5">
                        {locked && <Lock className="h-3 w-3 text-[var(--text-muted)]" />}
                        <motion.span
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 + index * 0.08, ...transitions.spring }}
                            className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white ${badgeColor}`}
                        >
                            {badge}
                        </motion.span>
                        {!locked && (
                            <span className="text-[10px] text-[var(--text-muted)]">3 min left</span>
                        )}
                    </div>
                </div>

                <h3 className="font-semibold text-[var(--text)] text-base mb-1">{title}</h3>
                <p className="text-xs text-[var(--text-muted)] mb-4">{description}</p>

                {subtitle && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.06, duration: 0.35 }}
                        className="text-xs text-[var(--text-muted)] px-3 py-2 rounded-[var(--r-sm)] bg-[var(--bg)] border border-[var(--border)] mb-4"
                    >
                        {subtitle}
                    </motion.div>
                )}
            </div>

            {/* Bottom row */}
            <div>
                {cta && (
                    <div className="flex items-center justify-between">
                        <motion.button
                            variants={buttonPress}
                            whileTap="tap"
                            whileHover={{
                                scale: 1.04,
                                boxShadow: "0 0 12px rgba(0, 183, 199, 0.3)",
                                transition: transitions.fast,
                            }}
                            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)] text-white text-xs font-semibold"
                        >
                            {cta}
                            <motion.span
                                animate={{ x: [0, 3, 0] }}
                                transition={{
                                    duration: 1.2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: index * 0.3,
                                }}
                            >
                                <ArrowRight className="h-3.5 w-3.5" />
                            </motion.span>
                        </motion.button>
                        <motion.button
                            whileHover={{
                                scale: 1.12,
                                backgroundColor: "var(--bg)",
                                transition: transitions.fast,
                            }}
                            whileTap={{ scale: 0.9 }}
                            className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center transition-colors"
                        >
                            <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                        </motion.button>
                    </div>
                )}

                {/* Progress */}
                <div className="flex items-center justify-between mt-3">
                    {locked ? (
                        <>
                            <span className="text-[10px] font-medium text-[var(--accent)]">Unlock progress</span>
                            <span className="text-[10px] font-medium text-[var(--accent)]">
                                {progress.current}/{progress.total}
                            </span>
                        </>
                    ) : (
                        <>
                            <span className="text-[10px] text-[var(--text-muted)]">
                                Unlock IDP: {progress.current}/{progress.total}
                            </span>
                            <div className="flex gap-1">
                                {Array.from({ length: progress.total }).map((_, j) => (
                                    <motion.div
                                        key={j}
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{
                                            delay: 0.6 + j * 0.04,
                                            type: "spring",
                                            stiffness: 400,
                                            damping: 20,
                                        }}
                                        className={`h-1.5 w-1.5 rounded-full ${j < progress.current ? "bg-[var(--accent)]" : "bg-[var(--border)]"
                                            }`}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {locked && (
                    <div className="w-full h-1.5 rounded-full bg-[var(--border)] mt-1.5 overflow-hidden">
                        <motion.div
                            className="h-full rounded-full bg-[var(--accent)]"
                            initial={{ width: "0%" }}
                            animate={{ width: `${(progress.current / progress.total) * 100}%` }}
                            transition={{ duration: 0.8, delay: 0.5, ease: [0, 0, 0.2, 1] }}
                        />
                    </div>
                )}
            </div>
        </motion.div>
    )
}

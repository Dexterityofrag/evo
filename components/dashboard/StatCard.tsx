"use client"

import { motion } from "framer-motion"
import { type LucideIcon } from "lucide-react"
import {
    fadeUp,
    numberPop,
    iconFloat,
    glowPulse,
    transitions,
} from "@/lib/motion/variants"

// ── Types ────────────────────────────────────────────────────

export interface StatCardProps {
    icon: LucideIcon
    value: string | number
    label: string
    /** Enable float + glow animations (e.g. streak card) */
    animate?: boolean
}

// ── Component ────────────────────────────────────────────────

export function StatCard({
    icon: Icon,
    value,
    label,
    animate = false,
}: StatCardProps) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            className="rounded-[var(--r-xl)] border border-[var(--border)] bg-[var(--card-bg)] p-5 shadow-[var(--shadow-card)] flex flex-col items-center justify-center text-center cursor-default group relative overflow-hidden"
        >
            <motion.div
                animate={animate ? iconFloat.animate : undefined}
                whileHover={animate ? undefined : { rotate: 12, scale: 1.15 }}
                transition={transitions.spring}
            >
                <Icon className="h-6 w-6 text-[var(--accent)] mb-2" />
            </motion.div>

            <motion.span
                variants={numberPop}
                className="text-2xl font-bold text-[var(--text)]"
            >
                {value}
            </motion.span>

            <span className="text-xs text-[var(--text-muted)]">{label}</span>

            {/* Glow ring — only when animate is true */}
            {animate && (
                <motion.div
                    className="absolute inset-0 rounded-[var(--r-xl)] pointer-events-none"
                    animate={glowPulse.animate}
                />
            )}
        </motion.div>
    )
}

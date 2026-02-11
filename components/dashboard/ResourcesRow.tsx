"use client"

import { motion } from "framer-motion"
import { Plus } from "lucide-react"
import { BarChartCard } from "./BarChartCard"
import { LineChartCard } from "./LineChartCard"
import {
    fadeUp,
    staggerContainer,
    addWidgetHover,
} from "@/lib/motion/variants"

// ── Component ────────────────────────────────────────────────

/**
 * ResourcesRow — grid containing BarChartCard, LineChartCard, and AddWidget.
 * All props are forwarded with sensible defaults.
 */
export function ResourcesRow() {
    return (
        <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
        >
            <BarChartCard
                title="Company Benchmark"
                subtitle="You&apos;re ahead of most peers at your level."
            />

            <LineChartCard
                title="Weekly Activity"
                changeLabel="+12%"
                changeContext="vs last week"
            />

            {/* Add Widget */}
            <motion.div
                variants={fadeUp}
                whileHover="hover"
                initial="rest"
                animate="rest"
                className="lg:col-span-2 rounded-[var(--r-xl)] border border-dashed border-[var(--border)] bg-[var(--card-bg)]/50 flex flex-col items-center justify-center min-h-[200px] hover:border-[var(--accent)] transition-colors cursor-pointer group"
            >
                <motion.div
                    variants={addWidgetHover}
                    className="w-12 h-12 rounded-full border-2 border-dashed border-[var(--border)] group-hover:border-[var(--accent)] flex items-center justify-center mb-3 transition-colors"
                >
                    <Plus className="h-5 w-5 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
                </motion.div>
                <span className="text-xs font-medium text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                    Add Widget
                </span>
            </motion.div>
        </motion.div>
    )
}

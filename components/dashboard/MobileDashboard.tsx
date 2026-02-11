"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Moon, Sun, Bell, HelpCircle, Search,
    Mic, MessageSquare, Target, Lock, ArrowRight, Play, Clock,
    Flame, TrendingUp, Plus,
} from "lucide-react"
import { useTheme } from "next-themes"
import {
    fadeUp,
    staggerContainer,
    buttonPress,
    transitions,
    addWidgetHover,
} from "@/lib/motion/variants"
import { StatCard } from "./StatCard"
import { BarChartCard } from "./BarChartCard"
import { LineChartCard } from "./LineChartCard"

// ══════════════════════════════════════════════════════════════
// MobileDashboard — block md:hidden
// Renders ALL dashboard sections in mobile-optimised order:
//   Header → Search → Products → Today's Focus
//   → Stats → Benchmark → Activity → Add Widget
// ══════════════════════════════════════════════════════════════

export function MobileDashboard() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)
    React.useEffect(() => setMounted(true), [])

    return (
        <motion.div
            className="flex flex-col gap-4"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
        >
            {/* ── 1. Header ── */}
            <motion.div variants={fadeUp}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center text-white text-sm font-semibold ring-2 ring-[var(--accent)]/30">
                                LC
                            </div>
                            <div className="absolute -bottom-0.5 -left-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[var(--bg)]" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-[var(--text)] text-[15px]">Hello, Lucas</span>
                                <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--text)]/10 text-[var(--text-muted)]">
                                    Manager
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                        <button className="p-2 rounded-full relative">
                            <Bell className="h-[18px] w-[18px] text-[var(--text-muted)]" />
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border border-[var(--bg)]" />
                        </button>
                        <button className="p-2 rounded-full">
                            <HelpCircle className="h-[18px] w-[18px] text-[var(--text-muted)]" />
                        </button>
                    </div>
                </div>
                <div className="flex items-center justify-between mt-1">
                    <span className="text-[11px] text-[var(--text-muted)]">
                        Build executive presence<br />with daily practice.
                    </span>
                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] text-[11px] font-medium text-[var(--text-muted)]"
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                {theme === "dark" ? (
                                    <motion.span key="d" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-1.5">
                                        <Moon className="h-3.5 w-3.5 text-[var(--accent)]" /> Dark
                                    </motion.span>
                                ) : (
                                    <motion.span key="l" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-1.5">
                                        <Sun className="h-3.5 w-3.5 text-[var(--accent)]" /> Light
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    )}
                </div>
            </motion.div>

            {/* ── 2. Search ── */}
            <motion.div variants={fadeUp} className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
                <input
                    type="text"
                    placeholder="Search scenarios..."
                    className="w-full h-10 pl-10 pr-4 rounded-full border border-[var(--border)] bg-[var(--card-bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)]/40"
                />
            </motion.div>

            {/* ── 3. Products Section ── */}
            <motion.div
                variants={fadeUp}
                className="rounded-[var(--r-xl)] border border-[var(--border)] bg-[var(--card-bg)] p-4 shadow-[var(--shadow-card)]"
            >
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">Products</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <MiniProductCard icon={Mic} title="Evo Coach" desc="Voice practice" cta="Start" />
                    <MiniProductCard icon={MessageSquare} title="Evo Chat" desc="Roleplay scenarios" cta="Open" />
                </div>
                <div className="mt-3 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--bg)] p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-[var(--r-sm)] bg-[var(--card-bg)] border border-[var(--border)] flex items-center justify-center">
                            <Target className="h-4 w-4 text-[var(--text-muted)]" />
                        </div>
                        <span className="font-semibold text-sm text-[var(--text)]">IDP Coach</span>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                            <Lock className="h-3 w-3" /> Locked
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                                <div className="h-full rounded-full bg-[var(--accent)] w-1/3" />
                            </div>
                            <span className="text-[10px] text-[var(--text-muted)]">1/3</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* ── 4. Today's Focus ── */}
            <motion.div
                variants={fadeUp}
                className="rounded-[var(--r-xl)] border border-[var(--border)] bg-[var(--card-bg)] p-5 shadow-[var(--shadow-card)]"
            >
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--accent)] text-white">
                        Today&apos;s Focus
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-medium text-[var(--text-muted)] px-2.5 py-1 rounded-full border border-[var(--border)]">
                        <Clock className="h-3 w-3" /> 5 min
                    </span>
                    <span className="text-[11px] font-semibold text-[var(--accent-2)]">Suggested</span>
                </div>
                <h2 className="text-2xl font-bold text-[var(--text)] mb-2 leading-tight">
                    Delivering Feedback
                </h2>
                <p className="text-sm text-[var(--text-muted)] mb-6">
                    Master the art of tough conversations without losing trust.
                </p>
                <motion.button
                    variants={buttonPress}
                    whileTap="tap"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[var(--border)] bg-[var(--bg)] text-sm font-semibold text-[var(--text)]"
                >
                    Start Practice
                    <Play className="h-4 w-4 fill-current" />
                </motion.button>
            </motion.div>

            {/* ── 5. Stats (Streak + Sessions) ── */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3">
                <StatCard icon={Flame} value="12 days" label="Streak" animate />
                <StatCard icon={TrendingUp} value={5} label="Sessions" />
            </motion.div>

            {/* ── 6. Company Benchmark chart ── */}
            <motion.div variants={fadeUp}>
                <BarChartCard
                    title="Company Benchmark"
                    subtitle="You're ahead of most peers at your level."
                />
            </motion.div>

            {/* ── 7. Weekly Activity chart ── */}
            <motion.div variants={fadeUp}>
                <LineChartCard
                    title="Weekly Activity"
                    changeLabel="+12%"
                    changeContext="vs last week"
                    gradientId="mobileActivityGrad"
                />
            </motion.div>

            {/* ── 8. Add Widget ── */}
            <motion.div
                variants={fadeUp}
                whileHover="hover"
                initial="rest"
                animate="rest"
                className="rounded-[var(--r-xl)] border border-dashed border-[var(--border)] bg-[var(--card-bg)]/50 flex flex-col items-center justify-center min-h-[120px] hover:border-[var(--accent)] transition-colors cursor-pointer group"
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

// ── Mini Product Card (mobile only) ─────────────────────────

function MiniProductCard({
    icon: Icon,
    title,
    desc,
    cta,
}: {
    icon: React.ElementType
    title: string
    desc: string
    cta: string
}) {
    return (
        <div className="rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--bg)] p-4 flex flex-col gap-3">
            <div className="w-9 h-9 rounded-[var(--r-sm)] bg-[var(--card-bg)] border border-[var(--border)] flex items-center justify-center">
                <Icon className="h-4.5 w-4.5 text-[var(--accent)]" />
            </div>
            <div>
                <h4 className="font-semibold text-sm text-[var(--text)]">{title}</h4>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{desc}</p>
            </div>
            <button className="flex items-center gap-1 text-xs font-semibold text-[var(--accent)] mt-auto">
                {cta} <ArrowRight className="h-3 w-3" />
            </button>
        </div>
    )
}

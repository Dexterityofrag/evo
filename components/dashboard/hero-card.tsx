"use client"

import { motion } from "framer-motion"
import { Play, Flame, TrendingUp, Clock } from "lucide-react"
import {
    fadeUp,
    staggerContainer,
    buttonPress,
    transitions,
} from "@/lib/motion/variants"
import { StatCard } from "./StatCard"

export function HeroCard() {
    return (
        <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-4"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
        >
            {/* Main focus card */}
            <motion.div
                variants={fadeUp}
                whileHover={{ y: -2, transition: transitions.standard }}
                className="lg:col-span-8 rounded-[var(--r-xl)] border border-[var(--border)] bg-[var(--card-bg)] p-6 md:p-8 shadow-[var(--shadow-card)] transition-shadow hover:shadow-lg"
            >
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, ...transitions.spring }}
                        className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--accent)] text-white"
                    >
                        Today&apos;s Focus
                    </motion.span>
                    <motion.span
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.45, duration: 0.3 }}
                        className="flex items-center gap-1 text-[11px] font-medium text-[var(--text-muted)] px-2.5 py-1 rounded-full border border-[var(--border)]"
                    >
                        <Clock className="h-3 w-3" />
                        5 min
                    </motion.span>
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.55 }}
                        className="text-[11px] font-semibold text-[var(--accent-2)]"
                    >
                        Suggested
                    </motion.span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25, duration: 0.4 }}
                            className="text-xl md:text-2xl font-bold text-[var(--text)] mb-1.5"
                        >
                            Delivering Constructive Feedback
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.35, duration: 0.4 }}
                            className="text-sm text-[var(--text-muted)] max-w-md"
                        >
                            Master the art of tough conversations without losing trust.
                        </motion.p>
                    </div>

                    <motion.button
                        variants={buttonPress}
                        whileTap="tap"
                        whileHover={{
                            scale: 1.03,
                            backgroundColor: "rgba(0, 183, 199, 0.15)",
                            borderColor: "rgba(0, 183, 199, 0.4)",
                            transition: transitions.fast,
                        }}
                        className="flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border)] bg-[var(--card-bg)] text-sm font-semibold text-[var(--text)] transition-colors whitespace-nowrap"
                    >
                        Start Practice
                        <motion.span
                            animate={{ x: [0, 3, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Play className="h-4 w-4 fill-current" />
                        </motion.span>
                    </motion.button>
                </div>
            </motion.div>

            {/* Stats mini cards — now using StatCard */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-4">
                <StatCard
                    icon={Flame}
                    value="12 days"
                    label="Streak"
                    animate
                />
                <StatCard
                    icon={TrendingUp}
                    value={5}
                    label="Sessions"
                />
            </div>
        </motion.div>
    )
}

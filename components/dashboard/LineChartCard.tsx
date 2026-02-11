"use client"

import { motion } from "framer-motion"
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    ResponsiveContainer,
    CartesianGrid,
    Tooltip,
} from "recharts"
import {
    fadeUp,
    transitions,
} from "@/lib/motion/variants"

// ── Types ────────────────────────────────────────────────────

export interface LineChartFilter {
    label: string
    active?: boolean
}

export interface LineChartDatum {
    name: string
    value: number
}

export interface LineChartCardProps {
    title: string
    changeLabel?: string
    changeContext?: string
    filters?: LineChartFilter[]
    data?: LineChartDatum[]
    /** Unique gradient id to avoid SVG id collisions when multiple instances exist */
    gradientId?: string
}

// ── Defaults ─────────────────────────────────────────────────

const defaultData: LineChartDatum[] = [
    { name: "Mon", value: 30 },
    { name: "Tue", value: 25 },
    { name: "Wed", value: 45 },
    { name: "Thu", value: 35 },
    { name: "Fri", value: 55 },
    { name: "Sat", value: 50 },
    { name: "Sun", value: 70 },
]

const defaultFilters: LineChartFilter[] = [
    { label: "Week", active: true },
    { label: "Month" },
]

// ── Component ────────────────────────────────────────────────

export function LineChartCard({
    title = "Weekly Activity",
    changeLabel = "+12%",
    changeContext = "vs last week",
    filters = defaultFilters,
    data = defaultData,
    gradientId = "activityGrad",
}: LineChartCardProps) {
    return (
        <motion.div
            variants={fadeUp}
            whileHover={{
                y: -3,
                boxShadow: "0 8px 30px rgba(0, 183, 199, 0.08), 0 2px 8px rgba(0, 0, 0, 0.06)",
                transition: transitions.standard,
            }}
            className="lg:col-span-5 rounded-[var(--r-xl)] border border-[var(--border)] bg-[var(--card-bg)] p-5 shadow-[var(--shadow-card)]"
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-1">
                <div>
                    <h3 className="font-semibold text-[var(--text)] text-sm">{title}</h3>
                    {(changeLabel || changeContext) && (
                        <p className="text-xs mt-0.5">
                            {changeLabel && (
                                <motion.span
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6, duration: 0.3 }}
                                    className="text-[var(--accent)] font-semibold inline-block"
                                >
                                    {changeLabel}
                                </motion.span>
                            )}
                            {changeContext && (
                                <span className="text-[var(--text-muted)]"> {changeContext}</span>
                            )}
                        </p>
                    )}
                </div>
                <div className="flex gap-1">
                    {filters.map((f) =>
                        f.active ? (
                            <motion.button
                                key={f.label}
                                whileTap={{ scale: 0.92 }}
                                className="px-2.5 py-1 text-[10px] font-semibold rounded-full bg-[var(--text)] text-[var(--bg)]"
                            >
                                {f.label}
                            </motion.button>
                        ) : (
                            <motion.button
                                key={f.label}
                                whileHover={{
                                    backgroundColor: "var(--card-bg)",
                                    borderColor: "var(--text)",
                                    transition: transitions.fast,
                                }}
                                whileTap={{ scale: 0.92 }}
                                className="px-2.5 py-1 text-[10px] font-medium rounded-full border border-[var(--border)] text-[var(--text-muted)]"
                            >
                                {f.label}
                            </motion.button>
                        )
                    )}
                </div>
            </div>

            {/* Chart */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.6 }}
            >
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.25} />
                                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                            <XAxis
                                dataKey="name"
                                stroke="var(--text-muted)"
                                fontSize={11}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis hide />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "var(--card-bg)",
                                    borderColor: "var(--border)",
                                    borderRadius: "12px",
                                    color: "var(--text)",
                                    fontSize: "12px",
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="var(--accent)"
                                strokeWidth={2.5}
                                fillOpacity={1}
                                fill={`url(#${gradientId})`}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>
        </motion.div>
    )
}

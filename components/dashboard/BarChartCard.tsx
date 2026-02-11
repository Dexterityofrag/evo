"use client"

import { motion } from "framer-motion"
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    ResponsiveContainer,
    CartesianGrid,
    Tooltip,
    Cell,
} from "recharts"
import {
    fadeUp,
    transitions,
} from "@/lib/motion/variants"

// ── Types ────────────────────────────────────────────────────

export interface BarChartFilter {
    label: string
    active?: boolean
}

export interface BarChartDatum {
    name: string
    managers: number
    employees: number
}

export interface BarChartCardProps {
    title: string
    subtitle?: string
    filters?: BarChartFilter[]
    data?: BarChartDatum[]
}

// ── Defaults ─────────────────────────────────────────────────

const defaultData: BarChartDatum[] = [
    { name: "Novice", managers: 12, employees: 25 },
    { name: "", managers: 18, employees: 30 },
    { name: "Competent", managers: 35, employees: 22 },
    { name: "", managers: 28, employees: 15 },
    { name: "Expert", managers: 8, employees: 5 },
]

const defaultFilters: BarChartFilter[] = [
    { label: "Managers", active: true },
    { label: "Employees" },
]

// ── Component ────────────────────────────────────────────────

export function BarChartCard({
    title = "Company Benchmark",
    subtitle = "You\u0027re ahead of most peers at your level.",
    filters = defaultFilters,
    data = defaultData,
}: BarChartCardProps) {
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
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="font-semibold text-[var(--text)] text-sm">{title}</h3>
                    {subtitle && (
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">{subtitle}</p>
                    )}
                </div>
                <div className="flex gap-1">
                    {filters.map((f) =>
                        f.active ? (
                            <motion.button
                                key={f.label}
                                whileTap={{ scale: 0.92 }}
                                className="px-2.5 py-1 text-[10px] font-semibold rounded-full bg-[var(--accent)] text-white"
                            >
                                {f.label}
                            </motion.button>
                        ) : (
                            <motion.button
                                key={f.label}
                                whileHover={{
                                    backgroundColor: "var(--card-bg)",
                                    borderColor: "var(--accent)",
                                    color: "var(--accent)",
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
                transition={{ delay: 0.5, duration: 0.6 }}
            >
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} barGap={2} barSize={16}>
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
                            <Bar dataKey="managers" radius={[4, 4, 0, 0]}>
                                {data.map((_, index) => (
                                    <Cell
                                        key={`mgr-${index}`}
                                        fill="var(--accent)"
                                        opacity={index === 2 ? 1 : 0.4}
                                    />
                                ))}
                            </Bar>
                            <Bar dataKey="employees" radius={[4, 4, 0, 0]} fill="var(--text-muted)" opacity={0.3} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>
        </motion.div>
    )
}

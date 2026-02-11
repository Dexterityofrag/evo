"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Moon, Sun, Bell, HelpCircle, Search, LayoutGrid } from "lucide-react"
import { useTheme } from "next-themes"
import {
    transitions,
    notifBadge,
} from "@/lib/motion/variants"

// ── Types ────────────────────────────────────────────────────

export interface TopbarUser {
    name: string
    initials: string
    role: string
    subtitle: string
}

interface TopbarProps {
    user?: TopbarUser
    searchPlaceholder?: string
}

// ── Defaults ─────────────────────────────────────────────────

const defaultUser: TopbarUser = {
    name: "Hello, Lucas",
    initials: "LC",
    role: "Manager",
    subtitle: "Build executive presence with daily practice.",
}

// ── Component ────────────────────────────────────────────────

export function Topbar({
    user = defaultUser,
    searchPlaceholder = "Search scenarios...",
}: TopbarProps) {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)
    const [searchFocused, setSearchFocused] = React.useState(false)

    React.useEffect(() => setMounted(true), [])

    return (
        <motion.header
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex h-[72px] w-full items-center justify-between px-6 md:px-8 sticky top-0 z-20 bg-[var(--bg)]"
        >
            {/* Left: profile */}
            <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.35 }}
                className="flex items-center gap-3"
            >
                <motion.div
                    whileHover={{ scale: 1.08, rotate: 3 }}
                    whileTap={{ scale: 0.95 }}
                    transition={transitions.spring}
                    className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center text-white text-sm font-semibold ring-2 ring-[var(--accent)]/30 overflow-hidden cursor-pointer"
                >
                    <span>{user.initials}</span>
                </motion.div>
                <div className="hidden sm:flex flex-col">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold text-[var(--text)]">{user.name}</span>
                        <motion.span
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4, ...transitions.spring }}
                            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--text)]/10 text-[var(--text-muted)]"
                        >
                            {user.role}
                        </motion.span>
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">
                        {user.subtitle}
                    </span>
                </div>
            </motion.div>

            {/* Center: search */}
            <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.35 }}
                className="hidden md:flex flex-1 max-w-md mx-8"
            >
                <motion.div
                    className="relative w-full"
                    animate={{
                        scale: searchFocused ? 1.02 : 1,
                        boxShadow: searchFocused
                            ? "0 0 0 3px rgba(0, 183, 199, 0.15), 0 4px 16px rgba(0, 0, 0, 0.08)"
                            : "0 0 0 0 rgba(0, 183, 199, 0)",
                    }}
                    transition={transitions.fast}
                    style={{ borderRadius: "9999px" }}
                >
                    <motion.div
                        animate={{
                            x: searchFocused ? 2 : 0,
                            color: searchFocused ? "var(--accent)" : "var(--text-muted)",
                        }}
                        transition={transitions.fast}
                        className="absolute left-3 top-1/2 -translate-y-1/2"
                    >
                        <Search className="h-4 w-4" />
                    </motion.div>
                    <input
                        type="text"
                        placeholder={searchPlaceholder}
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setSearchFocused(false)}
                        className="w-full h-10 pl-10 pr-4 rounded-full border border-[var(--border)] bg-[var(--card-bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] outline-none transition-all focus:border-[var(--accent)]/40"
                    />
                </motion.div>
            </motion.div>

            {/* Right: actions */}
            <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.35 }}
                className="flex items-center gap-2"
            >
                <motion.button
                    whileHover={{ scale: 1.04, color: "var(--text)" }}
                    whileTap={{ scale: 0.95 }}
                    transition={transitions.fast}
                    className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors"
                >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    Edit Layout
                </motion.button>

                <motion.button
                    whileHover={{
                        scale: 1.1,
                        backgroundColor: "var(--card-bg)",
                    }}
                    whileTap={{ scale: 0.9 }}
                    transition={transitions.spring}
                    className="p-2 rounded-full transition-colors relative"
                >
                    <Bell className="h-[18px] w-[18px] text-[var(--text-muted)]" />
                    <motion.span
                        initial={notifBadge.initial}
                        animate={notifBadge.animate}
                        className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border border-[var(--bg)]"
                    />
                </motion.button>

                <motion.button
                    whileHover={{
                        scale: 1.1,
                        backgroundColor: "var(--card-bg)",
                        rotate: 15,
                    }}
                    whileTap={{ scale: 0.9 }}
                    transition={transitions.spring}
                    className="p-2 rounded-full transition-colors"
                >
                    <HelpCircle className="h-[18px] w-[18px] text-[var(--text-muted)]" />
                </motion.button>

                {mounted && (
                    <motion.button
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        whileHover={{
                            scale: 1.05,
                            backgroundColor: "var(--card-bg)",
                        }}
                        whileTap={{ scale: 0.92 }}
                        transition={transitions.fast}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] text-xs font-medium text-[var(--text-muted)] overflow-hidden"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            {theme === "dark" ? (
                                <motion.span
                                    key="dark"
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    exit={{ scale: 0, rotate: 180 }}
                                    transition={transitions.spring}
                                    className="flex items-center gap-1.5"
                                >
                                    <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />
                                    Dark
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="light"
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    exit={{ scale: 0, rotate: 180 }}
                                    transition={transitions.spring}
                                    className="flex items-center gap-1.5"
                                >
                                    <Sun className="h-3.5 w-3.5 text-[var(--accent)]" />
                                    Light
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.button>
                )}
            </motion.div>
        </motion.header>
    )
}

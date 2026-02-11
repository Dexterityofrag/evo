"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import {
    LayoutGrid,
    Mic,
    MessageSquare,
    Link2,
    FileText,
    Mail,
    Settings,
    type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { transitions } from "@/lib/motion/variants"

// ── Types ────────────────────────────────────────────────────

export interface NavItem {
    icon: LucideIcon
    label: string
    href: string
}

const defaultNavItems: NavItem[] = [
    { icon: LayoutGrid, label: "Dashboard", href: "/" },
    { icon: Mic, label: "Evo Coach", href: "/coach" },
    { icon: MessageSquare, label: "Evo Chat", href: "/chat" },
    { icon: Link2, label: "Resources", href: "/resources" },
    { icon: FileText, label: "Documents", href: "/documents" },
    { icon: Mail, label: "Messages", href: "/messages" },
]

const defaultMobileItems: NavItem[] = [
    { icon: LayoutGrid, label: "Home", href: "/" },
    { icon: Mic, label: "Coach", href: "/coach" },
    { icon: MessageSquare, label: "Chat", href: "/chat" },
    { icon: Link2, label: "Resources", href: "/resources" },
    { icon: FileText, label: "Library", href: "/documents" },
]

// ── Desktop Sidebar ──────────────────────────────────────────

interface SidebarProps {
    items?: NavItem[]
}

export function Sidebar({ items = defaultNavItems }: SidebarProps) {
    const pathname = usePathname()

    return (
        <motion.aside
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="hidden md:flex flex-col items-center absolute left-0 top-0 bottom-0 w-[66px] z-40 py-5 gap-2"
        >
            {/* Logo */}
            <Link href="/" className="mb-4 flex items-center justify-center">
                <motion.div
                    whileHover={{ scale: 1.08, rotate: 6 }}
                    whileTap={{ scale: 0.92 }}
                    transition={transitions.spring}
                    className="w-10 h-10 rounded-xl bg-[var(--accent)] flex items-center justify-center"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="3" width="7" height="7" rx="1" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                </motion.div>
            </Link>

            {/* Main nav */}
            <nav className="flex-1 flex flex-col items-center gap-1 w-full px-2">
                {items.map((item, i) => {
                    const isActive = pathname === item.href
                    return (
                        <motion.div
                            key={item.href}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.04, duration: 0.3 }}
                        >
                            <Link
                                href={item.href}
                                title={item.label}
                                className={cn(
                                    "evo-sidebar-icon relative w-11 h-11 flex items-center justify-center rounded-xl",
                                    isActive
                                        ? "bg-[var(--accent)] text-white"
                                        : "text-[var(--outer-text-muted)] hover:text-[var(--outer-text)] hover:bg-[var(--outer-hover)]"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute inset-0 rounded-xl bg-[var(--accent)]"
                                        transition={transitions.spring}
                                    />
                                )}
                                <motion.div
                                    whileHover={isActive ? {} : { scale: 1.15, rotate: 6 }}
                                    whileTap={{ scale: 0.85 }}
                                    transition={transitions.spring}
                                    className="relative z-10"
                                >
                                    <item.icon className="h-5 w-5" />
                                </motion.div>
                            </Link>
                        </motion.div>
                    )
                })}
            </nav>

            {/* Settings at bottom */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <Link
                    href="/settings"
                    title="Settings"
                    className="evo-sidebar-icon w-11 h-11 flex items-center justify-center rounded-xl text-[var(--outer-text-muted)] hover:text-[var(--outer-text)] hover:bg-[var(--outer-hover)]"
                >
                    <motion.div
                        whileHover={{ rotate: 90, scale: 1.1 }}
                        whileTap={{ scale: 0.85 }}
                        transition={transitions.spring}
                    >
                        <Settings className="h-5 w-5" />
                    </motion.div>
                </Link>
            </motion.div>
        </motion.aside>
    )
}

// ── Mobile Bottom Nav ────────────────────────────────────────

interface MobileBottomNavProps {
    items?: NavItem[]
}

export function MobileBottomNav({ items = defaultMobileItems }: MobileBottomNavProps) {
    const pathname = usePathname()

    return (
        <motion.nav
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around h-16 border-t bg-[var(--outer-bg)] border-[var(--border)] px-2 safe-bottom"
        >
            {items.map((item) => {
                const isActive = pathname === item.href
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex flex-col items-center justify-center gap-0.5 w-14 h-14 rounded-xl transition-colors",
                            isActive
                                ? "text-[var(--accent)]"
                                : "text-[var(--outer-text-muted)]"
                        )}
                    >
                        <motion.div
                            whileTap={{ scale: 0.8 }}
                            transition={transitions.spring}
                        >
                            <item.icon className="h-5 w-5" />
                        </motion.div>
                    </Link>
                )
            })}
        </motion.nav>
    )
}

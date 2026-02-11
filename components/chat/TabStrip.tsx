"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Home, MessageSquare, Plus, X } from "lucide-react"
import { useTabs } from "@/contexts/TabsContext"
import { cn } from "@/lib/utils"

// ── TabStrip ─────────────────────────────────────────────────
// Renders in the dark outer frame, above the inner rounded panel.
// Layout: [Evo brand] [Home icon] [Tab pills…] [+ button]

export function TabStrip() {
    const { state, activeTab, setActive, createTab, closeTab } = useTabs()

    return (
        <div
            className="
                hidden md:flex items-center gap-1.5
                absolute top-0 left-[66px] right-[20px] h-[48px]
                px-3 z-30
            "
        >
            {/* ── Evo brand icon ── */}
            <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center flex-shrink-0 mr-1">
                <svg
                    width="16" height="16" viewBox="0 0 24 24"
                    fill="none" stroke="white" strokeWidth="2.5"
                    strokeLinecap="round" strokeLinejoin="round"
                >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                </svg>
            </div>

            {/* ── Tab pills ── */}
            <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar">
                {state.tabs.map((tab) => {
                    const isActive = tab.id === activeTab.id
                    const isClosable = tab.type === "chat"

                    return (
                        <TabPill
                            key={tab.id}
                            label={tab.title}
                            icon={getTabIcon(tab.type)}
                            isActive={isActive}
                            isClosable={isClosable}
                            onClick={() => setActive(tab.id)}
                            onClose={() => closeTab(tab.id)}
                        />
                    )
                })}
            </div>

            {/* ── New tab button ── */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={createTab}
                className="
                    flex-shrink-0 w-7 h-7 rounded-full
                    flex items-center justify-center
                    text-[var(--accent)] hover:bg-[var(--outer-hover)]
                    transition-colors
                "
                aria-label="New tab"
            >
                <Plus className="w-4 h-4" strokeWidth={2.5} />
            </motion.button>
        </div>
    )
}

// ── MobileTabStrip ───────────────────────────────────────────
// Simplified strip for mobile: horizontal scrollable pills

export function MobileTabStrip() {
    const { state, activeTab, setActive, createTab, closeTab } = useTabs()

    return (
        <div className="flex md:hidden items-center gap-1 px-4 py-2 overflow-x-auto hide-scrollbar">
            {state.tabs.map((tab) => {
                const isActive = tab.id === activeTab.id
                const isClosable = tab.type === "chat"

                return (
                    <TabPill
                        key={tab.id}
                        label={tab.title}
                        icon={getTabIcon(tab.type)}
                        isActive={isActive}
                        isClosable={isClosable}
                        onClick={() => setActive(tab.id)}
                        onClose={() => closeTab(tab.id)}
                        compact
                    />
                )
            })}

            <button
                onClick={createTab}
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[var(--accent)]"
                aria-label="New tab"
            >
                <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
            </button>
        </div>
    )
}

// ── TabPill ──────────────────────────────────────────────────

interface TabPillProps {
    label: string
    icon: React.ReactNode
    isActive: boolean
    isClosable: boolean
    onClick: () => void
    onClose: () => void
    compact?: boolean
}

function TabPill({
    label,
    icon,
    isActive,
    isClosable,
    onClick,
    onClose,
    compact,
}: TabPillProps) {
    const [hovered, setHovered] = React.useState(false)

    return (
        <motion.button
            layout
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={onClick}
            className={cn(
                "relative flex items-center gap-1.5 rounded-full flex-shrink-0 transition-all duration-200",
                compact ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-[13px]",
                isActive
                    ? "bg-[var(--accent)] text-white shadow-[0_0_12px_rgba(0,183,199,0.35)]"
                    : "text-[var(--outer-text-muted)] hover:text-[var(--outer-text)] hover:bg-[var(--outer-hover)]"
            )}
        >
            {/* Tab icon */}
            <span className="flex-shrink-0 opacity-80">{icon}</span>

            {/* Tab label */}
            <span className="font-medium whitespace-nowrap max-w-[140px] truncate">
                {label}
            </span>

            {/* Close button — visible on hover for closable tabs */}
            {isClosable && (
                <AnimatePresence>
                    {(hovered || isActive) && (
                        <motion.span
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.15 }}
                            onClick={(e) => {
                                e.stopPropagation()
                                onClose()
                            }}
                            className={cn(
                                "flex-shrink-0 rounded-full p-0.5 transition-colors",
                                isActive
                                    ? "hover:bg-white/20"
                                    : "hover:bg-[var(--outer-hover)]"
                            )}
                        >
                            <X className="w-3 h-3" />
                        </motion.span>
                    )}
                </AnimatePresence>
            )}
        </motion.button>
    )
}

// ── Helpers ──────────────────────────────────────────────────

function getTabIcon(type: "home" | "chat") {
    const size = "w-3.5 h-3.5"
    switch (type) {
        case "home":
            return <Home className={size} />
        case "chat":
            return <MessageSquare className={size} />
    }
}

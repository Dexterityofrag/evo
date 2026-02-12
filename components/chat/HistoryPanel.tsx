"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, MessageSquare, FileText } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Tab } from "@/contexts/TabsContext"
import {
    groupTabsByRecency,
    filterTabsByQuery,
    type GroupedHistory,
} from "@/utils/historyGrouping"

// ── HistoryPanel ─────────────────────────────────────────────
// Collapsible drawer anchored under the HistoryFab.
// Shows search + grouped chat history from TabsContext.

interface HistoryPanelProps {
    isOpen: boolean
    onClose: () => void
    tabs: Tab[]
    activeTabId: string
    onSelectTab: (tabId: string) => void
}

export function HistoryPanel({
    isOpen,
    onClose,
    tabs,
    activeTabId,
    onSelectTab,
}: HistoryPanelProps) {
    const [query, setQuery] = React.useState("")
    const panelRef = React.useRef<HTMLDivElement>(null)

    // ── Outside click ──
    React.useEffect(() => {
        if (!isOpen) return
        function handleClick(e: MouseEvent) {
            if (
                panelRef.current &&
                !panelRef.current.contains(e.target as Node) &&
                !(e.target as HTMLElement).closest("[data-history-fab]")
            ) {
                onClose()
            }
        }
        // Delay listener to avoid the toggle click closing immediately
        const id = setTimeout(() => {
            document.addEventListener("mousedown", handleClick)
        }, 10)
        return () => {
            clearTimeout(id)
            document.removeEventListener("mousedown", handleClick)
        }
    }, [isOpen, onClose])

    // ── Escape key ──
    React.useEffect(() => {
        if (!isOpen) return
        function handleKey(e: KeyboardEvent) {
            if (e.key === "Escape") onClose()
        }
        document.addEventListener("keydown", handleKey)
        return () => document.removeEventListener("keydown", handleKey)
    }, [isOpen, onClose])

    // Reset search when panel closes
    React.useEffect(() => {
        if (!isOpen) setQuery("")
    }, [isOpen])

    // ── Filter + group ──
    const filtered = filterTabsByQuery(tabs, query)
    const groups: GroupedHistory[] = groupTabsByRecency(filtered)
    const hasResults = groups.length > 0

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Mobile backdrop */}
                    <motion.div
                        className="md:hidden fixed inset-0 z-30"
                        style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Panel */}
                    <motion.div
                        ref={panelRef}
                        className={cn(
                            "z-40 flex flex-col overflow-hidden",
                            // Mobile: left drawer
                            "fixed top-0 left-0 bottom-0 w-[70%] max-w-[320px]",
                            // Desktop: floating panel near FAB
                            "md:absolute md:top-[78px] md:left-[18px]",
                            "md:w-[300px] md:max-h-[70vh] md:bottom-auto md:right-auto",
                            "md:rounded-[20px]"
                        )}
                        style={{
                            backgroundColor: "var(--card-bg)",
                            border: "1px solid var(--border)",
                            boxShadow: "var(--shadow-card)",
                        }}
                        initial={{ opacity: 0, x: -12, scale: 0.98 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -12, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                        {/* ── Search input ── */}
                        <div className="p-3 pb-0">
                            <div
                                className="flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-colors"
                                style={{
                                    backgroundColor: "var(--bg)",
                                    borderColor: "var(--border)",
                                }}
                            >
                                <Search className="w-4 h-4 flex-shrink-0 text-[var(--text-muted)]" />
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search history..."
                                    className="flex-1 bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] outline-none"
                                    autoFocus
                                />
                            </div>
                        </div>

                        {/* ── Grouped list ── */}
                        <div className="flex-1 overflow-y-auto evo-scroll p-3 pt-2">
                            {hasResults ? (
                                groups.map((group) => (
                                    <div key={group.label} className="mb-3 last:mb-0">
                                        {/* Section label */}
                                        <p className="text-[10px] font-semibold tracking-wider uppercase text-[var(--text-muted)] mb-1.5 px-1">
                                            {group.label}
                                        </p>
                                        {/* Items */}
                                        {group.items.map((tab) => (
                                            <HistoryRow
                                                key={tab.id}
                                                tab={tab}
                                                isActive={tab.id === activeTabId}
                                                onClick={() => {
                                                    onSelectTab(tab.id)
                                                    onClose()
                                                }}
                                            />
                                        ))}
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-[var(--text-muted)] text-center py-8">
                                    {query ? "No matches found" : "No chat history yet"}
                                </p>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}

// ── HistoryRow ───────────────────────────────────────────────

interface HistoryRowProps {
    tab: Tab
    isActive: boolean
    onClick: () => void
}

function HistoryRow({ tab, isActive, onClick }: HistoryRowProps) {
    const Icon = tab.title.toLowerCase().includes("feedback") ? FileText : MessageSquare

    return (
        <button
            onClick={onClick}
            className={cn(
                "w-full flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-left transition-colors duration-150",
                isActive
                    ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                    : "text-[var(--text)] hover:bg-[var(--border)]/40"
            )}
        >
            <Icon
                className={cn(
                    "w-4 h-4 flex-shrink-0",
                    isActive ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
                )}
            />
            <span className="text-sm font-medium truncate">
                {tab.title}
            </span>
        </button>
    )
}

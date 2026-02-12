"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { LayoutGrid } from "lucide-react"
import { cn } from "@/lib/utils"

// ── HistoryFab ───────────────────────────────────────────────
// Floating action button pinned to top-left of the inner chat container.
// Toggles the history panel. Shows a cyan glow ring when active.

interface HistoryFabProps {
    isOpen: boolean
    onToggle: () => void
}

export function HistoryFab({ isOpen, onToggle }: HistoryFabProps) {
    return (
        <div className="absolute top-[18px] left-[18px] z-20" data-history-fab>
            {/* Glow ring — visible when panel is open */}
            <motion.div
                className="absolute inset-0 m-auto rounded-full pointer-events-none"
                style={{
                    width: 86,
                    height: 86,
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    background: "var(--accent)",
                    filter: "blur(22px)",
                }}
                initial={false}
                animate={{
                    opacity: isOpen ? 0.4 : 0,
                    scale: isOpen ? 1 : 0.7,
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            />

            {/* FAB button */}
            <motion.button
                onClick={onToggle}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                    "relative z-10 w-[52px] h-[52px] rounded-full",
                    "flex items-center justify-center",
                    "border transition-all duration-200",
                    "hover:brightness-105",
                    isOpen
                        ? "border-[var(--accent)] shadow-[0_0_0_2px_rgba(0,183,199,0.25)]"
                        : "border-[var(--border)]"
                )}
                style={{
                    backgroundColor: "var(--card-bg)",
                    boxShadow: isOpen
                        ? "0 4px 20px rgba(0,183,199,0.2), 0 2px 8px rgba(0,0,0,0.08)"
                        : "var(--shadow-card)",
                }}
                aria-label={isOpen ? "Close history" : "Open history"}
            >
                <LayoutGrid
                    className={cn(
                        "w-5 h-5 transition-colors duration-200",
                        isOpen ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
                    )}
                />
            </motion.button>
        </div>
    )
}

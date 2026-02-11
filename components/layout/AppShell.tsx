"use client"

import * as React from "react"
import { useIsMobile } from "@/hooks/use-mobile"
import { Sidebar, MobileBottomNav } from "./Sidebar"
import { Topbar } from "./Topbar"

// ── Sidebar context ──────────────────────────────────────────

interface SidebarContextProps {
    isOpen: boolean
    toggle: () => void
    isMobile: boolean
    state: "expanded" | "collapsed"
}

const SidebarContext = React.createContext<SidebarContextProps | undefined>(
    undefined
)

export function useSidebar() {
    const context = React.useContext(SidebarContext)
    if (!context) {
        throw new Error("useSidebar must be used within an AppShell")
    }
    return context
}

// ── AppShell ─────────────────────────────────────────────────

interface AppShellProps {
    children: React.ReactNode
    defaultOpen?: boolean
}

/**
 * AppShell — the root layout container.
 *
 * Provides sidebar context, renders:
 * - Outer viewport frame (--outer-bg)
 * - Desktop Sidebar (66 px left gutter)
 * - Inner rounded content frame (--bg)
 *   - Topbar
 *   - Scrollable <main>
 * - Mobile bottom nav
 */
export function AppShell({ children, defaultOpen = true }: AppShellProps) {
    const isMobile = useIsMobile()
    const [isOpen, setIsOpen] = React.useState(defaultOpen)

    React.useEffect(() => {
        setIsOpen(!isMobile)
    }, [isMobile])

    const toggle = React.useCallback(() => {
        setIsOpen((prev) => !prev)
    }, [])

    const state = isOpen ? "expanded" : "collapsed"

    return (
        <SidebarContext.Provider value={{ isOpen, toggle, isMobile, state }}>
            {/* Outer viewport frame */}
            <div
                className="fixed inset-0 overflow-hidden"
                style={{ backgroundColor: "var(--outer-bg)" }}
            >
                {/* Desktop sidebar */}
                <Sidebar />

                {/* Inner rounded content frame */}
                <div
                    className="
                        absolute inset-0
                        md:top-[20px]  md:right-[20px]
                        md:bottom-[20px] md:left-[66px]
                        md:rounded-[32px]
                        md:border md:border-[var(--border)]
                        overflow-hidden flex flex-col
                    "
                    style={{
                        backgroundColor: "var(--bg)",
                        boxShadow:
                            "0 0 0 1px var(--border), 0 8px 32px rgba(0,183,199,0.08), 0 2px 8px rgba(0,0,0,0.06)",
                    }}
                >
                    <Topbar />
                    <main className="flex-1 overflow-y-auto overflow-x-hidden evo-scroll p-4 md:p-6 lg:p-8 pb-20 md:pb-8">
                        <div className="max-w-[1280px] mx-auto w-full">
                            {children}
                        </div>
                    </main>
                </div>

                {/* Mobile bottom nav */}
                <MobileBottomNav />
            </div>
        </SidebarContext.Provider>
    )
}

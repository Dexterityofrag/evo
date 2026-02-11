"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { useIsMobile } from "@/hooks/use-mobile"
import { Sidebar, MobileBottomNav } from "./Sidebar"
import { Topbar } from "./Topbar"
import { TabStrip, MobileTabStrip } from "@/components/chat/TabStrip"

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

export function AppShell({ children, defaultOpen = true }: AppShellProps) {
    const isMobile = useIsMobile()
    const pathname = usePathname()
    const [isOpen, setIsOpen] = React.useState(defaultOpen)

    // Chat routes: hide TopBar, show TabStrip, adjust inner panel
    const isChat = pathname?.startsWith("/chat")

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

                {/* Desktop tab strip — sits in the outer dark area above inner panel */}
                {isChat && <TabStrip />}

                {/* Inner rounded content frame */}
                <div
                    className={`
                        absolute
                        ${isChat ? "top-12" : "top-16"} right-4 bottom-16 left-4
                        rounded-[44px]
                        border border-[var(--border)]
                        ${isChat ? "md:top-[52px]" : "md:top-[20px]"} md:right-[20px]
                        md:bottom-[20px] md:left-[66px]
                        md:rounded-[32px]
                        overflow-hidden flex flex-col
                    `}
                    style={{
                        backgroundColor: "var(--bg)",
                        boxShadow:
                            "0 0 0 1px var(--border), 0 8px 32px rgba(0,183,199,0.08), 0 2px 8px rgba(0,0,0,0.06)",
                    }}
                >
                    {/* Topbar — desktop only; hidden on /chat routes */}
                    {!isChat && (
                        <div className="hidden md:block">
                            <Topbar />
                        </div>
                    )}

                    {/* Mobile tab strip — sits inside inner panel on /chat */}
                    {isChat && <MobileTabStrip />}

                    <main className={`flex-1 overflow-y-auto overflow-x-hidden evo-scroll ${isChat ? "p-0" : "p-4 md:p-6 lg:p-8 pb-8"}`}>
                        <div className={isChat ? "w-full h-full" : "max-w-[1280px] mx-auto w-full"}>
                            {children}
                        </div>
                    </main>
                </div>

                {/* Mobile bottom nav — sits on outer bg */}
                <MobileBottomNav />
            </div>
        </SidebarContext.Provider>
    )
}

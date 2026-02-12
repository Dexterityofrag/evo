"use client"

import * as React from "react"
import { GreetingHero } from "./GreetingHero"
import { QuickActions } from "./QuickActions"
import { MessageList } from "./MessageList"
import { ReportCard } from "./ReportCard"
import { Composer } from "./Composer"
import { HistoryFab } from "./HistoryFab"
import { HistoryPanel } from "./HistoryPanel"
import { useTabs, type ChatMessage } from "@/contexts/TabsContext"

// ── ChatView ─────────────────────────────────────────────────
// Main chat orchestrator. Reads/writes from the active tab
// via TabsContext. Shows greeting when tab has no messages.

export function ChatView() {
    const { state, activeTab, addMessage, setActive } = useTabs()

    const messages = activeTab.messages
    const isEmpty = messages.length === 0

    // Track "generating" state locally (UI-only, per render)
    const [generating, setGenerating] = React.useState(false)
    const [showReport, setShowReport] = React.useState(false)

    // History panel state
    const [historyOpen, setHistoryOpen] = React.useState(false)

    // Reset generation state when switching tabs
    React.useEffect(() => {
        setGenerating(false)
        setShowReport(false)
    }, [activeTab.id])

    // Check if the last assistant message indicates a report is ready
    const hasReportMessage = messages.some(
        (m) => m.role === "assistant" && m.content.includes("roleplay feedback report")
    )

    // ── Quick action handler ──
    const handleAction = React.useCallback(
        (actionId: string) => {
            if (actionId === "generate-report") {
                setGenerating(true)

                // Add generating assistant message
                addMessage(activeTab.id, {
                    id: `gen-${Date.now()}`,
                    role: "assistant",
                    content: "Generating your roleplay feedback report…",
                    ts: Date.now(),
                })

                // After delay, show report card
                setTimeout(() => {
                    setGenerating(false)
                    setShowReport(true)
                }, 1500)
            }
        },
        [activeTab.id, addMessage]
    )

    // ── User message handler ──
    const handleSend = React.useCallback(
        (text: string) => {
            addMessage(activeTab.id, {
                id: `user-${Date.now()}`,
                role: "user",
                content: text,
                ts: Date.now(),
            })
        },
        [activeTab.id, addMessage]
    )

    // Convert tab messages to the format MessageList expects
    const displayMessages = messages.map((m) => ({
        id: m.id,
        role: m.role,
        content: m.content,
    }))

    return (
        <div className="relative flex flex-col h-full">
            {/* ── History FAB + Panel ── */}
            <HistoryFab
                isOpen={historyOpen}
                onToggle={() => setHistoryOpen((v) => !v)}
            />
            <HistoryPanel
                isOpen={historyOpen}
                onClose={() => setHistoryOpen(false)}
                tabs={state.tabs}
                activeTabId={state.activeTabId}
                onSelectTab={(tabId) => {
                    setActive(tabId)
                    setHistoryOpen(false)
                }}
            />

            {/* ── Scrollable content area ── */}
            <div className="flex-1 flex flex-col min-h-0 overflow-y-auto evo-scroll">
                {isEmpty ? (
                    /* Greeting hero — vertically centered */
                    <div className="flex-1 flex items-center justify-center w-full px-4 md:px-12 lg:px-16">
                        <GreetingHero />
                    </div>
                ) : (
                    /* Message list + optional report card */
                    <div className="flex-1 w-full pt-6 px-4 md:px-12 lg:px-16 flex flex-col gap-3">
                        <MessageList messages={displayMessages} />
                        {(showReport || hasReportMessage) && (
                            <ReportCard
                                onQuickOverview={() => {
                                    /* TODO: wire to backend */
                                }}
                                onSectionBySection={() => {
                                    /* TODO: wire to backend */
                                }}
                            />
                        )}
                    </div>
                )}
            </div>

            {/* ── Bottom pinned: Quick Actions + Composer ── */}
            <div className="flex-shrink-0 w-full pb-3 md:pb-5 pt-3 px-4 md:px-12 lg:px-16 flex flex-col gap-3">
                {isEmpty && <QuickActions onAction={handleAction} />}
                <Composer onSend={handleSend} />
            </div>
        </div>
    )
}

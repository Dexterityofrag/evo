"use client"

import * as React from "react"
import { Sparkles } from "lucide-react"

export interface QuickAction {
    id: string
    label: string
    variant: "solid" | "dashed"
    icon?: React.ReactNode
}

const defaultActions: QuickAction[] = [
    {
        id: "generate-report",
        label: "Generate report",
        variant: "solid",
        icon: <Sparkles className="h-3.5 w-3.5" />,
    },
    {
        id: "practice-conversation",
        label: "Practice a tough conversation",
        variant: "dashed",
    },
    {
        id: "improve-tone",
        label: "Improve my tone and clarity",
        variant: "dashed",
    },
]

interface QuickActionsProps {
    actions?: QuickAction[]
    onAction?: (actionId: string) => void
}

export function QuickActions({
    actions = defaultActions,
    onAction,
}: QuickActionsProps) {
    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-2 md:gap-3 px-1">
            {actions.map((action) => (
                <button
                    key={action.id}
                    onClick={() => onAction?.(action.id)}
                    className={
                        action.variant === "solid"
                            ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-[var(--accent)] text-white whitespace-nowrap transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                            : "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border border-dashed border-[var(--accent)]/50 text-[var(--text)] whitespace-nowrap transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                    }
                >
                    {action.icon}
                    {action.label}
                </button>
            ))}
        </div>
    )
}

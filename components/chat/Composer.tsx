"use client"

import * as React from "react"
import { Plus, Mic, Send } from "lucide-react"

interface ComposerProps {
    onSend?: (message: string) => void
    placeholder?: string
}

export function Composer({
    onSend,
    placeholder = "Type a message...",
}: ComposerProps) {
    const [value, setValue] = React.useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const trimmed = value.trim()
        if (!trimmed) return
        onSend?.(trimmed)
        setValue("")
    }

    return (
        <form onSubmit={handleSubmit} className="w-full px-1">
            <div className="flex items-center gap-2 h-12 md:h-14 rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-3 md:px-4">
                {/* Plus / attach button */}
                <button
                    type="button"
                    aria-label="Attach"
                    className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full text-[var(--text-muted)] hover:text-[var(--text)] transition-colors focus:outline-none"
                >
                    <Plus className="h-5 w-5" />
                </button>

                {/* Input */}
                <input
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder={placeholder}
                    className="flex-1 min-w-0 bg-transparent text-sm md:text-base text-[var(--text)] placeholder:text-[var(--text-muted)] outline-none"
                />

                {/* Mic button */}
                <button
                    type="button"
                    aria-label="Voice input"
                    className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full text-[var(--text-muted)] hover:text-[var(--text)] transition-colors focus:outline-none"
                >
                    <Mic className="h-4.5 w-4.5" />
                </button>

                {/* Send button */}
                <button
                    type="submit"
                    aria-label="Send message"
                    className="flex-shrink-0 flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full bg-[var(--accent)] text-white hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                >
                    <Send className="h-4 w-4" />
                </button>
            </div>
        </form>
    )
}

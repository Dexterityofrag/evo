"use client"

import * as React from "react"

export interface ChatMessage {
    id: string
    role: "assistant" | "user"
    content: string
}

interface MessageBubbleProps {
    message: ChatMessage
}

export function MessageBubble({ message }: MessageBubbleProps) {
    const isUser = message.role === "user"

    return (
        <div
            className={`flex ${isUser ? "justify-end" : "justify-start"}`}
        >
            <div
                className={`
                    max-w-[85%] md:max-w-[520px] px-4 py-3 rounded-2xl text-sm leading-relaxed
                    ${isUser
                        ? "bg-[var(--accent)] text-white rounded-br-md"
                        : "bg-[var(--card-bg)] text-[var(--text)] border border-[var(--border)] rounded-bl-md"
                    }
                `}
            >
                {message.content}
            </div>
        </div>
    )
}

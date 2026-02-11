"use client"

import * as React from "react"
import { MessageBubble, type ChatMessage } from "./MessageBubble"

interface MessageListProps {
    messages: ChatMessage[]
}

export function MessageList({ messages }: MessageListProps) {
    const bottomRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages.length])

    if (messages.length === 0) return null

    return (
        <div className="flex flex-col gap-3 w-full overflow-y-auto evo-scroll px-1">
            {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
            ))}
            <div ref={bottomRef} />
        </div>
    )
}

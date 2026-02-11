"use client"

import * as React from "react"

interface GreetingHeroProps {
    userName?: string
}

export function GreetingHero({ userName = "Lucas" }: GreetingHeroProps) {
    const hour = new Date().getHours()
    const greeting =
        hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"

    return (
        <div className="flex flex-col items-center text-center px-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--text)]">
                {greeting},{" "}
                <span className="text-[var(--accent)]">{userName}</span>
            </h1>
            <p className="mt-2 text-sm md:text-base text-[var(--text-muted)]">
                How can I{" "}
                <span className="text-[var(--accent)]">help</span>{" "}
                you today?
            </p>
        </div>
    )
}

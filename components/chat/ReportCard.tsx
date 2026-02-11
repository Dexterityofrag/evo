"use client"

import * as React from "react"
import { FileText } from "lucide-react"

interface ReportCardProps {
    title?: string
    subtitle?: string
    onQuickOverview?: () => void
    onSectionBySection?: () => void
}

export function ReportCard({
    title = "Report ready",
    subtitle = "Roleplay Feedback",
    onQuickOverview,
    onSectionBySection,
}: ReportCardProps) {
    return (
        <div className="flex justify-start">
            <div className="max-w-[85%] md:max-w-[520px] rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4 md:p-5 shadow-[var(--shadow-card)]">
                {/* Header */}
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/15 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-5 w-5 text-[var(--accent)]" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-sm text-[var(--text)]">
                            {title}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)]">
                            {subtitle}
                        </p>
                    </div>
                </div>

                {/* CTA chips */}
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={onQuickOverview}
                        className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                    >
                        Quick overview
                    </button>
                    <button
                        onClick={onSectionBySection}
                        className="px-3.5 py-1.5 rounded-full text-xs font-semibold border border-dashed border-[var(--accent)]/50 text-[var(--text)] hover:border-[var(--accent)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                    >
                        Section by section
                    </button>
                </div>
            </div>
        </div>
    )
}

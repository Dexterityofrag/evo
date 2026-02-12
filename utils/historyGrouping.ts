import type { Tab } from "@/contexts/TabsContext"

// ── Group labels ─────────────────────────────────────────────

export type HistoryGroup = "TODAY" | "YESTERDAY" | "7 DAYS AGO" | "OLDER"

export interface GroupedHistory {
    label: HistoryGroup
    items: Tab[]
}

// ── Helpers ──────────────────────────────────────────────────

function startOfDay(date: Date): number {
    const d = new Date(date)
    d.setHours(0, 0, 0, 0)
    return d.getTime()
}

// ── Grouping ─────────────────────────────────────────────────

export function groupTabsByRecency(tabs: Tab[]): GroupedHistory[] {
    const now = new Date()
    const todayStart = startOfDay(now)
    const yesterdayStart = todayStart - 86_400_000
    const sevenDaysStart = todayStart - 7 * 86_400_000

    const groups: Record<HistoryGroup, Tab[]> = {
        TODAY: [],
        YESTERDAY: [],
        "7 DAYS AGO": [],
        OLDER: [],
    }

    // Sort tabs by lastUsedAt descending
    const sorted = [...tabs]
        .filter((t) => t.type === "chat") // Only show chat tabs in history
        .sort((a, b) => (b.lastUsedAt || b.createdAt) - (a.lastUsedAt || a.createdAt))

    for (const tab of sorted) {
        const ts = tab.lastUsedAt || tab.createdAt || 0

        if (ts >= todayStart) {
            groups.TODAY.push(tab)
        } else if (ts >= yesterdayStart) {
            groups.YESTERDAY.push(tab)
        } else if (ts >= sevenDaysStart) {
            groups["7 DAYS AGO"].push(tab)
        } else {
            groups.OLDER.push(tab)
        }
    }

    // Only return non-empty groups
    const order: HistoryGroup[] = ["TODAY", "YESTERDAY", "7 DAYS AGO", "OLDER"]
    return order
        .filter((label) => groups[label].length > 0)
        .map((label) => ({ label, items: groups[label] }))
}

// ── Search filter ────────────────────────────────────────────

export function filterTabsByQuery(tabs: Tab[], query: string): Tab[] {
    if (!query.trim()) return tabs
    const q = query.toLowerCase()
    return tabs.filter((t) => t.title.toLowerCase().includes(q))
}

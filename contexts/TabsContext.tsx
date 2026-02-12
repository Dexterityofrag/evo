"use client"

import * as React from "react"

// ── Types ────────────────────────────────────────────────────

export interface ChatMessage {
    id: string
    role: "user" | "assistant"
    content: string
    ts: number
}

export interface Tab {
    id: string
    type: "home" | "chat"
    title: string
    messages: ChatMessage[]
    createdAt: number
    lastUsedAt: number
}

export interface TabsState {
    tabs: Tab[]
    activeTabId: string
}

// ── Actions ──────────────────────────────────────────────────

type TabsAction =
    | { type: "SET_ACTIVE"; tabId: string }
    | { type: "ADD_TAB"; tab: Tab }
    | { type: "CLOSE_TAB"; tabId: string }
    | { type: "ADD_MESSAGE"; tabId: string; message: ChatMessage }
    | { type: "UPDATE_TITLE"; tabId: string; title: string }
    | { type: "HYDRATE"; state: TabsState }

// ── Defaults ─────────────────────────────────────────────────

const DEFAULT_TABS: Tab[] = [
    {
        id: "home",
        type: "home",
        title: "Home",
        messages: [],
        createdAt: 0,
        lastUsedAt: 0,
    },
]

const DEFAULT_STATE: TabsState = {
    tabs: DEFAULT_TABS,
    activeTabId: "home",
}

const STORAGE_KEY = "evo-chat-tabs"

// ── Reducer ──────────────────────────────────────────────────

function tabsReducer(state: TabsState, action: TabsAction): TabsState {
    switch (action.type) {
        case "SET_ACTIVE": {
            const tabs = state.tabs.map((tab) =>
                tab.id === action.tabId
                    ? { ...tab, lastUsedAt: Date.now() }
                    : tab
            )
            return { tabs, activeTabId: action.tabId }
        }

        case "ADD_TAB":
            return {
                tabs: [...state.tabs, action.tab],
                activeTabId: action.tab.id,
            }

        case "CLOSE_TAB": {
            const idx = state.tabs.findIndex((t) => t.id === action.tabId)
            if (idx === -1) return state

            const newTabs = state.tabs.filter((t) => t.id !== action.tabId)

            // If closing active tab, pick nearest left neighbor or Home
            let newActive = state.activeTabId
            if (state.activeTabId === action.tabId) {
                const leftNeighbor = newTabs[idx - 1] ?? newTabs[0]
                newActive = leftNeighbor?.id ?? "home"
            }

            return { tabs: newTabs, activeTabId: newActive }
        }

        case "ADD_MESSAGE": {
            const tabs = state.tabs.map((tab) => {
                if (tab.id !== action.tabId) return tab
                return {
                    ...tab,
                    messages: [...tab.messages, action.message],
                    lastUsedAt: Date.now(),
                }
            })
            return { ...state, tabs }
        }

        case "UPDATE_TITLE": {
            const tabs = state.tabs.map((tab) => {
                if (tab.id !== action.tabId) return tab
                return { ...tab, title: action.title }
            })
            return { ...state, tabs }
        }

        case "HYDRATE":
            return action.state

        default:
            return state
    }
}

// ── Context ──────────────────────────────────────────────────

interface TabsContextValue {
    state: TabsState
    dispatch: React.Dispatch<TabsAction>
    activeTab: Tab
    createTab: () => void
    closeTab: (tabId: string) => void
    setActive: (tabId: string) => void
    addMessage: (tabId: string, message: ChatMessage) => void
}

const TabsContext = React.createContext<TabsContextValue | undefined>(undefined)

// ── Provider ─────────────────────────────────────────────────

export function TabsProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = React.useReducer(tabsReducer, DEFAULT_STATE)
    const [hydrated, setHydrated] = React.useState(false)

    // Hydrate from localStorage on mount
    React.useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY)
            if (stored) {
                const parsed = JSON.parse(stored) as TabsState
                // Filter out any stale roleplay tabs from old sessions
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                parsed.tabs = parsed.tabs.filter((t: any) => t.type !== "roleplay")
                // Ensure Home tab always exists
                const hasHome = parsed.tabs.some((t: Tab) => t.id === "home")
                if (!hasHome) parsed.tabs.unshift(DEFAULT_TABS[0])
                dispatch({ type: "HYDRATE", state: parsed })
            }
        } catch {
            // Fallback to defaults on error
        }
        setHydrated(true)
    }, [])

    // Save to localStorage on every state change (after hydration)
    React.useEffect(() => {
        if (!hydrated) return
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
        } catch {
            // Storage full or unavailable — fail silently
        }
    }, [state, hydrated])

    // ── Helper actions ──

    const createTab = React.useCallback(() => {
        const id = `chat-${Date.now()}`
        const now = Date.now()
        const tab: Tab = {
            id,
            type: "chat",
            title: "New chat",
            messages: [],
            createdAt: now,
            lastUsedAt: now,
        }
        dispatch({ type: "ADD_TAB", tab })
    }, [])

    const closeTab = React.useCallback((tabId: string) => {
        dispatch({ type: "CLOSE_TAB", tabId })
    }, [])

    const setActive = React.useCallback((tabId: string) => {
        dispatch({ type: "SET_ACTIVE", tabId })
    }, [])

    const addMessage = React.useCallback(
        (tabId: string, message: ChatMessage) => {
            dispatch({ type: "ADD_MESSAGE", tabId, message })

            // Auto-rename tab on first user message
            const tab = state.tabs.find((t) => t.id === tabId)
            if (
                tab &&
                tab.type === "chat" &&
                tab.title === "New chat" &&
                message.role === "user"
            ) {
                const shortTitle =
                    message.content.length > 22
                        ? message.content.slice(0, 22).trim() + "…"
                        : message.content
                dispatch({ type: "UPDATE_TITLE", tabId, title: shortTitle })
            }
        },
        [state.tabs]
    )

    const activeTab =
        state.tabs.find((t) => t.id === state.activeTabId) ?? state.tabs[0]

    const value = React.useMemo(
        () => ({
            state,
            dispatch,
            activeTab,
            createTab,
            closeTab,
            setActive,
            addMessage,
        }),
        [state, activeTab, createTab, closeTab, setActive, addMessage]
    )

    // Don't render children until hydrated to avoid flicker
    if (!hydrated) return null

    return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>
}

// ── Hook ─────────────────────────────────────────────────────

export function useTabs() {
    const context = React.useContext(TabsContext)
    if (!context) {
        throw new Error("useTabs must be used within a TabsProvider")
    }
    return context
}

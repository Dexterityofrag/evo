"use client"

export function TokenPreview() {
    return (
        <div className="grid gap-4 p-8 border rounded-xl bg-panel">
            <h2 className="text-xl font-bold mb-4">Token Preview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                    <div className="h-16 w-full rounded-md bg-bg border border-border flex items-center justify-center">bg</div>
                    <p className="text-xs text-muted">var(--bg)</p>
                </div>
                <div className="space-y-2">
                    <div className="h-16 w-full rounded-md bg-panel border border-border flex items-center justify-center">panel</div>
                    <p className="text-xs text-muted">var(--panel-bg)</p>
                </div>
                <div className="space-y-2">
                    <div className="h-16 w-full rounded-md bg-card border border-border shadow-card flex items-center justify-center">card</div>
                    <p className="text-xs text-muted">var(--card-bg)</p>
                </div>
                <div className="space-y-2">
                    <div className="h-16 w-full rounded-md bg-accent text-white flex items-center justify-center">accent</div>
                    <p className="text-xs text-muted">var(--accent)</p>
                </div>
                <div className="space-y-2">
                    <div className="h-16 w-full rounded-md bg-accent2 text-black flex items-center justify-center">accent2</div>
                    <p className="text-xs text-muted">var(--accent-2)</p>
                </div>
                <div className="space-y-2">
                    <div className="h-16 w-full rounded-md border border-border flex items-center justify-center">border</div>
                    <p className="text-xs text-muted">var(--border)</p>
                </div>
            </div>
            <div className="mt-4 space-y-2">
                <p className="text-text font-bold">Primary Text (var(--text))</p>
                <p className="text-muted">Muted Text (var(--text-muted))</p>
            </div>
        </div>
    )
}

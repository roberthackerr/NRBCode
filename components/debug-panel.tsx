"use client"

import { Play, Square } from "lucide-react"
import { useEditorStore } from "@/lib/store"

export function DebugPanel() {
  const { debugSessions, startDebugSession, stopDebugSession, addNotification } = useEditorStore()

  const handleStartDebug = () => {
    const session = {
      id: `debug-${Date.now()}`,
      name: "Debug Session",
      status: "running" as const,
      breakpoints: 0,
    }
    startDebugSession(session)
    addNotification("success", "Debug session started")
  }

  return (
    <div className="flex font-noto flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex gap-2 mb-4">
          <button
            onClick={handleStartDebug}
            className="flex-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-xs font-medium flex items-center justify-center gap-1 transition-colors"
          >
            <Play size={14} />
            Start Debugging
          </button>
        </div>

        <div className="bg-input/50 rounded p-3 text-xs">
          <div className="font-semibold mb-2">Breakpoints</div>
          <div className="text-muted-foreground">No breakpoints set</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {debugSessions.length === 0 ? (
          <div className="p-4 text-xs text-muted-foreground text-center">No active debug sessions</div>
        ) : (
          debugSessions.map((session) => (
            <div key={session.id} className="p-4 border-b border-sidebar-border">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {session.status === "running" && <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />}
                  <div className="font-medium text-xs">{session.name}</div>
                </div>
                <button
                  onClick={() => stopDebugSession(session.id)}
                  className="p-1 hover:bg-red-500/20 rounded transition-colors"
                >
                  <Square size={14} />
                </button>
              </div>
              <div className="text-xs text-muted-foreground">Status: {session.status}</div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

"use client"

import { Terminal, Trash2, Copy } from "lucide-react"
import { useEditorStore } from "@/lib/store"

export function OutputPanel() {
  const { terminalContent, clearTerminal } = useEditorStore()

  return (
    <div className="flex flex-col h-full bg-terminal text-terminal-foreground">
      <div className="flex items-center justify-between px-4 py-2 border-b border-terminal-border bg-terminal/50">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Terminal size={14} />
          Output
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => {
              navigator.clipboard.writeText(terminalContent)
            }}
            className="p-1 hover:bg-terminal-accent rounded transition-colors"
            title="Copy"
          >
            <Copy size={14} />
          </button>
          <button
            onClick={clearTerminal}
            className="p-1 hover:bg-terminal-accent rounded transition-colors"
            title="Clear"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs whitespace-pre-wrap break-words">
        {terminalContent || <span className="text-terminal-muted">Ready...</span>}
      </div>
    </div>
  )
}

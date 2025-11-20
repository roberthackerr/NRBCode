"use client"

import { ChevronRight, Home } from "lucide-react"
import { useEditorStore } from "@/lib/store"

export function Breadcrumb() {
  const { openFiles, activeFileId } = useEditorStore()
  const activeFile = activeFileId ? openFiles.get(activeFileId) : null

  if (!activeFile) return null

  const parts = activeFile.name.split("/").filter(Boolean)

  return (
    <div className="flex items-center gap-1 px-4 py-2 text-xs text-muted-foreground bg-background border-b border-sidebar-border overflow-x-auto">
      <Home size={12} />
      {parts.map((part, idx) => (
        <div key={idx} className="flex items-center gap-1 whitespace-nowrap">
          <ChevronRight size={12} />
          <span>{part}</span>
        </div>
      ))}
      <ChevronRight size={12} />
      <span className="font-medium text-foreground">{activeFile.name.split("/").pop()}</span>
    </div>
  )
}

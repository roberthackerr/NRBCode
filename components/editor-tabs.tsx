"use client"

import { X } from "lucide-react"
import type { OpenFile } from "@/lib/store"

interface EditorTabsProps {
  openFiles: Map<string, OpenFile>
  activeFileId: string | null
  onTabClick: (fileId: string) => void
  onTabClose: (fileId: string) => void
}

export function EditorTabs({ openFiles, activeFileId, onTabClick, onTabClose }: EditorTabsProps) {
  return (
    <div className="flex items-center bg-card border-b border-border overflow-x-auto h-10">
      {Array.from(openFiles.values()).map((file) => (
        <div
          key={file.id}
          onClick={() => onTabClick(file.id)}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 cursor-pointer min-w-max transition-smooth relative group ${
            activeFileId === file.id
              ? "bg-background border-b-primary text-foreground"
              : "border-b-transparent text-muted-foreground hover:bg-background/40 hover:text-foreground"
          }`}
        >
          <span className="text-xs font-medium">{file.name}</span>
          {file.modified && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
          <button
            onClick={(e) => {
              e.stopPropagation()
              onTabClose(file.id)
            }}
            className="p-1 hover:bg-destructive/20 rounded transition-smooth opacity-0 group-hover:opacity-100 -mr-2"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}

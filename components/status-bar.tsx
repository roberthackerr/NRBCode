"use client"

import { useEditorStore } from "@/lib/store"
import { useEffect, useState } from "react"

export function StatusBar() {
  const { activeFileId, openFiles } = useEditorStore()
  const [lineCount, setLineCount] = useState(1)
  const [charCount, setCharCount] = useState(0)

  useEffect(() => {
    if (activeFileId) {
      const file = openFiles.get(activeFileId)
      if (file) {
        const lines = file.content.split("\n").length
        const chars = file.content.length
        setLineCount(lines)
        setCharCount(chars)
      }
    }
  }, [activeFileId, openFiles])

  const activeFile = activeFileId ? openFiles.get(activeFileId) : null

  return (
    <div className="flex items-center justify-between px-4 py-1 bg-sidebar border-t border-sidebar-border text-xs text-muted-foreground">
      <div className="flex items-center gap-4">
        {activeFile && (
          <>
            <span>{activeFile.language}</span>
            <span>Ln {lineCount}, Col 1</span>
            <span>{charCount} characters</span>
            {activeFile.modified && <span className="text-yellow-500">●</span>}
          </>
        )}
      </div>
      <div className="flex font-noto items-center gap-2">
        <span>UTF-8</span>
        <span>CRLF</span>
      </div>
    </div>
  )
}

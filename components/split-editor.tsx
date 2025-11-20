"use client"

import { CodeEditor } from "./monaco-editor"
import type { OpenFile } from "@/lib/store"

interface SplitEditorProps {
  primaryFile: OpenFile | null
  secondaryFile: OpenFile | null
  onPrimaryChange: (content: string) => void
  onSecondaryChange: (content: string) => void
}

export function SplitEditor({ primaryFile, secondaryFile, onPrimaryChange, onSecondaryChange }: SplitEditorProps) {
  return (
    <div className="flex-1 flex overflow-hidden">
      <div className="flex-1 overflow-hidden">
        {primaryFile ? (
          <CodeEditor value={primaryFile.content} language={primaryFile.language} onChange={onPrimaryChange} />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <div className="text-center">
              <p className="text-sm">No file selected</p>
            </div>
          </div>
        )}
      </div>

      <div className="w-1 bg-border hover:bg-primary/50 cursor-col-resize transition-colors" />

      <div className="flex-1 overflow-hidden">
        {secondaryFile ? (
          <CodeEditor value={secondaryFile.content} language={secondaryFile.language} onChange={onSecondaryChange} />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground bg-background/50">
            <div className="text-center">
              <p className="text-sm">Split editor - Open a file to compare</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

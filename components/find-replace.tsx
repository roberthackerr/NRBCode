"use client"

import { useEditorStore } from "@/lib/store"
import { X, ChevronUp, ChevronDown } from "lucide-react"

export function FindReplace() {
  const { showFindReplace, toggleFindReplace, searchQuery, replaceQuery, setSearchQuery, setReplaceQuery } =
    useEditorStore()

  if (!showFindReplace) return null

  return (
    <div className="flex flex-col gap-2 p-3 bg-sidebar border-b border-border">
      <div className="flex items-center gap-2">
        <input
          autoFocus
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Find"
          className="flex-1 px-3 py-1 bg-input text-sm rounded outline-none border border-border focus:border-primary"
        />
        <button className="p-1 hover:bg-muted rounded" title="Previous match">
          <ChevronUp size={16} />
        </button>
        <button className="p-1 hover:bg-muted rounded" title="Next match">
          <ChevronDown size={16} />
        </button>
        <button onClick={toggleFindReplace} className="p-1 hover:bg-muted rounded">
          <X size={16} />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={replaceQuery}
          onChange={(e) => setReplaceQuery(e.target.value)}
          placeholder="Replace"
          className="flex-1 px-3 py-1 bg-input text-sm rounded outline-none border border-border focus:border-primary"
        />
        <button className="px-2 py-1 bg-primary/20 text-primary text-xs rounded hover:bg-primary/30">Replace</button>
        <button className="px-2 py-1 bg-primary/20 text-primary text-xs rounded hover:bg-primary/30">
          Replace All
        </button>
      </div>
    </div>
  )
}

"use client"

import { Search, X, ChevronDown, ChevronRight } from "lucide-react"
import { useState } from "react"
import { useEditorStore } from "@/lib/store"

export function SearchPanel() {
  const { searchQuery, setSearchQuery, searchResults } = useEditorStore()
  const [expandedFiles, setExpandedFiles] = useState<Set<string>>(new Set())
  const [showAdvanced, setShowAdvanced] = useState(false)

  const toggleFileExpanded = (fileId: string) => {
    setExpandedFiles((prev) => {
      const next = new Set(prev)
      if (next.has(fileId)) {
        next.delete(fileId)
      } else {
        next.add(fileId)
      }
      return next
    })
  }

  const groupedResults = searchResults.reduce(
    (acc, result) => {
      if (!acc[result.fileId]) {
        acc[result.fileId] = { fileName: result.fileName, results: [] }
      }
      acc[result.fileId].results.push(result)
      return acc
    },
    {} as Record<string, any>,
  )

  return (
    <div className="flex font-noto flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2 mb-3 bg-input rounded-md px-3 py-2">
          <Search size={16} className="text-muted-foreground" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent outline-none flex-1 text-sm"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="hover:opacity-70">
              <X size={16} />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors w-full text-left py-1"
        >
          {showAdvanced ? "Hide" : "Show"} advanced search
        </button>

        {showAdvanced && (
          <div className="mt-2 space-y-2 text-xs">
            <input type="text" placeholder="Match case" className="w-full px-2 py-1 bg-input rounded text-xs" />
            <input type="text" placeholder="Match whole word" className="w-full px-2 py-1 bg-input rounded text-xs" />
            <input type="text" placeholder="Use regex" className="w-full px-2 py-1 bg-input rounded text-xs" />
          </div>
        )}

        <div className="text-xs text-muted-foreground mt-2">{searchResults.length} results found</div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {Object.entries(groupedResults).length === 0 ? (
          <div className="p-4 text-xs text-muted-foreground text-center">
            {searchQuery ? "No results found" : "Enter a search term"}
          </div>
        ) : (
          Object.entries(groupedResults).map(([fileId, { fileName, results }]) => (
            <div key={fileId} className="border-b border-sidebar-border">
              <button
                onClick={() => toggleFileExpanded(fileId)}
                className="w-full px-4 py-2 flex items-center gap-2 hover:bg-sidebar-accent text-xs text-left"
              >
                {expandedFiles.has(fileId) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <span className="font-medium">{fileName}</span>
                <span className="ml-auto text-muted-foreground text-xs">({results.length})</span>
              </button>

              {expandedFiles.has(fileId) && (
                <div className="bg-sidebar-accent/30">
                  {results.map((result, idx) => (
                    <div key={idx} className="px-8 py-1 text-xs hover:bg-sidebar-accent cursor-pointer">
                      <div className="text-muted-foreground">{result.lineNumber}</div>
                      <div className="truncate text-foreground">{result.content}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

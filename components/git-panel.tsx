"use client"

import { GitBranch, GitCommit, Check } from "lucide-react"
import { useEditorStore } from "@/lib/store"

export function GitPanel() {
  const { gitBranches, gitCommits, currentBranch, setCurrentBranch } = useEditorStore()

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground overflow-hidden">
      <div className="p-4 border-b border-sidebar-border">
        <h3 className="text-xs font-semibold font-noto text-muted-foreground mb-3">BRANCHES</h3>
        <div className="space-y-1">
          {gitBranches.map((branch) => (
            <button
              key={branch.name}
              onClick={() => setCurrentBranch(branch.name)}
              className={`w-full font-noto text-left px-3 py-2 rounded text-xs transition-colors flex items-center gap-2 ${
                currentBranch === branch.name ? "bg-primary text-primary-foreground" : "hover:bg-sidebar-accent"
              }`}
            >
              {currentBranch === branch.name && <Check size={14} />}
              <GitBranch size={14} />
              <div className="flex-1">
                <div className="font-medium">{branch.name}</div>
                <div className="text-muted-foreground text-xs truncate">{branch.lastCommit}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 border-b border-sidebar-border">
        <h3 className="text-xs font-semibold font-noto text-muted-foreground mb-3">RECENT COMMITS</h3>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="divide-y divide-sidebar-border">
          {gitCommits.map((commit) => (
            <div key={commit.id} className="p-3 hover:bg-sidebar-accent cursor-pointer transition-colors">
              <div className="flex items-start gap-2">
                <GitCommit size={14} className="mt-0.5 text-muted-foreground flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium font-noto truncate">{commit.message}</div>
                  <div className="text-xs font-noto text-muted-foreground mt-1">
                    <span>{commit.author}</span>
                    <span className="mx-1">•</span>
                    <span>{commit.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

"use client"

import { Download, Trash2, Star } from "lucide-react"
import { useState } from "react"
import { useEditorStore } from "@/lib/store"

export function ExtensionsPanel() {
  const { extensions, toggleExtension } = useEditorStore()
  const [filter, setFilter] = useState<"all" | "installed">("all")

  const filteredExtensions = extensions.filter((ext) => (filter === "installed" ? ext.installed : true))

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="p-4 border-b border-sidebar-border">
        <input
          type="text"
          placeholder="Search extensions..."
          className="w-full px-3 py-2 bg-input rounded text-xs mb-3"
        />
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`text-xs px-3 py-1 rounded ${
              filter === "all" ? "bg-primary text-primary-foreground" : "hover:bg-sidebar-accent"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("installed")}
            className={`text-xs px-3 py-1 rounded ${
              filter === "installed" ? "bg-primary text-primary-foreground" : "hover:bg-sidebar-accent"
            }`}
          >
            Installed
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredExtensions.map((ext) => (
          <div key={ext.id} className="p-4 border-b border-sidebar-border hover:bg-sidebar-accent/50 transition-colors">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="font-medium text-xs">{ext.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{ext.author}</div>
                <div className="flex items-center gap-1 mt-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={
                          i < Math.round(ext.rating) ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{ext.rating}</span>
                </div>
              </div>
              <button
                onClick={() => toggleExtension(ext.id)}
                className={`p-2 rounded transition-colors ${
                  ext.installed
                    ? "bg-red-500/20 text-red-500 hover:bg-red-500/30"
                    : "bg-green-500/20 text-green-500 hover:bg-green-500/30"
                }`}
              >
                {ext.installed ? <Trash2 size={16} /> : <Download size={16} />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

"use client"

import { FileText, Search, GitBranch, Settings, Menu, Box, Bug, MoreVertical } from "lucide-react"
import { useEditorStore } from "@/lib/store"

export function ActivityBar() {
  const { activePanel, setActivePanel, toggleSidebar } = useEditorStore()

  const activities = [
    { id: "files", icon: FileText, label: "Explorer" },
    { id: "search", icon: Search, label: "Search" },
    { id: "git", icon: GitBranch, label: "Git" },
    { id: "extensions", icon: Box, label: "Extensions" },
    { id: "debug", icon: Bug, label: "Debug" },
    { id: "settings", icon: Settings, label: "Settings" },
  ]

  return (
    <div className="flex flex-col items-center w-14 bg-sidebar border-r border-sidebar-border py-3 gap-1">
      <button
        onClick={() => toggleSidebar()}
        className="p-2.5 rounded transition-smooth hover:bg-sidebar-accent/60 text-sidebar-foreground"
        title="Toggle sidebar"
      >
        <Menu size={20} />
      </button>

      <div className="my-2 w-6 h-px bg-sidebar-border" />

      {activities.map((activity) => {
        const Icon = activity.icon
        return (
          <button
            key={activity.id}
            onClick={() => setActivePanel(activity.id as any)}
            className={`p-2.5 rounded transition-smooth ${
              activePanel === activity.id
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent/50"
            }`}
            title={activity.label}
          >
            <Icon size={20} />
          </button>
        )
      })}

      <div className="mt-auto" />

      <button
        className="p-2.5 rounded transition-smooth text-sidebar-foreground hover:bg-sidebar-accent/50"
        title="More"
      >
        <MoreVertical size={20} />
      </button>
    </div>
  )
}

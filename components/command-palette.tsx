"use client"

import { useEffect, useState } from "react"
import { useEditorStore } from "@/lib/store"
import {
  Search,
  FileText,
  Folder,
  Copy,
  Trash2,
  Settings,
  Terminal,
  Eye,
  Save,
  Plus,
  Zap,
  GitBranch,
  Palette,
  Split,
  X,
  Command,
} from "lucide-react"

const COMMANDS = [
  // File commands
  { id: "new-file", label: "New File", category: "File", icon: FileText, shortcut: "Ctrl+N" },
  { id: "open-file", label: "Open File", category: "File", icon: FileText, shortcut: "Ctrl+O" },
  { id: "save-file", label: "Save", category: "File", icon: Save, shortcut: "Ctrl+S" },
  { id: "save-all", label: "Save All", category: "File", icon: Save, shortcut: "Ctrl+Shift+S" },
  { id: "close-all", label: "Close All Tabs", category: "File", icon: X, shortcut: "Ctrl+Shift+W" },
  { id: "new-folder", label: "New Folder", category: "File", icon: Folder, shortcut: "Ctrl+Shift+N" },

  // Editor commands
  { id: "split-editor", label: "Split Editor Right", category: "Editor", icon: Split, shortcut: "Ctrl+\\" },
  { id: "toggle-word-wrap", label: "Toggle Word Wrap", category: "Editor", icon: Eye, shortcut: "Alt+Z" },
  { id: "toggle-minimap", label: "Toggle Minimap", category: "Editor", icon: Eye, shortcut: "Ctrl+Shift+M" },
  { id: "format-document", label: "Format Document", category: "Editor", icon: Zap, shortcut: "Shift+Alt+F" },
  { id: "find", label: "Find", category: "Editor", icon: Search, shortcut: "Ctrl+F" },
  { id: "replace", label: "Find and Replace", category: "Editor", icon: Copy, shortcut: "Ctrl+H" },
  { id: "go-to-line", label: "Go to Line", category: "Editor", icon: FileText, shortcut: "Ctrl+G" },
  { id: "select-all", label: "Select All", category: "Editor", icon: Copy, shortcut: "Ctrl+A" },

  // View commands
  { id: "toggle-sidebar", label: "Toggle Sidebar", category: "View", icon: Eye, shortcut: "Ctrl+B" },
  { id: "toggle-terminal", label: "Toggle Terminal", category: "View", icon: Terminal, shortcut: "Ctrl+`" },
  { id: "toggle-explorer", label: "Show Explorer", category: "View", icon: FileText, shortcut: "Ctrl+Shift+E" },
  { id: "toggle-search", label: "Show Search", category: "View", icon: Search, shortcut: "Ctrl+Shift+F" },
  { id: "toggle-git", label: "Show Source Control", category: "View", icon: GitBranch, shortcut: "Ctrl+Shift+G" },
  { id: "toggle-debug", label: "Show Debug", category: "View", icon: Zap, shortcut: "Ctrl+Shift+D" },
  { id: "toggle-settings", label: "Show Settings", category: "View", icon: Settings, shortcut: "Ctrl+," },

  // Edit commands
  { id: "undo", label: "Undo", category: "Edit", icon: FileText, shortcut: "Ctrl+Z" },
  { id: "redo", label: "Redo", category: "Edit", icon: FileText, shortcut: "Ctrl+Y" },
  { id: "copy", label: "Copy", category: "Edit", icon: Copy, shortcut: "Ctrl+C" },
  { id: "cut", label: "Cut", category: "Edit", icon: Trash2, shortcut: "Ctrl+X" },
  { id: "paste", label: "Paste", category: "Edit", icon: Plus, shortcut: "Ctrl+V" },

  // Terminal commands
  { id: "new-terminal", label: "New Terminal", category: "Terminal", icon: Terminal, shortcut: "Ctrl+Shift+`" },
  { id: "clear-terminal", label: "Clear Terminal", category: "Terminal", icon: Trash2, shortcut: "" },

  // Git commands
  { id: "git-init", label: "Initialize Git", category: "Git", icon: GitBranch, shortcut: "" },
  { id: "git-commit", label: "Commit Changes", category: "Git", icon: GitBranch, shortcut: "Ctrl+K Ctrl+C" },
  { id: "git-push", label: "Push Changes", category: "Git", icon: GitBranch, shortcut: "" },
  { id: "git-pull", label: "Pull Changes", category: "Git", icon: GitBranch, shortcut: "" },

  // Appearance commands
  { id: "toggle-theme", label: "Toggle Theme", category: "Appearance", icon: Palette, shortcut: "" },
  { id: "change-font-size", label: "Change Font Size", category: "Appearance", icon: Settings, shortcut: "" },

  // Help commands
  { id: "show-help", label: "Show Help", category: "Help", icon: FileText, shortcut: "F1" },
  { id: "keyboard-shortcuts", label: "Keyboard Shortcuts", category: "Help", icon: Command, shortcut: "Ctrl+K Ctrl+S" },
]

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("")
  const { toggleCommandPalette, addNotification, setActivePanel, toggleSidebar } = useEditorStore()
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault()
        toggleCommandPalette()
      }
      if (isOpen && e.key === "Escape") {
        e.preventDefault()
        onClose()
      }
      if (isOpen && e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length)
      }
      if (isOpen && e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length)
      }
      if (isOpen && e.key === "Enter") {
        e.preventDefault()
        if (filteredCommands.length > 0) {
          handleCommand(filteredCommands[selectedIndex].id)
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, toggleCommandPalette, onClose, selectedIndex])

  const filteredCommands = COMMANDS.filter((cmd) => cmd.label.toLowerCase().includes(query.toLowerCase()))

  const handleCommand = (commandId: string) => {
    const command = COMMANDS.find((c) => c.id === commandId)
    if (!command) return

    switch (commandId) {
      case "toggle-sidebar":
        toggleSidebar()
        break
      case "toggle-explorer":
        setActivePanel("files")
        toggleSidebar()
        addNotification("info", "Explorer opened")
        break
      case "toggle-search":
        setActivePanel("search")
        toggleSidebar()
        addNotification("info", "Search opened")
        break
      case "toggle-git":
        setActivePanel("git")
        toggleSidebar()
        addNotification("info", "Source Control opened")
        break
      case "toggle-debug":
        setActivePanel("debug")
        toggleSidebar()
        addNotification("info", "Debug opened")
        break
      case "toggle-settings":
        setActivePanel("settings")
        toggleSidebar()
        addNotification("info", "Settings opened")
        break
      default:
        addNotification("info", `Executed: ${command.label}`)
    }

    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <div className="fixed top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-card rounded-lg shadow-2xl z-50 overflow-hidden border border-border">
        {/* Input section */}
        <div className="flex items-center gap-3 p-4 border-b border-border">
          <Command size={20} className="text-primary" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
            placeholder="Type command name..."
            className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder-muted-foreground"
          />
          <span className="text-xs text-muted-foreground px-2 py-1 bg-muted rounded">ESC</span>
        </div>

        {/* Commands list */}
        <div className="max-h-96 overflow-auto">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground text-sm">
              <p className="mb-2">No matching commands found</p>
              <p className="text-xs">Try searching for "toggle", "save", "git", etc.</p>
            </div>
          ) : (
            <div>
              {filteredCommands.map((cmd, idx) => {
                const Icon = cmd.icon
                const isFirstInCategory = idx === 0 || filteredCommands[idx - 1]?.category !== cmd.category

                return (
                  <div key={cmd.id}>
                    {isFirstInCategory && (
                      <div className="px-4 py-2 text-xs font-semibold text-muted-foreground bg-muted/30 uppercase tracking-wide">
                        {cmd.category}
                      </div>
                    )}
                    <button
                      onClick={() => handleCommand(cmd.id)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                        selectedIndex === idx ? "bg-primary/20 text-primary" : "hover:bg-muted"
                      }`}
                    >
                      <Icon size={16} className="flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{cmd.label}</div>
                      </div>
                      {cmd.shortcut && (
                        <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded whitespace-nowrap">
                          {cmd.shortcut}
                        </div>
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer hint */}
        <div className="border-t border-border px-4 py-2 bg-muted/20 text-xs text-muted-foreground flex justify-between">
          <span>Use arrow keys to navigate</span>
          <span>Enter to select</span>
        </div>
      </div>
    </>
  )
}

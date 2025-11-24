"use client"
import { Plus, Copy, Redo2, Undo2, Search, SettingsIcon } from "lucide-react"
import { useState } from "react"
import { useEditorStore } from "@/lib/store"
import Image from "next/image"

interface MenuBarProps {
  onNewFile: () => void
  onSaveFile: () => void
}

export function MenuBar({ onNewFile, onSaveFile }: MenuBarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const { toggleSidebar, toggleFindReplace, toggleCommandPalette } = useEditorStore()

  const menus = [
    {
      label: "File",
      items: [
        { label: "New File", action: onNewFile, shortcut: "Ctrl+N", icon: Plus },
        { label: "New Folder", action: () => { }, shortcut: "Ctrl+Shift+N" },
        { label: "Open File", action: () => { }, shortcut: "Ctrl+O" },
        { label: "Open Folder", action: () => { }, shortcut: "Ctrl+K Ctrl+O" },
        { label: "divider", action: () => { } },
        { label: "Save", action: onSaveFile, shortcut: "Ctrl+S" },
        { label: "Save As", action: () => { }, shortcut: "Ctrl+Shift+S" },
        { label: "Save All", action: () => { }, shortcut: "Ctrl+Shift+Alt+S" },
        { label: "divider", action: () => { } },
        { label: "Revert File", action: () => { }, shortcut: "Ctrl+Shift+P" },
        { label: "Close", action: () => { }, shortcut: "Ctrl+W" },
        { label: "Close All", action: () => { }, shortcut: "Ctrl+Shift+W" },
        { label: "divider", action: () => { } },
        { label: "Exit", action: () => { }, shortcut: "Ctrl+Q" },
      ],
    },
    {
      label: "Edit",
      items: [
        { label: "Undo", action: () => { }, shortcut: "Ctrl+Z", icon: Undo2 },
        { label: "Redo", action: () => { }, shortcut: "Ctrl+Shift+Z", icon: Redo2 },
        { label: "divider", action: () => { } },
        { label: "Cut", action: () => { }, shortcut: "Ctrl+X" },
        { label: "Copy", action: () => { }, shortcut: "Ctrl+C", icon: Copy },
        { label: "Paste", action: () => { }, shortcut: "Ctrl+V" },
        { label: "divider", action: () => { } },
        { label: "Find", action: () => toggleFindReplace(), shortcut: "Ctrl+F", icon: Search },
        { label: "Replace", action: () => toggleFindReplace(), shortcut: "Ctrl+H" },
        { label: "Select All", action: () => { }, shortcut: "Ctrl+A" },
        { label: "divider", action: () => { } },
        { label: "Format Document", action: () => { }, shortcut: "Ctrl+Shift+F" },
        { label: "Format Selection", action: () => { }, shortcut: "Ctrl+K Ctrl+F" },
      ],
    },
    {
      label: "View",
      items: [
        { label: "Toggle Sidebar", action: () => toggleSidebar(), shortcut: "Ctrl+B" },
        { label: "Toggle Terminal", action: () => { }, shortcut: "Ctrl+`" },
        { label: "Toggle Minimap", action: () => { }, shortcut: "Ctrl+Shift+M" },
        { label: "divider", action: () => { } },
        { label: "Split Editor", action: () => { }, shortcut: "Ctrl+\\" },
        { label: "Split Right", action: () => { }, shortcut: "Ctrl+K Ctrl+\\" },
        { label: "Unsplit All", action: () => { }, shortcut: "Ctrl+K Ctrl+Shift+\\" },
        { label: "divider", action: () => { } },
        { label: "Zoom In", action: () => { }, shortcut: "Ctrl++" },
        { label: "Zoom Out", action: () => { }, shortcut: "Ctrl+-" },
        { label: "Reset Zoom", action: () => { }, shortcut: "Ctrl+0" },
        { label: "divider", action: () => { } },
        { label: "Word Wrap", action: () => { }, shortcut: "Alt+Z" },
        { label: "Render Whitespace", action: () => { }, shortcut: "" },
      ],
    },
    {
      label: "Go",
      items: [
        { label: "Go to Line", action: toggleCommandPalette, shortcut: "Ctrl+G" },
        { label: "Go to File", action: toggleCommandPalette, shortcut: "Ctrl+P" },
        { label: "Go to Symbol", action: () => { }, shortcut: "Ctrl+Shift+O" },
        { label: "divider", action: () => { } },
        { label: "Next Problem", action: () => { }, shortcut: "F8" },
        { label: "Previous Problem", action: () => { }, shortcut: "Shift+F8" },
      ],
    },
    {
      label: "Run",
      items: [
        { label: "Start Debugging", action: () => { }, shortcut: "F5" },
        { label: "Run Without Debugging", action: () => { }, shortcut: "Ctrl+F5" },
        { label: "Continue", action: () => { }, shortcut: "F5" },
        { label: "Pause", action: () => { }, shortcut: "F6" },
        { label: "Step Over", action: () => { }, shortcut: "F10" },
        { label: "Step Into", action: () => { }, shortcut: "F11" },
        { label: "Step Out", action: () => { }, shortcut: "Shift+F11" },
        { label: "divider", action: () => { } },
        { label: "Run Task", action: () => { }, shortcut: "Ctrl+Shift+D" },
        { label: "Run Build Task", action: () => { }, shortcut: "Ctrl+Shift+B" },
      ],
    },
    {
      label: "Terminal",
      items: [
        { label: "New Terminal", action: () => { }, shortcut: "Ctrl+Shift+`" },
        { label: "Split Terminal", action: () => { }, shortcut: "Ctrl+Shift+5" },
        { label: "divider", action: () => { } },
        { label: "Clear", action: () => { }, shortcut: "Ctrl+K" },
        { label: "Copy", action: () => { }, shortcut: "Ctrl+C" },
        { label: "Paste", action: () => { }, shortcut: "Ctrl+V" },
      ],
    },
    {
      label: "Help",
      items: [
        { label: "Welcome", action: () => { }, shortcut: "" },
        { label: "Interactive Playground", action: () => { }, shortcut: "" },
        { label: "divider", action: () => { } },
        { label: "Keyboard Shortcuts", action: () => { }, shortcut: "Ctrl+K Ctrl+S" },
        { label: "Command Palette", action: toggleCommandPalette, shortcut: "Ctrl+Shift+P" },
        { label: "divider", action: () => { } },
        { label: "Documentation", action: () => { }, shortcut: "" },
        { label: "About", action: () => { }, shortcut: "" },
      ],
    },
  ]

  return (
    <div className="flex items-center h-9 bg-sidebar border-b border-sidebar-border px-0 gap-0 text-sm">
      <div className="flex items-center gap-1 px-3 text-primary font-semibold font-noto"><Image src="/vscode.svg" width={20} height={20} alt="vscode" /> Code</div>

      <div className="flex items-center gap-0 flex-1">
        {menus.map((menu) => (
          <div key={menu.label} className="relative">
            <button
              onClick={() => setOpenMenu(openMenu === menu.label ? null : menu.label)}
              className="flex items-center font-noto gap-1.5 px-3 py-2 hover:bg-sidebar-accent text-sidebar-foreground hover:text-foreground transition-colors"
            >
              {menu.label}
            </button>

            {openMenu === menu.label && (
              <div className="absolute top-full left-0 mt-0 bg-card border border-border rounded-md shadow-2xl overflow-hidden min-w-56 z-50">
                {menu.items.map((item, idx) => {
                  if (item.label === "divider") {
                    return <div key={`divider-${idx}`} className="h-px bg-border my-1" />
                  }

                  const IconComponent = item.icon

                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        item.action()
                        setOpenMenu(null)
                      }}
                      className="w-full font-noto flex items-center justify-between px-3 py-1.5 hover:bg-sidebar-accent text-sm text-card-foreground transition-colors text-left group"
                    >
                      <div className="flex items-center gap-2">
                        {IconComponent && <IconComponent size={16} className="opacity-60 group-hover:opacity-100" />}
                        <span>{item.label}</span>
                      </div>
                      {item.shortcut && <span className="text-xs text-muted-foreground">{item.shortcut}</span>}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1 px-3">
        <button
          onClick={() => toggleFindReplace()}
          className="p-1.5 hover:bg-sidebar-accent rounded transition-colors text-sidebar-foreground hover:text-foreground"
          title="Find (Ctrl+F)"
        >
          <Search size={18} />
        </button>
        <button
          onClick={() => toggleCommandPalette()}
          className="p-1.5 hover:bg-sidebar-accent rounded transition-colors text-sidebar-foreground hover:text-foreground"
          title="Command Palette (Ctrl+Shift+P)"
        >
          <SettingsIcon size={18} />
        </button>
      </div>
    </div>
  )
}

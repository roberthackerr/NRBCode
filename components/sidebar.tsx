"use client"

import { ChevronLeft } from "lucide-react"
import { useEditorStore } from "@/lib/store"
import { FileTree } from "./file-tree"
import { SearchPanel } from "./search-panel"
import { GitPanel } from "./git-panel"
import { ExtensionsPanel } from "./extensions-panel"
import { SettingsPanel } from "./settings-panel"
import { DebugPanel } from "./debug-panel"
import type { FileNode } from "@/lib/store"

export function Sidebar() {
  const { files, openFile, createFile, deleteFile, activeFileId, sidebarOpen, toggleSidebar, activePanel } =
    useEditorStore()

  const handleFileOpen = (file: FileNode) => {
    if (file.type === "file") {
      openFile({
        id: file.id,
        name: file.name,
        content: file.content || "",
        language: file.language || "plaintext",
        modified: false,
      })
    }
  }

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-200 lg:hidden ${
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => toggleSidebar()}
      />

      <div
        className={`w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-full overflow-hidden transition-smooth fixed lg:relative z-50 lg:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-sidebar-border flex-shrink-0">
          <h2 className="font-semibold font-noto text-sidebar-foreground text-sm uppercase tracking-wide">
            {activePanel === "files" && "Explorer"}
            {activePanel === "search" && "Search"}
            {activePanel === "git" && "Source Control"}
            {activePanel === "extensions" && "Extensions"}
            {activePanel === "settings" && "Settings"}
            {activePanel === "debug" && "Debug"}
          </h2>
          <button
            onClick={() => toggleSidebar()}
            className="lg:hidden p-0.5 hover:bg-sidebar-accent rounded transition-smooth"
            title="Close sidebar"
          >
            <ChevronLeft size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {activePanel === "files" && (
            <FileTree
              files={files}
              onFileOpen={handleFileOpen}
              onFileCreate={createFile}
              onFileDelete={deleteFile}
              activeFileId={activeFileId}
            />
          )}
          {activePanel === "search" && <SearchPanel />}
          {activePanel === "git" && <GitPanel />}
          {activePanel === "extensions" && <ExtensionsPanel />}
          {activePanel === "settings" && <SettingsPanel />}
          {activePanel === "debug" && <DebugPanel />}
        </div>
      </div>
    </>
  )
}

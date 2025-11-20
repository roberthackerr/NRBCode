"use client"

import { useEffect, useState } from "react"
import { ActivityBar } from "@/components/activity-bar"
import { Sidebar } from "@/components/sidebar"
import { EditorTabs } from "@/components/editor-tabs"
import { CodeEditor } from "@/components/monaco-editor"
import { Terminal } from "@/components/terminal"
import { StatusBar } from "@/components/status-bar"
import { CommandPalette } from "@/components/command-palette"
import { FindReplace } from "@/components/find-replace"
import { Notifications } from "@/components/notifications"
import { MenuBar } from "@/components/menu-bar"
import { Breadcrumb } from "@/components/breadcrumb"
import { Minimap } from "@/components/minimap"
import { SettingsPanel } from "@/components/settings-panel"
import { useEditorStore, type FileNode } from "@/lib/store"
import { QuickActions } from "@/components/quick-action"

const SAMPLE_FILES: FileNode[] = [
  {
    id: "file-1",
    name: "app.tsx",
    type: "file",
    language: "typescript",
    content: `import React from 'react'

export default function App() {
  const [count, setCount] = React.useState(0)

  return (
    <div className="w-full h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-8">
          Welcome to VSCode IDE
        </h1>
        <p className="text-gray-300 mb-8">
          A professional code editor built with Next.js and React
        </p>
        <button 
          onClick={() => setCount(count + 1)}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          Count: {count}
        </button>
      </div>
    </div>
  )
}`
  },
  {
    id: "file-2",
    name: "config.json",
    type: "file",
    language: "json",
    content: `{
  "name": "vscode-ide",
  "version": "1.0.0",
  "description": "A professional VSCode IDE built with Next.js",
  "dependencies": {
    "react": "^19.0.0",
    "next": "^15.0.0"
  }
}`
  },
  {
    id: "folder-1",
    name: "components",
    type: "folder",
    children: [
      {
        id: "file-3",
        name: "Button.tsx",
        type: "file",
        language: "typescript",
        content: `export const Button = ({ children, ...props }) => (
  <button {...props} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded">
    {children}
  </button>
)`
      }
    ]
  }
]

export default function HomePage() {
  const {
    files,
    openFiles,
    activeFileId,
    showCommandPalette,
    sidebarOpen,
    activePanel,
    setFiles,
    updateFileContent,
    toggleCommandPalette,
    addNotification,
    createFile,
    settings,
    applySettings
  } = useEditorStore()

  const [terminalHeight, setTerminalHeight] = useState(200)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    setFiles(SAMPLE_FILES)
  }, [setFiles])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault()
        toggleCommandPalette()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleCommandPalette])

  useEffect(() => {
    applySettings()
  }, [settings, applySettings])

  const activeFile = activeFileId ? openFiles.get(activeFileId) : null

  // Prevent hydration mismatch
  if (!isMounted) {
    return (
      <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">Loading VSCode IDE...</h2>
            <p className="text-sm text-muted-foreground">Initializing editor</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="flex flex-col h-screen bg-background text-foreground overflow-hidden select-none"
      style={{ 
        fontSize: `${settings.fontSize}px`,
        fontFamily: settings.fontFamily || 'monospace'
      }}
    >
      {/* Menu Bar */}
      <MenuBar
        onNewFile={() => {
          createFile(null, "untitled.ts")
          addNotification("success", "New file created")
        }}
      />

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Mode Settings : plein écran */}
        {activePanel === "settings" ? (
      <div className="flex-1 flex flex-col bg-background">
    {/* Quick Actions Panel */}
    <div className="flex-1 overflow-y-auto">
      <QuickActions />
    </div>
    
    {/* Bottom Message */}
    <div className="border-t border-sidebar-border bg-sidebar-background p-4">
      <div className="text-center text-muted-foreground">
        <p className="text-sm">Use the sidebar to configure detailed settings</p>
      </div>
    </div>
  </div>
        ) : (
          /* Mode Normal : éditeur avec sidebar */
          <>
            {/* Activity Bar */}
            <ActivityBar />

            {/* Sidebar */}
            {sidebarOpen && <Sidebar />}

            {/* Editor Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Editor Header */}
              <div className="border-b border-sidebar-border">
                <EditorTabs openFiles={openFiles} activeFileId={activeFileId} />
                <Breadcrumb />
                <FindReplace />
              </div>

              {/* Editor Area */}
              <div className="flex-1 flex overflow-hidden">
                {/* Main Editor */}
                <div className="flex-1 overflow-hidden">
                  {activeFile ? (
                    <CodeEditor
                      value={activeFile.content}
                      language={activeFile.language}
                      onChange={(value) => updateFileContent(activeFile.id, value)}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <div className="text-center">
                        <h2 className="text-xl font-semibold mb-2">No file open</h2>
                        <p className="text-sm">Select a file from the explorer or create a new one</p>
                        <button
                          onClick={() => {
                            createFile(null, "untitled.ts")
                            addNotification("success", "New file created")
                          }}
                          className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition"
                        >
                          Create New File
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Minimap */}
                <Minimap />
              </div>

              {/* Terminal */}
              <div 
                className="border-t border-sidebar-border bg-sidebar-background transition-all duration-200"
                style={{ height: `${terminalHeight}px` }}
              >
                <Terminal />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Status Bar */}
      <StatusBar />

      {/* Overlays */}
      <CommandPalette 
        isOpen={showCommandPalette} 
        onClose={toggleCommandPalette} 
      />
      <Notifications />
    </div>
  )
}
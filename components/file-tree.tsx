"use client"

import { ChevronRight, ChevronDown, File, Folder, Plus, Trash2, FileCode, FolderOpen } from "lucide-react"
import { useState } from "react"
import type { FileNode } from "@/lib/store"

interface FileTreeProps {
  files: FileNode[]
  onFileOpen: (file: FileNode) => void
  onFileCreate: (parentId: string | null) => void
  onFileDelete: (fileId: string) => void
  activeFileId: string | null
}

export function FileTree({ files, onFileOpen, onFileCreate, onFileDelete, activeFileId }: FileTreeProps) {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set())
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null)

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders)
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId)
    } else {
      newExpanded.add(folderId)
    }
    setExpandedFolders(newExpanded)
  }

  const getFileIcon = (language?: string) => {
    const iconProps = { size: 16, className: "text-gray-400" }
    switch (language) {
      case "typescript":
      case "javascript":
        return <FileCode {...iconProps} className="text-yellow-500" />
      case "json":
        return <FileCode {...iconProps} className="text-yellow-400" />
      case "python":
        return <FileCode {...iconProps} className="text-blue-500" />
      default:
        return <File {...iconProps} />
    }
  }

  const renderNode = (node: FileNode, depth = 0) => {
    const isFolder = node.type === "folder"
    const isExpanded = expandedFolders.has(node.id)
    const isActive = activeFileId === node.id
    const isHovered = hoveredItemId === node.id

    return (
      <div key={node.id} className="select-none">
        <div
          className={`flex items-center gap-1.5 px-2 py-1 cursor-pointer transition-smooth group ${
            isActive
              ? "bg-sidebar-accent/60 text-sidebar-accent-foreground"
              : isHovered
                ? "bg-sidebar-accent/30"
                : "hover:bg-sidebar-accent/20"
          }`}
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
          onClick={() => {
            if (isFolder) {
              toggleFolder(node.id)
            } else {
              onFileOpen(node)
            }
          }}
          onMouseEnter={() => setHoveredItemId(node.id)}
          onMouseLeave={() => setHoveredItemId(null)}
        >
          {isFolder ? (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  toggleFolder(node.id)
                }}
                className="p-0.5 hover:bg-sidebar-accent/40 rounded transition-smooth flex-shrink-0"
              >
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {isExpanded ? (
                <FolderOpen size={14} className="text-blue-500 flex-shrink-0" />
              ) : (
                <Folder size={14} className="text-blue-400 flex-shrink-0" />
              )}
            </>
          ) : (
            <>
              <div className="w-3.5 flex-shrink-0" />
              {getFileIcon(node.language)}
            </>
          )}
          <span className="flex-1 text-xs truncate text-sidebar-foreground">{node.name}</span>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onFileDelete(node.id)
            }}
            className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-destructive/30 hover:text-destructive rounded transition-smooth flex-shrink-0"
          >
            <Trash2 size={12} />
          </button>
        </div>

        {isFolder && isExpanded && node.children && (
          <div>{node.children.map((child) => renderNode(child, depth + 1))}</div>
        )}
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-auto text-sidebar-foreground flex flex-col">
      <div className="px-2 py-1.5 border-b border-sidebar-border flex items-center justify-between flex-shrink-0">
        <h3 className="font-semibold text-xs uppercase tracking-wider text-sidebar-foreground/70">Files</h3>
        <button
          onClick={() => onFileCreate(null)}
          className="p-0.5 hover:bg-sidebar-accent/60 rounded transition-smooth"
          title="New File"
        >
          <Plus size={12} />
        </button>
      </div>
      <div className="flex-1 overflow-auto">
        {files.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center py-8 text-sidebar-foreground/50 text-xs px-2">
            <div>
              <p className="font-medium">No files yet</p>
              <p className="text-xs mt-1">Create a file to start</p>
            </div>
          </div>
        ) : (
          <div>{files.map((node) => renderNode(node))}</div>
        )}
      </div>
    </div>
  )
}

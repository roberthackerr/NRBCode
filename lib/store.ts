import { create } from "zustand"

export interface FileNode {
  id: string
  name: string
  type: "file" | "folder"
  children?: FileNode[]
  content?: string
  language?: string
}

export interface OpenFile {
  id: string
  name: string
  content: string
  language: string
  modified: boolean
  savedContent?: string
}

export interface Notification {
  id: string
  type: "info" | "success" | "error" | "warning"
  message: string
  timestamp: number
}

export interface GitCommit {
  id: string
  message: string
  author: string
  date: string
  branch: string
}

export interface GitBranch {
  name: string
  active: boolean
  lastCommit: string
}

export interface SearchResult {
  fileId: string
  fileName: string
  lineNumber: number
  content: string
  match: string
}

export interface ExtensionItem {
  id: string
  name: string
  author: string
  version: string
  installed: boolean
  rating: number
}

export interface DebugSession {
  id: string
  name: string
  status: "running" | "stopped" | "paused"
  breakpoints: number
}

export interface EditorStore {
  files: FileNode[]
  openFiles: Map<string, OpenFile>
  activeFileId: string | null
  secondaryFileId: string | null
  terminalContent: string
  sidebarOpen: boolean
  searchQuery: string
  replaceQuery: string
  showFindReplace: boolean
  showCommandPalette: boolean
  notifications: Notification[]
  splitMode: boolean
  activePanel: "files" | "search" | "git" | "settings" | "extensions" | "debug"
  gitBranches: GitBranch[]
  gitCommits: GitCommit[]
  currentBranch: string
  searchResults: SearchResult[]
  extensions: ExtensionItem[]
  debugSessions: DebugSession[]
  settings: Record<string, any>

  setFiles: (files: FileNode[]) => void
  openFile: (file: OpenFile, secondary?: boolean) => void
  closeFile: (fileId: string) => void
  setActiveFile: (fileId: string) => void
  updateFileContent: (fileId: string, content: string) => void
  addTerminalOutput: (output: string) => void
  clearTerminal: () => void
  toggleSidebar: () => void
  createFile: (parentId: string | null, name: string) => void
  deleteFile: (fileId: string) => void
  renameFile: (fileId: string, newName: string) => void
  setSearchQuery: (query: string) => void
  setReplaceQuery: (query: string) => void
  toggleFindReplace: () => void
  toggleCommandPalette: () => void
  addNotification: (type: Notification["type"], message: string) => void
  removeNotification: (id: string) => void
  toggleSplitMode: () => void
  saveFile: (fileId: string) => void
  setActivePanel: (panel: EditorStore["activePanel"]) => void
  setCurrentBranch: (branch: string) => void
  addGitCommit: (commit: GitCommit) => void
  setSearchResults: (results: SearchResult[]) => void
  toggleExtension: (id: string) => void
  updateSettings: (settings: Record<string, any>) => void
  applySettings: () => void
}

export const useEditorStore = create<EditorStore>((set, get) => ({
  files: [],
  openFiles: new Map(),
  activeFileId: null,
  secondaryFileId: null,
  terminalContent: "",
  sidebarOpen: true,
  searchQuery: "",
  replaceQuery: "",
  showFindReplace: false,
  showCommandPalette: false,
  notifications: [],
  splitMode: false,
  activePanel: "files",
  gitBranches: [
    { name: "main", active: true, lastCommit: "Fix: improved performance" },
    { name: "develop", active: false, lastCommit: "Feat: add new features" },
    { name: "feature/dark-mode", active: false, lastCommit: "WIP: dark mode" },
  ],
  gitCommits: [
    { id: "1", message: "Fix: improved performance", author: "You", date: "2 hours ago", branch: "main" },
    { id: "2", message: "Feat: add new features", author: "Team", date: "5 hours ago", branch: "develop" },
    { id: "3", message: "Docs: update README", author: "You", date: "1 day ago", branch: "main" },
  ],
  currentBranch: "main",
  searchResults: [],
  extensions: [
    { id: "1", name: "Prettier", author: "Prettier", version: "2.8.0", installed: true, rating: 4.9 },
    { id: "2", name: "ESLint", author: "Microsoft", version: "2.2.0", installed: true, rating: 4.8 },
    { id: "3", name: "GitLens", author: "Eric Amodio", version: "12.0.0", installed: false, rating: 4.9 },
    { id: "4", name: "Thunder Client", author: "Ranga", version: "2.0.0", installed: false, rating: 4.7 },
  ],
  debugSessions: [],
  settings: {
    theme: "dark",
    fontSize: 14,
    fontFamily: "Monaco",
    tabSize: 2,
    autoSave: true,
    formatOnSave: true,
    minimap: true,
    wordWrap: false,
    lineNumbers: true,
    smoothScroll: true,
    cursorBlinking: "blink",
    bracketPairColorization: true,
    renderWhitespace: "none",
    renderControlCharacters: false,
    lightbulb: true,
    codeActionsOnSave: true,
    editorBackground: "#0a0e27",
    editorForeground: "#e0e0e0",
    customAccentColor: "#4a9eff",
    fontLigatures: true,
  },

  setFiles: (files) => set({ files }),

  openFile: (file, secondary = false) =>
    set((state) => {
      const newOpenFiles = new Map(state.openFiles)
      newOpenFiles.set(file.id, file)
      return {
        openFiles: newOpenFiles,
        ...(secondary ? { secondaryFileId: file.id } : { activeFileId: file.id }),
      }
    }),

  closeFile: (fileId) =>
    set((state) => {
      const newOpenFiles = new Map(state.openFiles)
      newOpenFiles.delete(fileId)

      let activeFileId = state.activeFileId
      let secondaryFileId = state.secondaryFileId

      if (activeFileId === fileId) {
        const remaining = Array.from(newOpenFiles.keys())
        activeFileId = remaining.length > 0 ? remaining[0] : null
      }
      if (secondaryFileId === fileId) {
        secondaryFileId = null
      }

      return { openFiles: newOpenFiles, activeFileId, secondaryFileId }
    }),

  setActiveFile: (fileId) => set({ activeFileId: fileId }),

  updateFileContent: (fileId, content) =>
    set((state) => {
      const file = state.openFiles.get(fileId)
      if (!file) return {}

      const newOpenFiles = new Map(state.openFiles)
      newOpenFiles.set(fileId, { ...file, content, modified: true })
      return { openFiles: newOpenFiles }
    }),

  addTerminalOutput: (output) =>
    set((state) => ({
      terminalContent: state.terminalContent + output + "\n",
    })),

  clearTerminal: () => set({ terminalContent: "" }),

  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),

  createFile: (parentId, name) =>
    set((state) => {
      const newId = `file-${Date.now()}`
      const newFile: FileNode = {
        id: newId,
        name,
        type: "file",
        content: "",
        language: getLanguageFromFilename(name),
      }

      if (!parentId) {
        return { files: [...state.files, newFile] }
      }

      const updatedFiles = addFileToTree(state.files, parentId, newFile)
      return { files: updatedFiles }
    }),

  deleteFile: (fileId) =>
    set((state) => {
      const updated = removeFileFromTree(state.files, fileId)
      const openFiles = new Map(state.openFiles)
      openFiles.delete(fileId)

      return {
        files: updated,
        openFiles,
        activeFileId: state.activeFileId === fileId ? null : state.activeFileId,
        secondaryFileId: state.secondaryFileId === fileId ? null : state.secondaryFileId,
      }
    }),

  renameFile: (fileId, newName) =>
    set((state) => {
      const updated = renameFileInTree(state.files, fileId, newName)
      const openFile = state.openFiles.get(fileId)

      if (openFile) {
        const newOpenFiles = new Map(state.openFiles)
        newOpenFiles.set(fileId, {
          ...openFile,
          name: newName,
          language: getLanguageFromFilename(newName),
        })
        return { files: updated, openFiles: newOpenFiles }
      }

      return { files: updated }
    }),

  setSearchQuery: (query) => set({ searchQuery: query }),
  setReplaceQuery: (query) => set({ replaceQuery: query }),
  toggleFindReplace: () =>
    set((state) => ({
      showFindReplace: !state.showFindReplace,
    })),

  toggleCommandPalette: () =>
    set((state) => ({
      showCommandPalette: !state.showCommandPalette,
    })),

  addNotification: (type, message) =>
    set((state) => {
      const id = `notif-${Date.now()}`
      const notification: Notification = { id, type, message, timestamp: Date.now() }
      return {
        notifications: [...state.notifications, notification],
      }
    }),

  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  toggleSplitMode: () =>
    set((state) => ({
      splitMode: !state.splitMode,
      secondaryFileId: !state.splitMode ? state.secondaryFileId : null,
    })),

  saveFile: (fileId) =>
    set((state) => {
      const file = state.openFiles.get(fileId)
      if (!file) return {}

      const newOpenFiles = new Map(state.openFiles)
      newOpenFiles.set(fileId, { ...file, modified: false, savedContent: file.content })
      return { openFiles: newOpenFiles }
    }),

  setActivePanel: (panel) => set({ activePanel: panel }),
  setCurrentBranch: (branch) => set({ currentBranch: branch }),

  addGitCommit: (commit) =>
    set((state) => ({
      gitCommits: [commit, ...state.gitCommits],
    })),

  setSearchResults: (results) => set({ searchResults: results }),

  toggleExtension: (id) =>
    set((state) => ({
      extensions: state.extensions.map((ext) => (ext.id === id ? { ...ext, installed: !ext.installed } : ext)),
    })),

  updateSettings: (settings) =>
    set((state) => {
      const newSettings = { ...state.settings, ...settings }
      if (settings.theme || settings.editorBackground || settings.customAccentColor) {
        get().applySettings()
      }
      return {
        settings: newSettings,
      }
    }),

  applySettings: () => {
    const state = get()
    const root = document.documentElement

    if (state.settings.editorBackground) {
      root.style.setProperty("--background", state.settings.editorBackground)
    }
    if (state.settings.editorForeground) {
      root.style.setProperty("--foreground", state.settings.editorForeground)
    }
    if (state.settings.customAccentColor) {
      root.style.setProperty("--primary", state.settings.customAccentColor)
      root.style.setProperty("--accent", state.settings.customAccentColor)
      root.style.setProperty("--sidebar-primary", state.settings.customAccentColor)
    }
  },
}))

function getLanguageFromFilename(filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase() || ""
  const languageMap: Record<string, string> = {
    js: "javascript",
    jsx: "javascript",
    ts: "typescript",
    tsx: "typescript",
    py: "python",
    java: "java",
    cpp: "cpp",
    c: "c",
    html: "html",
    css: "css",
    json: "json",
    xml: "xml",
    yaml: "yaml",
    yml: "yaml",
    md: "markdown",
    rb: "ruby",
    go: "go",
    rs: "rust",
    php: "php",
    sh: "shell",
  }
  return languageMap[ext] || "plaintext"
}

function addFileToTree(files: FileNode[], parentId: string, newFile: FileNode): FileNode[] {
  return files.map((file) => {
    if (file.id === parentId && file.type === "folder") {
      return {
        ...file,
        children: [...(file.children || []), newFile],
      }
    }
    if (file.children) {
      return {
        ...file,
        children: addFileToTree(file.children, parentId, newFile),
      }
    }
    return file
  })
}

function removeFileFromTree(files: FileNode[], fileId: string): FileNode[] {
  return files
    .filter((file) => file.id !== fileId)
    .map((file) => ({
      ...file,
      children: file.children ? removeFileFromTree(file.children, fileId) : undefined,
    }))
}

function renameFileInTree(files: FileNode[], fileId: string, newName: string): FileNode[] {
  return files.map((file) => {
    if (file.id === fileId) {
      return { ...file, name: newName }
    }
    if (file.children) {
      return {
        ...file,
        children: renameFileInTree(file.children, fileId, newName),
      }
    }
    return file
  })
}

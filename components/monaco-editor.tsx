"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false })

interface CodeEditorProps {
  value: string
  language: string
  onChange: (value: string) => void
  readOnly?: boolean
}

export function CodeEditor({ value, language, onChange, readOnly = false }: CodeEditorProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-full bg-background text-muted-foreground">
        Loading editor...
      </div>
    )
  }

  return (
    <MonacoEditor
      height="100%"
      language={language}
      value={value}
      onChange={(val) => onChange(val || "")}
      theme="vs-dark"
      options={{
        minimap: { enabled: false },
        fontSize: 13,
        fontFamily: "'Geist Mono', monospace",
        lineNumbers: "on",
        automaticLayout: true,
        readOnly,
        scrollBeyondLastLine: false,
        formatOnPaste: true,
        formatOnType: true,
      }}
    />
  )
}

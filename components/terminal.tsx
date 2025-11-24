"use client"

import { useEditorStore } from "@/lib/store"
import { useRef, useEffect, useState } from "react"
import { Trash2 } from "lucide-react"

export function Terminal() {
  const { terminalContent, addTerminalOutput, clearTerminal } = useEditorStore()
  const endRef = useRef<HTMLDivElement>(null)
  const [input, setInput] = useState("")

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [terminalContent])

  const handleCommand = (command: string) => {
    if (!command.trim()) return

    addTerminalOutput(`$ ${command}`)

    // Simulate command output
    if (command.toLowerCase() === "clear") {
      clearTerminal()
    } else if (command.toLowerCase().startsWith("echo ")) {
      addTerminalOutput(command.substring(5))
    } else if (command.toLowerCase() === "help") {
      addTerminalOutput("Available commands: clear, echo, help, pwd, ls")
    } else if (command.toLowerCase() === "pwd") {
      addTerminalOutput("/workspace")
    } else if (command.toLowerCase() === "ls") {
      addTerminalOutput("file1.js  file2.ts  folder/")
    } else {
      addTerminalOutput(`Command not found: ${command}`)
    }

    setInput("")
  }

  return (
    <div className="flex flex-col h-48 bg-background border-t border-border">
      <div className="flex items-center justify-between p-3 border-b border-border">
        <span className="text-sm font-semibold font-noto">Terminal</span>
        <button onClick={clearTerminal} className="p-1 hover:bg-muted rounded" title="Clear Terminal">
          <Trash2 size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-auto p-3 text-xs font-mono">
        <div className="text-muted-foreground">
          {terminalContent || 'Welcome to the terminal. Type "help" for commands.'}
        </div>
        <div ref={endRef} />
      </div>

      <div className="flex items-center gap-2 p-3 border-t border-border">
        <span className="text-muted-foreground">$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              handleCommand(input)
            }
          }}
          placeholder="Type a command..."
          className="flex-1 font-noto bg-transparent text-xs outline-none"
        />
      </div>
    </div>
  )
}

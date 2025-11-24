"use client"

import { Rocket, Zap, RefreshCw, Palette, Download, Upload } from "lucide-react"
import { useEditorStore } from "@/lib/store"

export function QuickActions() {
  const { settings, updateSettings, addNotification } = useEditorStore()

  const quickActions = [
    {
      icon: RefreshCw,
      label: "Reset to Defaults",
      description: "Reset all settings to default values",
      action: () => {
        updateSettings({
          theme: "dark",
          fontSize: 14,
          tabSize: 2,
          lineNumbers: true,
          wordWrap: false,
          minimap: true,
        })
        addNotification("success", "Settings reset to defaults")
      },
      variant: "secondary" as const
    },
    {
      icon: Zap,
      label: "Performance Mode",
      description: "Optimize for better performance",
      action: () => {
        updateSettings({
          minimap: false,
          smoothScroll: false,
          bracketPairColorization: false,
          fontLigatures: false,
        })
        addNotification("info", "Performance mode activated")
      },
      variant: "primary" as const
    },
    {
      icon: Palette,
      label: "Dark Theme+",
      description: "Apply enhanced dark theme",
      action: () => {
        updateSettings({
          theme: "dark",
          editorBackground: "#0a0a0a",
          editorForeground: "#f0f0f0",
          customAccentColor: "#7c3aed",
        })
        addNotification("success", "Dark theme applied")
      },
      variant: "primary" as const
    },
    {
      icon: Download,
      label: "Export Settings",
      description: "Download your settings as JSON",
      action: () => {
        const dataStr = JSON.stringify(settings, null, 2)
        const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`
        const link = document.createElement('a')
        link.setAttribute('href', dataUri)
        link.setAttribute('download', 'vscode-ide-settings.json')
        link.click()
        addNotification("success", "Settings exported successfully")
      },
      variant: "secondary" as const
    },
    {
      icon: Upload,
      label: "Import Settings",
      description: "Upload settings from JSON file",
      action: () => {
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = '.json'
        input.onchange = (e) => {
          const file = (e.target as HTMLInputElement).files?.[0]
          if (file) {
            const reader = new FileReader()
            reader.onload = (event) => {
              try {
                const newSettings = JSON.parse(event.target?.result as string)
                updateSettings(newSettings)
                addNotification("success", "Settings imported successfully")
              } catch {
                addNotification("error", "Invalid settings file")
              }
            }
            reader.readAsText(file)
          }
        }
        input.click()
      },
      variant: "secondary" as const
    },
    {
      icon: Rocket,
      label: "Developer Setup",
      description: "Optimal settings for development",
      action: () => {
        updateSettings({
          fontSize: 13,
          tabSize: 2,
          lineNumbers: true,
          wordWrap: false,
          bracketPairColorization: true,
          autoSave: true,
          formatOnSave: true,
          minimap: true,
        })
        addNotification("success", "Developer setup applied")
      },
      variant: "primary" as const
    }
  ]

  return (
    <div className="p-6 font-noto">
      <div className="flex items-center gap-3 mb-6">
        <Rocket className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon
          return (
            <button
              key={index}
              onClick={action.action}
              className={`p-4 rounded-lg border transition-all duration-200 hover:scale-102 hover:shadow-md group ${
                action.variant === "primary" 
                  ? "bg-primary/10 border-primary/20 hover:bg-primary/15" 
                  : "bg-sidebar-accent/30 border-sidebar-border hover:bg-sidebar-accent/50"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${
                  action.variant === "primary" 
                    ? "bg-primary/20 text-primary" 
                    : "bg-sidebar-accent text-sidebar-foreground"
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className={`font-medium text-sm ${
                  action.variant === "primary" ? "text-foreground" : "text-sidebar-foreground"
                }`}>
                  {action.label}
                </span>
              </div>
              <p className="text-xs text-muted-foreground text-left group-hover:text-foreground transition-colors">
                {action.description}
              </p>
            </button>
          )
        })}
      </div>

      {/* Current Settings Summary */}
      <div className="mt-8 p-4 bg-sidebar-accent/30 rounded-lg border border-sidebar-border">
        <h4 className="font-medium text-sm text-foreground mb-3">Current Settings Summary</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-muted-foreground">Theme:</span>
            <span className="ml-1 text-foreground font-medium">{settings.theme}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Font Size:</span>
            <span className="ml-1 text-foreground font-medium">{settings.fontSize}px</span>
          </div>
          <div>
            <span className="text-muted-foreground">Tab Size:</span>
            <span className="ml-1 text-foreground font-medium">{settings.tabSize}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Minimap:</span>
            <span className="ml-1 text-foreground font-medium">{settings.minimap ? "On" : "Off"}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
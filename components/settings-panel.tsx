"use client"

import { Type, Zap, Palette, Monitor, Code2, Bell, Keyboard } from "lucide-react"
import { useState } from "react"
import { useEditorStore } from "@/lib/store"

export function SettingsPanel() {
  const { settings, updateSettings } = useEditorStore()
  const [activeTab, setActiveTab] = useState<
    "editor" | "theme" | "appearance" | "behavior" | "advanced" | "accessibility" | "keyboard"
  >("editor")

  const settingGroups = [
    {
      name: "Editor",
      icon: Type,
      id: "editor",
      items: [
        { key: "fontSize", label: "Font Size", type: "slider", value: settings.fontSize, min: 10, max: 32, unit: "px" },
        { key: "tabSize", label: "Tab Size", type: "number", value: settings.tabSize, min: 1, max: 8 },
        { key: "lineNumbers", label: "Line Numbers", type: "checkbox", value: settings.lineNumbers },
        { key: "wordWrap", label: "Word Wrap", type: "checkbox", value: settings.wordWrap },
        { key: "smoothScroll", label: "Smooth Scroll", type: "checkbox", value: settings.smoothScroll },
        {
          key: "cursorBlinking",
          label: "Cursor Blinking",
          type: "select",
          value: settings.cursorBlinking,
          options: ["blink", "smooth", "phase", "expand", "solid"],
        },
        { key: "fontLigatures", label: "Font Ligatures", type: "checkbox", value: settings.fontLigatures },
        {
          key: "renderWhitespace",
          label: "Render Whitespace",
          type: "select",
          value: settings.renderWhitespace,
          options: ["none", "boundary", "selection", "all"],
        },
      ],
    },
    {
      name: "Theme",
      icon: Palette,
      id: "theme",
      items: [
        { key: "theme", label: "Theme", type: "select", value: settings.theme, options: ["dark", "light", "auto"] },
        { key: "editorBackground", label: "Background Color", type: "color", value: settings.editorBackground },
        { key: "editorForeground", label: "Text Color", type: "color", value: settings.editorForeground },
        { key: "customAccentColor", label: "Accent Color", type: "color", value: settings.customAccentColor },
        { key: "minimap", label: "Minimap", type: "checkbox", value: settings.minimap },
      ],
    },
    {
      name: "Appearance",
      icon: Monitor,
      id: "appearance",
      items: [
        {
          key: "bracketPairColorization",
          label: "Bracket Pair Colorization",
          type: "checkbox",
          value: settings.bracketPairColorization,
        },
        {
          key: "renderControlCharacters",
          label: "Render Control Characters",
          type: "checkbox",
          value: settings.renderControlCharacters,
        },
        { key: "lightbulb", label: "Lightbulb (Quick Fix)", type: "checkbox", value: settings.lightbulb },
        {
          key: "wordHighlight",
          label: "Highlight Word on Click",
          type: "checkbox",
          value: settings.wordHighlight ?? true,
        },
      ],
    },
    {
      name: "Behavior",
      icon: Zap,
      id: "behavior",
      items: [
        { key: "autoSave", label: "Auto Save", type: "checkbox", value: settings.autoSave },
        { key: "formatOnSave", label: "Format on Save", type: "checkbox", value: settings.formatOnSave },
        {
          key: "codeActionsOnSave",
          label: "Code Actions on Save",
          type: "checkbox",
          value: settings.codeActionsOnSave,
        },
        {
          key: "trimTrailingWhitespace",
          label: "Trim Trailing Whitespace",
          type: "checkbox",
          value: settings.trimTrailingWhitespace ?? false,
        },
        {
          key: "insertFinalNewline",
          label: "Insert Final Newline",
          type: "checkbox",
          value: settings.insertFinalNewline ?? false,
        },
      ],
    },
    {
      name: "Advanced",
      icon: Code2,
      id: "advanced",
      items: [
        {
          key: "emmet",
          label: "Enable Emmet",
          type: "checkbox",
          value: settings.emmet ?? true,
        },
        {
          key: "acceptSuggestionOnCommitCharacter",
          label: "Accept Suggestion on Commit Character",
          type: "checkbox",
          value: settings.acceptSuggestionOnCommitCharacter ?? true,
        },
        {
          key: "multiCursorModifier",
          label: "Multi Cursor Modifier",
          type: "select",
          value: settings.multiCursorModifier ?? "alt",
          options: ["alt", "ctrl", "cmd"],
        },
        {
          key: "quickSuggestionsDelay",
          label: "Quick Suggestions Delay (ms)",
          type: "number",
          value: settings.quickSuggestionsDelay ?? 10,
          min: 0,
          max: 5000,
        },
      ],
    },
    {
      name: "Notifications",
      icon: Bell,
      id: "accessibility",
      items: [
        {
          key: "notifications",
          label: "Enable Notifications",
          type: "checkbox",
          value: settings.notifications ?? true,
        },
        {
          key: "notificationSounds",
          label: "Notification Sounds",
          type: "checkbox",
          value: settings.notificationSounds ?? false,
        },
      ],
    },
    {
      name: "Keyboard",
      icon: Keyboard,
      id: "keyboard",
      items: [
        {
          key: "keyboardLayout",
          label: "Keyboard Layout",
          type: "select",
          value: settings.keyboardLayout ?? "us",
          options: ["us", "azerty", "dvorak", "colemak"],
        },
      ],
    },
  ]

  const handleSettingChange = (key: string, value: any) => {
    updateSettings({ [key]: value })
  }

  const activeGroup = settingGroups.find((g) => g.id === activeTab)

  return (
    <div className="flex h-full bg-sidebar text-sidebar-foreground">
      {/* Left panel with category tabs */}
      <div className="w-48 border-r border-sidebar-border overflow-y-auto bg-sidebar">
        {settingGroups.map((group) => {
          const Icon = group.icon
          return (
            <button
              key={group.id}
              onClick={() => setActiveTab(group.id as any)}
              className={`w-full px-4 py-3 flex items-center gap-3 text-xs font-medium transition-all text-left ${
                activeTab === group.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground border-l-2 border-sidebar-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
            >
              <Icon size={16} />
              <span>{group.name}</span>
            </button>
          )
        })}
      </div>

      {/* Right panel with settings */}
      <div className="flex-1 overflow-y-auto p-6 bg-sidebar">
        {activeGroup && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-sidebar-foreground">{activeGroup.name} Settings</h2>
            <div className="space-y-4">
              {activeGroup.items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 p-3 rounded-lg hover:bg-sidebar-accent/50 transition"
                >
                  <label className="text-sm text-sidebar-foreground font-medium flex-1">{item.label}</label>

                  {item.type === "checkbox" && (
                    <input
                      type="checkbox"
                      checked={item.value}
                      onChange={(e) => handleSettingChange(item.key, e.target.checked)}
                      className="w-4 h-4 rounded accent-sidebar-primary cursor-pointer"
                    />
                  )}

                  {item.type === "number" && (
                    <input
                      type="number"
                      value={item.value}
                      min={item.min}
                      max={item.max}
                      onChange={(e) => handleSettingChange(item.key, Number(e.target.value))}
                      className="w-16 px-2 py-1 bg-sidebar text-sidebar-foreground border border-sidebar-border rounded text-xs"
                    />
                  )}

                  {item.type === "slider" && (
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        value={item.value}
                        min={item.min}
                        max={item.max}
                        onChange={(e) => handleSettingChange(item.key, Number(e.target.value))}
                        className="w-24 h-1 bg-sidebar-accent rounded-lg appearance-none cursor-pointer accent-sidebar-primary"
                      />
                      <span className="text-xs text-sidebar-foreground/60 w-10 text-right">
                        {item.value}
                        {item.unit || ""}
                      </span>
                    </div>
                  )}

                  {item.type === "select" && (
                    <select
                      value={item.value}
                      onChange={(e) => handleSettingChange(item.key, e.target.value)}
                      className="px-2 py-1 bg-sidebar-accent text-sidebar-foreground border border-sidebar-border rounded text-xs"
                    >
                      {item.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt.charAt(0).toUpperCase() + opt.slice(1)}
                        </option>
                      ))}
                    </select>
                  )}

                  {item.type === "color" && (
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={item.value}
                        onChange={(e) => handleSettingChange(item.key, e.target.value)}
                        className="w-10 h-8 rounded cursor-pointer border border-sidebar-border"
                      />
                      <span className="text-xs text-sidebar-foreground/60 font-mono">{item.value}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

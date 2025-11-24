"use client"

import { useEditorStore } from "@/lib/store"

export function Minimap() {
  const { settings } = useEditorStore()

  if (!settings.minimap) return null

  return (
    <div className="w-20 bg-sidebar font-noto border-l border-sidebar-border hidden lg:flex flex-col items-center justify-start py-2 px-1 overflow-hidden">
      <div className="w-full h-64 bg-sidebar-accent/20 rounded text-xs text-muted-foreground flex items-center justify-center opacity-30">
        <span className="text-[8px]">code minimap</span>
      </div>
    </div>
  )
}

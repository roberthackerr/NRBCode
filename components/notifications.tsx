"use client"
import { useEditorStore } from "@/lib/store"
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from "lucide-react"

export function Notifications() {
  const { notifications, removeNotification } = useEditorStore()

  return (
    <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50 pointer-events-none">
      {notifications.map((notif) => {
        const IconComponent = {
          error: AlertCircle,
          success: CheckCircle,
          info: Info,
          warning: AlertTriangle,
        }[notif.type]

        setTimeout(() => {
          removeNotification(notif.id)
        }, 5000)

        return (
          <div
            key={notif.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm pointer-events-auto ${
              {
                error: "bg-destructive text-destructive-foreground",
                success: "bg-green-600 text-white",
                info: "bg-blue-600 text-white",
                warning: "bg-yellow-600 text-white",
              }[notif.type]
            }`}
          >
            <IconComponent size={16} />
            <span className="flex-1">{notif.message}</span>
            <button onClick={() => removeNotification(notif.id)} className="p-1 hover:bg-white/20 rounded">
              <X size={14} />
            </button>
          </div>
        )
      })}
    </div>
  )
}

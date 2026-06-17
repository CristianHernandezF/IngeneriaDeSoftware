/**
 * NubeMédica — Notifications Page
 * Design: Clínica Nórdica — lista de notificaciones con estados de lectura
 */
import { useApp } from "@/contexts/AppContext";
import { Bell, Calendar, AlertCircle, Settings, CheckCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const TYPE_CONFIG = {
  appointment: { icon: Calendar, color: "text-blue-600", bg: "bg-blue-50", label: "Cita" },
  reminder: { icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50", label: "Recordatorio" },
  system: { icon: Settings, color: "text-slate-500", bg: "bg-slate-100", label: "Sistema" },
};

export default function Notifications() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();
  const unread = notifications.filter(n => !n.read).length;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Notificaciones</h1>
          <p className="text-sm text-slate-500">
            {unread > 0 ? `${unread} sin leer` : "Todas leídas"}
          </p>
        </div>
        {unread > 0 && (
          <Button
            variant="outline"
            onClick={markAllNotificationsRead}
            className="h-9 px-3 text-xs gap-1.5"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            Marcar todas como leídas
          </Button>
        )}
      </div>

      {/* Notifications list */}
      <div className="nm-card overflow-hidden">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-6">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-3">
              <Bell className="w-5 h-5 text-slate-400" />
            </div>
            <p className="text-sm font-medium text-slate-600">Sin notificaciones</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {notifications.map((notif, i) => {
              const config = TYPE_CONFIG[notif.type];
              const Icon = config.icon;
              return (
                <div
                  key={notif.id}
                  className={`flex items-start gap-4 px-5 py-4 nm-transition cursor-pointer fade-in-up ${
                    !notif.read ? "bg-blue-50/40 hover:bg-blue-50/60" : "hover:bg-slate-50"
                  }`}
                  style={{ animationDelay: `${i * 40}ms` }}
                  onClick={() => markNotificationRead(notif.id)}
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${config.bg}`}>
                    <Icon className={`w-4 h-4 ${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className={`text-sm font-medium ${!notif.read ? "text-slate-900" : "text-slate-700"}`}>
                          {notif.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">{notif.message}</p>
                      </div>
                      {!notif.read && (
                        <span className="w-2 h-2 rounded-full shrink-0 mt-1.5" style={{ background: "oklch(0.51 0.22 260)" }} />
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${config.bg} ${config.color}`}>
                        {config.label}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-slate-400">
                        <Clock className="w-2.5 h-2.5" />
                        {notif.time}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * NubeMédica — Sidebar Component
 * Design: Clínica Nórdica — sidebar clara con acentos azules
 * Línea azul de 3px como indicador de ítem activo
 */
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import {
  LayoutDashboard, Calendar, Users, Bell, LogOut, CloudCog, X, Menu,
  ChevronRight, Stethoscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const NAV_ITEMS = [
  { id: "dashboard", label: "Panel Principal", icon: LayoutDashboard },
  { id: "agenda", label: "Agenda", icon: Calendar },
  { id: "patients", label: "Pacientes", icon: Users },
  { id: "notifications", label: "Notificaciones", icon: Bell },
];

interface SidebarProps {
  mobile?: boolean;
}

export default function Sidebar({ mobile = false }: SidebarProps) {
  const { activeModule, setActiveModule, logout, currentUser, notifications, sidebarOpen, setSidebarOpen } = useApp();
  const unreadCount = notifications.filter(n => !n.read).length;
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleNav = (id: string) => {
    setActiveModule(id);
    if (mobile) setSidebarOpen(false);
  };

  const handleLogout = () => {
    setShowLogoutConfirm(false);
    logout();
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          flex flex-col bg-white border-r border-slate-100 z-50
          ${mobile
            ? `fixed inset-y-0 left-0 w-64 transform transition-transform duration-250 ease-out
               ${sidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}`
            : "w-60 shrink-0 sticky top-0 h-screen"
          }
        `}
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "oklch(0.51 0.22 260)" }}
            >
              <CloudCog className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-sm font-bold text-slate-900 tracking-tight">NubeMédica</span>
              <p className="text-[10px] text-slate-400 leading-none mt-0.5">Sistema Clínico</p>
            </div>
          </div>
          {mobile && (
            <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-slate-600 nm-transition">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* User card */}
        <div className="px-4 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3 bg-slate-50 rounded-lg px-3 py-2.5">
            <div className="nm-avatar w-9 h-9 text-xs shrink-0">
              {currentUser?.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-800 truncate">{currentUser?.name}</p>
              <p className="text-[10px] text-slate-500 truncate">{currentUser?.specialty}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">Módulos</p>
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            const isNotif = item.id === "notifications";
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium nm-transition
                  ${isActive
                    ? "bg-blue-50 text-blue-700 font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }
                `}
                style={isActive ? { borderLeft: "3px solid oklch(0.51 0.22 260)", paddingLeft: "calc(0.75rem - 3px)" } : {}}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                <span className="flex-1 text-left">{item.label}</span>
                {isNotif && unreadCount > 0 && (
                  <span
                    className="text-[10px] font-bold text-white rounded-full w-4 h-4 flex items-center justify-center"
                    style={{ background: "oklch(0.51 0.22 260)" }}
                  >
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
                {isActive && <ChevronRight className="w-3 h-3 text-blue-400" />}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-3 py-4 border-t border-slate-100">
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 nm-transition"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Cerrar sesión</span>
          </button>
          <p className="text-[10px] text-slate-300 text-center mt-3">v1.0.0 · NubeMédica</p>
        </div>
      </aside>

      {/* Logout confirmation modal */}
      <Dialog open={showLogoutConfirm} onOpenChange={setShowLogoutConfirm}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirmar cierre de sesión</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas cerrar sesión? Tendrás que ingresar nuevamente tus credenciales.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 justify-end pt-4">
            <Button
              variant="outline"
              onClick={() => setShowLogoutConfirm(false)}
              className="px-6"
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleLogout}
              className="px-6"
            >
              Cerrar sesión
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

// Mobile top bar
export function MobileTopBar() {
  const { activeModule, setSidebarOpen, notifications } = useApp();
  const unreadCount = notifications.filter(n => !n.read).length;
  const moduleNames: Record<string, string> = {
    dashboard: "Panel Principal",
    agenda: "Agenda",
    patients: "Pacientes",
    notifications: "Notificaciones",
  };

  return (
    <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(true)}
          className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 nm-transition"
        >
          <Menu className="w-5 h-5 text-slate-600" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: "oklch(0.51 0.22 260)" }}>
            <CloudCog className="w-3 h-3 text-white" />
          </div>
          <span className="text-sm font-bold text-slate-900">{moduleNames[activeModule] || "NubeMédica"}</span>
        </div>
      </div>
      {unreadCount > 0 && (
        <span
          className="text-[10px] font-bold text-white rounded-full w-5 h-5 flex items-center justify-center"
          style={{ background: "oklch(0.51 0.22 260)" }}
        >
          {unreadCount}
        </span>
      )}
    </div>
  );
}

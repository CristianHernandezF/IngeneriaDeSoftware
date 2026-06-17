/**
 * NubeMédica — Dashboard Page
 * Design: Clínica Nórdica — vista rápida del día, estadísticas y acciones rápidas
 */
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import {
  Calendar, Users, Clock, Plus, Video, ChevronRight,
  TrendingUp, CheckCircle2, AlertCircle, XCircle,
} from "lucide-react";
import NewAppointmentModal from "@/components/modals/NewAppointmentModal";

const DASH_ILLUS_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663654624123/ff2y5axif4AhM9WzNvZMcs/dashboard-illustration-e2S8A6y7fEEcDPDuahAWgJ.webp";

function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${period}`;
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Buenos días";
  if (h < 18) return "Buenas tardes";
  return "Buenas noches";
}

const STATUS_CONFIG = {
  confirmed: { label: "Confirmada", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
  pending: { label: "Pendiente", icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50" },
  cancelled: { label: "Cancelada", icon: XCircle, color: "text-red-500", bg: "bg-red-50" },
};

export default function Dashboard() {
  const { appointments, patients, currentUser, setActiveModule } = useApp();
  const [showNewAppt, setShowNewAppt] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const todayAppts = appointments
    .filter(a => a.date === today)
    .sort((a, b) => a.time.localeCompare(b.time));

  const medicalToday = todayAppts.filter(a => a.type === "medical");
  const confirmedToday = todayAppts.filter(a => a.status === "confirmed").length;
  const pendingToday = todayAppts.filter(a => a.status === "pending").length;

  // Next appointment
  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
  const nextAppt = todayAppts.find(a => a.time >= currentTime && a.status !== "cancelled");

  const stats = [
    { label: "Citas hoy", value: todayAppts.length, sub: `${confirmedToday} confirmadas`, icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Pacientes", value: patients.length, sub: "+2 este mes", icon: Users, color: "text-violet-600", bg: "bg-violet-50" },
    { label: "Pendientes", value: pendingToday, sub: "requieren confirmación", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Consultas médicas", value: medicalToday.length, sub: "programadas hoy", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 gap-4">
        <div>
          <p className="text-sm text-slate-500 mb-1">{getGreeting()},</p>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{currentUser?.name}</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {new Date().toLocaleDateString("es-CL", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <Button
          onClick={() => setShowNewAppt(true)}
          className="h-11 px-5 font-semibold text-sm gap-2 shadow-sm nm-transition shrink-0"
          style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
        >
          <Plus className="w-4 h-4" />
          Nueva Cita
        </Button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={i}
              className="nm-card p-4 fade-in-up"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${s.bg}`}>
                  <Icon className={`w-4 h-4 ${s.color}`} />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900 mb-0.5">{s.value}</p>
              <p className="text-xs font-medium text-slate-700">{s.label}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{s.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's appointments */}
        <div className="lg:col-span-2">
          <div className="nm-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Citas de hoy</h2>
                <p className="text-xs text-slate-500">{todayAppts.length} programadas</p>
              </div>
              <button
                onClick={() => setActiveModule("agenda")}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 nm-transition"
              >
                Ver agenda <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            {todayAppts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center px-6">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-3">
                  <Calendar className="w-5 h-5 text-slate-400" />
                </div>
                <p className="text-sm font-medium text-slate-600">Sin citas programadas</p>
                <p className="text-xs text-slate-400 mt-1">Haga clic en "Nueva Cita" para agregar una</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-50">
                {todayAppts.map((appt, i) => {
                  const status = STATUS_CONFIG[appt.status];
                  const StatusIcon = status.icon;
                  return (
                    <div
                      key={appt.id}
                      className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 nm-transition fade-in-up"
                      style={{ animationDelay: `${i * 40}ms` }}
                    >
                      {/* Time */}
                      <div className="w-16 shrink-0">
                        <p className="text-sm font-semibold text-slate-800 font-mono">{formatTime(appt.time)}</p>
                        <p className="text-[10px] text-slate-400">{appt.duration}min</p>
                      </div>

                      {/* Color indicator */}
                      <div
                        className="w-1 h-10 rounded-full shrink-0"
                        style={{ background: appt.type === "medical" ? "oklch(0.51 0.22 260)" : "oklch(0.55 0.18 300)" }}
                      />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800 truncate">{appt.title}</p>
                        {appt.patientName && (
                          <p className="text-xs text-slate-500 truncate">{appt.patientName}</p>
                        )}
                      </div>

                      {/* Badges */}
                      <div className="flex items-center gap-2 shrink-0">
                        {appt.videoLink && (
                          <span className="flex items-center gap-1 text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                            <Video className="w-2.5 h-2.5" />
                            Video
                          </span>
                        )}
                        <span className={`flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full ${status.bg} ${status.color}`}>
                          <StatusIcon className="w-2.5 h-2.5" />
                          {status.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Next appointment */}
          {nextAppt && (
            <div
              className="nm-card p-5 fade-in-up"
              style={{ borderLeft: "3px solid oklch(0.51 0.22 260)" }}
            >
              <p className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider mb-2">Próxima cita</p>
              <p className="text-lg font-bold text-slate-900 mb-0.5">{formatTime(nextAppt.time)}</p>
              <p className="text-sm font-medium text-slate-700 mb-1">{nextAppt.title}</p>
              {nextAppt.patientName && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="nm-avatar w-6 h-6 text-[10px]">
                    {nextAppt.patientName.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <span className="text-xs text-slate-600">{nextAppt.patientName}</span>
                </div>
              )}
              {nextAppt.videoLink && (
                <a
                  href={nextAppt.videoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center gap-2 text-xs font-semibold text-white px-3 py-2 rounded-lg nm-transition"
                  style={{ background: "oklch(0.51 0.22 260)" }}
                >
                  <Video className="w-3.5 h-3.5" />
                  Unirse a videollamada
                </a>
              )}
            </div>
          )}

          {/* Quick actions */}
          <div className="nm-card p-5">
            <p className="text-xs font-semibold text-slate-700 mb-3">Acciones rápidas</p>
            <div className="space-y-2">
              {[
                { label: "Nueva cita", icon: Plus, action: () => setShowNewAppt(true), primary: true },
                { label: "Ver agenda", icon: Calendar, action: () => setActiveModule("agenda"), primary: false },
                { label: "Buscar paciente", icon: Users, action: () => setActiveModule("patients"), primary: false },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <button
                    key={i}
                    onClick={item.action}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium nm-transition ${
                      item.primary
                        ? "text-white"
                        : "text-slate-700 bg-slate-50 hover:bg-slate-100"
                    }`}
                    style={item.primary ? { background: "oklch(0.51 0.22 260)" } : {}}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Illustration */}
          <div className="nm-card overflow-hidden">
            <img
              src={DASH_ILLUS_URL}
              alt="Dashboard NubeMédica"
              className="w-full h-40 object-cover object-top"
            />
          </div>
        </div>
      </div>

      {showNewAppt && <NewAppointmentModal onClose={() => setShowNewAppt(false)} />}
    </div>
  );
}

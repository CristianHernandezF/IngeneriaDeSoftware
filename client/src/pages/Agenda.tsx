/**
 * NubeMédica — Agenda Page
 * Design: Clínica Nórdica — calendario multi-vista con código de colores
 * Vistas: Mensual, Semanal, Diaria
 * Colores: Azul = citas médicas, Violeta = actividades personales
 */
import { useState, useMemo } from "react";
import { useApp } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft, ChevronRight, Plus, Video, Clock,
  Calendar, LayoutGrid, List, Filter, Eye, EyeOff,
} from "lucide-react";
import NewAppointmentModal from "@/components/modals/NewAppointmentModal";
import { toast } from "sonner";

type ViewMode = "month" | "week" | "day";

const DAYS_ES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MONTHS_ES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
}

function isSameDay(d1: Date, d2: Date) {
  return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
}

function dateToStr(d: Date) {
  return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, "0")}-${d.getDate().toString().padStart(2, "0")}`;
}

export default function Agenda() {
  const { appointments, deleteAppointment } = useApp();
  const [viewMode, setViewMode] = useState<ViewMode>("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showNewAppt, setShowNewAppt] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showMedical, setShowMedical] = useState(true);
  const [showPersonal, setShowPersonal] = useState(true);
  const [selectedAppt, setSelectedAppt] = useState<string | null>(null);
  const [editingAppt, setEditingAppt] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filteredAppts = useMemo(() =>
    appointments.filter(a =>
      (a.type === "medical" && showMedical) ||
      (a.type === "personal" && showPersonal)
    ), [appointments, showMedical, showPersonal]);

  const getApptsByDate = (dateStr: string) =>
    filteredAppts.filter(a => a.date === dateStr).sort((a, b) => a.time.localeCompare(b.time));

  const handleDeleteAppt = (id: string) => {
    if (deleteConfirm === id) {
      deleteAppointment(id);
      setDeleteConfirm(null);
      setSelectedAppt(null);
      toast.success("Cita eliminada");
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  // Navigation
  const navigate = (dir: number) => {
    const d = new Date(currentDate);
    if (viewMode === "month") d.setMonth(d.getMonth() + dir);
    else if (viewMode === "week") d.setDate(d.getDate() + dir * 7);
    else d.setDate(d.getDate() + dir);
    setCurrentDate(d);
  };

  const goToday = () => setCurrentDate(new Date());

  // Month view
  const monthDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days: (Date | null)[] = [];
    for (let i = 0; i < firstDay.getDay(); i++) days.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++) days.push(new Date(year, month, d));
    return days;
  }, [currentDate]);

  // Week view
  const weekDays = useMemo(() => {
    const d = new Date(currentDate);
    const day = d.getDay();
    const start = new Date(d);
    start.setDate(d.getDate() - day);
    return Array.from({ length: 7 }, (_, i) => { const dd = new Date(start); dd.setDate(start.getDate() + i); return dd; });
  }, [currentDate]);

  const today = new Date();
  const todayStr = dateToStr(today);

  const headerTitle = useMemo(() => {
    if (viewMode === "month") return `${MONTHS_ES[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    if (viewMode === "week") {
      const start = weekDays[0];
      const end = weekDays[6];
      if (start.getMonth() === end.getMonth()) return `${start.getDate()} – ${end.getDate()} ${MONTHS_ES[start.getMonth()]} ${start.getFullYear()}`;
      return `${start.getDate()} ${MONTHS_ES[start.getMonth()]} – ${end.getDate()} ${MONTHS_ES[end.getMonth()]} ${end.getFullYear()}`;
    }
    return currentDate.toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }, [viewMode, currentDate, weekDays]);

  const selectedApptData = appointments.find(a => a.id === selectedAppt);

  const AppointmentChip = ({ appt, compact = false }: { appt: typeof appointments[0], compact?: boolean }) => (
    <div
      className={`rounded px-1.5 py-0.5 text-white cursor-pointer nm-transition hover:opacity-80 ${compact ? "truncate" : ""}`}
      style={{ background: appt.type === "medical" ? "oklch(0.51 0.22 260)" : "oklch(0.55 0.18 300)", fontSize: "11px", fontWeight: 500 }}
      onClick={(e) => { e.stopPropagation(); setSelectedAppt(selectedAppt === appt.id ? null : appt.id); }}
      title={`${appt.time} — ${appt.title}${appt.patientName ? ` (${appt.patientName})` : ""}`}
    >
      {compact ? `${formatTime(appt.time)} ${appt.title}` : `${formatTime(appt.time)} ${appt.title}`}
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          {/* View mode */}
          <div className="flex bg-slate-100 rounded-lg p-0.5">
            {[
              { id: "month" as ViewMode, label: "Mensual", icon: LayoutGrid },
              { id: "week" as ViewMode, label: "Semanal", icon: Calendar },
              { id: "day" as ViewMode, label: "Diaria", icon: List },
            ].map(v => {
              const Icon = v.icon;
              return (
                <button
                  key={v.id}
                  onClick={() => setViewMode(v.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium nm-transition ${
                    viewMode === v.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{v.label}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-1">
            <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 nm-transition text-slate-600">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={goToday} className="px-3 h-8 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg nm-transition">
              Hoy
            </button>
            <button onClick={() => navigate(1)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 nm-transition text-slate-600">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-sm font-semibold text-slate-900 capitalize">{headerTitle}</h2>
        </div>

        <div className="flex items-center gap-2">
          {/* Filters */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
            <Filter className="w-3 h-3 text-slate-400" />
            <button
              onClick={() => setShowMedical(!showMedical)}
              className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded nm-transition ${showMedical ? "text-blue-700" : "text-slate-400"}`}
            >
              {showMedical ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              <span className="hidden sm:inline">Médicas</span>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: "oklch(0.51 0.22 260)" }} />
            </button>
            <div className="w-px h-4 bg-slate-200" />
            <button
              onClick={() => setShowPersonal(!showPersonal)}
              className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded nm-transition ${showPersonal ? "text-violet-700" : "text-slate-400"}`}
            >
              {showPersonal ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              <span className="hidden sm:inline">Personales</span>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: "oklch(0.55 0.18 300)" }} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {selectedAppt && (
              <>
                <Button
                  onClick={() => setEditingAppt(selectedAppt)}
                  variant="outline"
                  className="h-9 px-3 text-xs gap-1.5"
                >
                  Editar
                </Button>
                <Button
                  onClick={() => handleDeleteAppt(selectedAppt)}
                  className="h-9 px-3 text-xs gap-1.5"
                  style={{ background: deleteConfirm === selectedAppt ? "#DC2626" : "#EF4444", color: "white" }}
                >
                  {deleteConfirm === selectedAppt ? "Confirmar eliminación" : "Eliminar"}
                </Button>
              </>
            )}
            <Button
              onClick={() => setShowNewAppt(true)}
              className="h-9 px-4 text-xs font-semibold gap-1.5"
              style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
            >
              <Plus className="w-3.5 h-3.5" />
              Nueva Cita
            </Button>
          </div>
        </div>
      </div>

      {/* Calendar body */}
      <div className="flex-1 overflow-auto bg-white">
        {/* MONTH VIEW */}
        {viewMode === "month" && (
          <div className="min-w-[600px]">
            {/* Day headers */}
            <div className="grid grid-cols-7 border-b border-slate-100">
              {DAYS_ES.map(d => (
                <div key={d} className="py-2 text-center text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {d}
                </div>
              ))}
            </div>
            {/* Days grid */}
            <div className="grid grid-cols-7">
              {monthDays.map((day, i) => {
                if (!day) return <div key={`empty-${i}`} className="min-h-[100px] border-b border-r border-slate-50 bg-slate-50/50" />;
                const dateStr = dateToStr(day);
                const dayAppts = getApptsByDate(dateStr);
                const isToday = isSameDay(day, today);
                const isSelected = dateStr === selectedDate;
                return (
                  <div
                    key={dateStr}
                    className={`min-h-[100px] border-b border-r border-slate-100 p-1.5 cursor-pointer nm-transition ${
                      isToday ? "bg-blue-50/50" : isSelected ? "bg-slate-50" : "hover:bg-slate-50/70"
                    }`}
                    onClick={() => { setSelectedDate(dateStr); setViewMode("day"); setCurrentDate(day); }}
                  >
                    <div className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-semibold mb-1 ${
                      isToday ? "text-white" : "text-slate-700"
                    }`} style={isToday ? { background: "oklch(0.51 0.22 260)" } : {}}>
                      {day.getDate()}
                    </div>
                    <div className="space-y-0.5">
                      {dayAppts.slice(0, 3).map(appt => (
                        <AppointmentChip key={appt.id} appt={appt} compact />
                      ))}
                      {dayAppts.length > 3 && (
                        <div className="text-[10px] text-slate-500 font-medium pl-1">+{dayAppts.length - 3} más</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* WEEK VIEW */}
        {viewMode === "week" && (
          <div className="min-w-[700px]">
            <div className="grid grid-cols-7 border-b border-slate-100">
              {weekDays.map(day => {
                const isToday = isSameDay(day, today);
                return (
                  <div
                    key={dateToStr(day)}
                    className="py-3 text-center cursor-pointer hover:bg-slate-50 nm-transition"
                    onClick={() => { setCurrentDate(day); setViewMode("day"); }}
                  >
                    <p className="text-xs text-slate-500 uppercase tracking-wide">{DAYS_ES[day.getDay()]}</p>
                    <div className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-semibold mx-auto mt-1 ${
                      isToday ? "text-white" : "text-slate-800"
                    }`} style={isToday ? { background: "oklch(0.51 0.22 260)" } : {}}>
                      {day.getDate()}
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Time slots */}
            <div className="grid grid-cols-7">
              {weekDays.map(day => {
                const dateStr = dateToStr(day);
                const dayAppts = getApptsByDate(dateStr);
                const isToday = isSameDay(day, today);
                return (
                  <div
                    key={dateStr}
                    className={`min-h-[400px] border-r border-slate-100 p-2 space-y-1.5 ${isToday ? "bg-blue-50/30" : ""}`}
                  >
                    {dayAppts.length === 0 ? (
                      <div className="h-full flex items-center justify-center">
                        <p className="text-[10px] text-slate-300">Sin citas</p>
                      </div>
                    ) : (
                      dayAppts.map(appt => (
                        <div
                          key={appt.id}
                          className="rounded-lg p-2 text-white cursor-pointer nm-transition hover:opacity-90"
                          style={{ background: appt.type === "medical" ? "oklch(0.51 0.22 260)" : "oklch(0.55 0.18 300)" }}
                          onClick={() => setSelectedAppt(selectedAppt === appt.id ? null : appt.id)}
                        >
                          <p className="text-[10px] font-semibold">{formatTime(appt.time)}</p>
                          <p className="text-xs font-medium leading-tight mt-0.5 truncate">{appt.title}</p>
                          {appt.patientName && <p className="text-[10px] opacity-80 truncate">{appt.patientName}</p>}
                          {appt.videoLink && <Video className="w-3 h-3 mt-1 opacity-80" />}
                        </div>
                      ))
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* DAY VIEW */}
        {viewMode === "day" && (
          <div className="max-w-2xl mx-auto p-6">
            <div className="space-y-2">
              {getApptsByDate(dateToStr(currentDate)).length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <Calendar className="w-6 h-6 text-slate-400" />
                  </div>
                  <p className="text-sm font-medium text-slate-600">Sin citas para este día</p>
                  <p className="text-xs text-slate-400 mt-1">Haga clic en "Nueva Cita" para agregar una</p>
                  <Button
                    onClick={() => setShowNewAppt(true)}
                    className="mt-4 h-9 px-4 text-xs font-semibold gap-1.5"
                    style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Nueva Cita
                  </Button>
                </div>
              ) : (
                getApptsByDate(dateToStr(currentDate)).map((appt, i) => (
                  <div
                    key={appt.id}
                    className="flex gap-4 nm-card p-4 fade-in-up"
                    style={{ animationDelay: `${i * 50}ms`, borderLeft: `3px solid ${appt.type === "medical" ? "oklch(0.51 0.22 260)" : "oklch(0.55 0.18 300)"}` }}
                  >
                    <div className="w-16 shrink-0">
                      <p className="text-sm font-bold text-slate-800 font-mono">{formatTime(appt.time)}</p>
                      <p className="text-[10px] text-slate-400 flex items-center gap-0.5 mt-0.5">
                        <Clock className="w-2.5 h-2.5" />{appt.duration}min
                      </p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{appt.title}</p>
                          {appt.patientName && <p className="text-xs text-slate-500 mt-0.5">{appt.patientName}</p>}
                          {appt.notes && <p className="text-xs text-slate-400 mt-1 italic">{appt.notes}</p>}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-white"
                            style={{ background: appt.type === "medical" ? "oklch(0.51 0.22 260)" : "oklch(0.55 0.18 300)" }}
                          >
                            {appt.type === "medical" ? "Médica" : "Personal"}
                          </span>
                          <button
                            onClick={() => { deleteAppointment(appt.id); toast.success("Cita eliminada"); }}
                            className="text-slate-300 hover:text-red-400 nm-transition text-xs"
                            title="Eliminar cita"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                      {appt.videoLink && (
                        <a
                          href={appt.videoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 nm-transition"
                        >
                          <Video className="w-3.5 h-3.5" />
                          Unirse a videollamada
                        </a>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 px-6 py-3 border-t border-slate-100 bg-white">
        <span className="text-xs text-slate-400 font-medium">Leyenda:</span>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ background: "oklch(0.51 0.22 260)" }} />
          <span className="text-xs text-slate-600">Cita Médica</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ background: "oklch(0.55 0.18 300)" }} />
          <span className="text-xs text-slate-600">Actividad Personal</span>
        </div>
      </div>

      {showNewAppt && (
        <NewAppointmentModal
          onClose={() => setShowNewAppt(false)}
          defaultDate={viewMode === "day" ? dateToStr(currentDate) : undefined}
        />
      )}

      {editingAppt && selectedApptData && (
        <NewAppointmentModal
          onClose={() => setEditingAppt(null)}
          editAppointment={selectedApptData}
        />
      )}
    </div>
  );
}

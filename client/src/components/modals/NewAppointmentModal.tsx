/**
 * NubeMédica — NewAppointmentModal
 * Design: Clínica Nórdica — modal con fade-in, campos grandes, generador de link
 */
import { useState, useEffect } from "react";
import { useApp, type Appointment } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Video, Link2, Calendar, Clock, User, FileText, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
  onClose: () => void;
  defaultDate?: string;
  editAppointment?: Appointment;
}

export default function NewAppointmentModal({ onClose, defaultDate, editAppointment }: Props) {
  const { patients, addAppointment, updateAppointment } = useApp();
  const [form, setForm] = useState({
    patientId: editAppointment?.patientId || "",
    title: editAppointment?.title || "",
    date: editAppointment?.date || defaultDate || new Date().toISOString().split("T")[0],
    time: editAppointment?.time || "09:00",
    duration: editAppointment?.duration?.toString() || "30",
    type: editAppointment?.type || ("medical" as "medical" | "personal"),
    notes: editAppointment?.notes || "",
    videoLink: editAppointment?.videoLink || "",
  });
  const [isGeneratingLink, setIsGeneratingLink] = useState(false);
  const [linkGenerated, setLinkGenerated] = useState(!!editAppointment?.videoLink);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editAppointment?.videoLink) {
      setLinkGenerated(true);
    }
  }, [editAppointment]);

  const selectedPatient = patients.find(p => p.id === form.patientId);

  const sanitizeInput = (input: string): string => {
    // Para título y notas: solo letras, números, espacios, guiones
    return input.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s-]/g, "");
  };

  const handleChange = (field: string, value: string) => {
    let sanitized = value;
    if (field === 'title' || field === 'notes') {
      sanitized = sanitizeInput(value);
    }
    setForm(prev => ({ ...prev, [field]: sanitized }));
  };

  const generateVideoLink = async () => {
    setIsGeneratingLink(true);
    await new Promise(r => setTimeout(r, 1200));
    const roomId = Math.random().toString(36).substring(2, 10).toUpperCase();
    const link = `https://meet.nubemedica.cl/sala-${roomId}`;
    setForm(prev => ({ ...prev, videoLink: link }));
    setIsGeneratingLink(false);
    setLinkGenerated(true);
    toast.success("Link de videollamada generado");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.date || !form.time) {
      toast.error("Complete los campos requeridos");
      return;
    }
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 500));
    
    const appointmentData = {
      patientId: form.patientId || undefined,
      patientName: selectedPatient?.name.split(" ").slice(0, 2).join(" ") || undefined,
      title: form.title,
      date: form.date,
      time: form.time,
      duration: parseInt(form.duration),
      type: form.type,
      status: editAppointment?.status || "pending" as const,
      notes: form.notes || undefined,
      videoLink: form.videoLink || undefined,
    };

    try {
      let result;
      if (editAppointment) {
        result = await updateAppointment(editAppointment.id, appointmentData);
      } else {
        result = await addAppointment(appointmentData);
      }
      
      if (result.success) {
        toast.success(result.message);
        setIsSubmitting(false);
        onClose();
      } else {
        toast.error(result.message);
        setIsSubmitting(false);
      }
    } catch (error) {
      toast.error("Error al guardar la cita");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg modal-animate overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">{editAppointment ? "Editar Cita" : "Nueva Cita"}</h2>
            <p className="text-xs text-slate-500">{editAppointment ? "Modifique los datos de la cita" : "Complete los datos para agendar"}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 nm-transition text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Type selector */}
          <div className="flex gap-2">
            {[
              { value: "medical", label: "Cita Médica", color: "oklch(0.51 0.22 260)" },
              { value: "personal", label: "Actividad Personal", color: "oklch(0.55 0.18 300)" },
            ].map(t => (
              <button
                key={t.value}
                type="button"
                onClick={() => handleChange("type", t.value)}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold nm-transition border-2 ${
                  form.type === t.value ? "text-white" : "text-slate-600 bg-slate-50 border-slate-200"
                }`}
                style={form.type === t.value ? { background: t.color, borderColor: t.color } : {}}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Patient (only for medical) */}
          {form.type === "medical" && (
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                Paciente
              </Label>
              <select
                value={form.patientId}
                onChange={e => handleChange("patientId", e.target.value)}
                className="w-full h-10 px-3 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 nm-transition"
              >
                <option value="">Seleccionar paciente...</option>
                {patients.map(p => (
                  <option key={p.id} value={p.id}>{p.name} — {p.rut}</option>
                ))}
              </select>
            </div>
          )}

          {/* Title */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              Motivo / Título <span className="text-red-400">*</span>
            </Label>
            <Input
              value={form.title}
              onChange={e => handleChange("title", e.target.value.slice(0, 40))}
              placeholder={form.type === "medical" ? "Ej: Control mensual, Primera consulta..." : "Ej: Reunión, Almuerzo..."}
              className="h-10 text-sm border-slate-200 focus:border-blue-400"
              maxLength={40}
              required
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Fecha <span className="text-red-400">*</span>
              </Label>
              <Input
                type="date"
                value={form.date}
                onChange={e => handleChange("date", e.target.value)}
                className="h-10 text-sm border-slate-200 focus:border-blue-400"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                Hora <span className="text-red-400">*</span>
              </Label>
              <Input
                type="time"
                value={form.time}
                onChange={e => handleChange("time", e.target.value)}
                className="h-10 text-sm border-slate-200 focus:border-blue-400"
                required
              />
            </div>
          </div>

          {/* Duration */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-slate-700">Duración</Label>
            <select
              value={form.duration}
              onChange={e => handleChange("duration", e.target.value)}
              className="w-full h-10 px-3 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 nm-transition"
            >
              <option value="15">15 minutos</option>
              <option value="20">20 minutos</option>
              <option value="30">30 minutos</option>
              <option value="45">45 minutos</option>
              <option value="60">1 hora</option>
              <option value="90">1.5 horas</option>
              <option value="120">2 horas</option>
            </select>
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-slate-700">Notas (opcional)</Label>
            <textarea
              value={form.notes}
              onChange={e => handleChange("notes", e.target.value.slice(0, 40))}
              placeholder="Observaciones adicionales..."
              rows={2}
              maxLength={40}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 resize-none focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 nm-transition"
            />
          </div>

          {/* Video link generator */}
          {form.type === "medical" && (
            <div className="space-y-2 bg-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-semibold text-blue-700">Videollamada (opcional)</span>
              </div>
              {form.videoLink ? (
                <div className="flex items-center gap-2">
                  <div className="flex-1 flex items-center gap-2 bg-white border border-blue-200 rounded-lg px-3 py-2">
                    <Link2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <span className="text-xs text-blue-700 truncate font-mono">{form.videoLink}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  </div>
                  <button
                    type="button"
                    onClick={() => { setForm(prev => ({ ...prev, videoLink: "" })); setLinkGenerated(false); }}
                    className="text-xs text-slate-500 hover:text-red-500 nm-transition"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  onClick={generateVideoLink}
                  disabled={isGeneratingLink}
                  className="w-full h-9 text-xs font-semibold border-blue-200 text-blue-700 hover:bg-blue-100 bg-white"
                >
                  {isGeneratingLink ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Generando enlace...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Video className="w-3.5 h-3.5" />
                      Generar Link de Videollamada
                    </span>
                  )}
                </Button>
              )}
            </div>
          )}
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="h-10 px-4 text-sm"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="h-10 px-5 text-sm font-semibold"
            style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Guardando...
              </>
            ) : editAppointment ? "Actualizar Cita" : "Agendar Cita"}
          </Button>
        </div>
      </div>
    </div>
  );
}

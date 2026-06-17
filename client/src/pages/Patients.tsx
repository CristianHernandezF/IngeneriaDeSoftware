/**
 * NubeMédica — Patients Page
 * Design: Clínica Nórdica — lista de pacientes + ficha clínica digital
 * Incluye: buscador, tabla, editar/eliminar, ficha con historial y PDF
 */
import { useState, useMemo } from "react";
import { useApp, type Patient } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search, Plus, Edit2, Trash2, ChevronRight, ArrowLeft,
  FileText, Download, Phone, Mail, Calendar, Droplets,
  AlertTriangle, Activity, Pill, Clock, Video,
} from "lucide-react";
import NewPatientModal from "@/components/modals/NewPatientModal";
import { toast } from "sonner";

function calcAge(birthDate: string) {
  if (!birthDate) return "—";
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return `${age} años`;
}

function formatDate(dateStr: string) {
  if (!dateStr) return "—";
  return new Date(dateStr + "T12:00:00").toLocaleDateString("es-CL", { day: "2-digit", month: "short", year: "numeric" });
}

// Simple PDF generation via print
function downloadPatientPDF(patient: Patient) {
  const content = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Ficha Clínica — ${patient.name}</title>
      <style>
        body { font-family: 'Segoe UI', sans-serif; color: #0F172A; margin: 0; padding: 40px; }
        .header { border-bottom: 2px solid #2563EB; padding-bottom: 20px; margin-bottom: 24px; }
        .logo { color: #2563EB; font-size: 20px; font-weight: 700; margin-bottom: 4px; }
        h1 { font-size: 24px; margin: 0 0 4px; }
        .subtitle { color: #64748B; font-size: 13px; }
        .section { margin-bottom: 24px; }
        .section-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #64748B; border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; margin-bottom: 12px; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .field { margin-bottom: 8px; }
        .field-label { font-size: 11px; color: #94A3B8; font-weight: 600; }
        .field-value { font-size: 13px; color: #0F172A; font-weight: 500; }
        .tag { display: inline-block; background: #EFF6FF; color: #2563EB; border-radius: 4px; padding: 2px 8px; font-size: 11px; margin: 2px; }
        .tag-red { background: #FEF2F2; color: #DC2626; }
        .tag-green { background: #F0FDF4; color: #16A34A; }
        .consultation { border: 1px solid #E2E8F0; border-radius: 8px; padding: 12px; margin-bottom: 10px; }
        .cons-date { font-size: 11px; color: #64748B; font-weight: 600; }
        .cons-reason { font-size: 13px; font-weight: 700; margin: 4px 0; }
        .cons-detail { font-size: 12px; color: #475569; }
        .footer { margin-top: 40px; border-top: 1px solid #E2E8F0; padding-top: 16px; font-size: 11px; color: #94A3B8; text-align: center; }
        @media print { body { padding: 20px; } }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo">☁ NubeMédica</div>
        <h1>${patient.name}</h1>
        <div class="subtitle">Ficha Clínica Digital · Generada el ${new Date().toLocaleDateString("es-CL", { day: "2-digit", month: "long", year: "numeric" })}</div>
      </div>

      <div class="section">
        <div class="section-title">Datos Personales</div>
        <div class="grid">
          <div class="field"><div class="field-label">RUT</div><div class="field-value">${patient.rut}</div></div>
          <div class="field"><div class="field-label">Fecha de nacimiento</div><div class="field-value">${formatDate(patient.birthDate)} · ${calcAge(patient.birthDate)}</div></div>
          <div class="field"><div class="field-label">Teléfono</div><div class="field-value">${patient.phone}</div></div>
          <div class="field"><div class="field-label">Correo</div><div class="field-value">${patient.email || "—"}</div></div>
          <div class="field"><div class="field-label">Grupo sanguíneo</div><div class="field-value">${patient.bloodType || "Desconocido"}</div></div>
          <div class="field"><div class="field-label">Primera consulta</div><div class="field-value">${formatDate(patient.createdAt)}</div></div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Antecedentes Clínicos</div>
        <div class="field"><div class="field-label">Alergias</div><div>${patient.allergies?.length ? patient.allergies.map(a => `<span class="tag tag-red">${a}</span>`).join("") : "<span style='color:#94A3B8;font-size:12px'>Sin alergias registradas</span>"}</div></div>
        <div class="field" style="margin-top:8px"><div class="field-label">Condiciones crónicas</div><div>${patient.chronicConditions?.length ? patient.chronicConditions.map(c => `<span class="tag">${c}</span>`).join("") : "<span style='color:#94A3B8;font-size:12px'>Sin condiciones registradas</span>"}</div></div>
        <div class="field" style="margin-top:8px"><div class="field-label">Medicamentos actuales</div><div>${patient.medications?.length ? patient.medications.map(m => `<span class="tag tag-green">${m}</span>`).join("") : "<span style='color:#94A3B8;font-size:12px'>Sin medicamentos registrados</span>"}</div></div>
      </div>

      <div class="section">
        <div class="section-title">Historial de Atención (${patient.consultations?.length || 0} consultas)</div>
        ${patient.consultations?.length ? patient.consultations.map(c => `
          <div class="consultation">
            <div class="cons-date">${formatDate(c.date)}</div>
            <div class="cons-reason">${c.reason}</div>
            <div class="cons-detail"><strong>Diagnóstico:</strong> ${c.diagnosis}</div>
            <div class="cons-detail"><strong>Tratamiento:</strong> ${c.treatment}</div>
            ${c.notes ? `<div class="cons-detail" style="margin-top:4px;color:#64748B;font-style:italic">${c.notes}</div>` : ""}
          </div>
        `).join("") : "<p style='color:#94A3B8;font-size:12px'>Sin consultas registradas</p>"}
      </div>

      <div class="footer">Documento generado por NubeMédica · Sistema de Gestión Clínica Digital · Confidencial</div>
    </body>
    </html>
  `;

  const win = window.open("", "_blank");
  if (win) {
    win.document.write(content);
    win.document.close();
    setTimeout(() => { win.print(); }, 500);
  }
  toast.success("Ficha preparada para imprimir/descargar");
}

export default function Patients() {
  const { patients, deletePatient, setSelectedPatient, selectedPatient, appointments } = useApp();
  const [search, setSearch] = useState("");
  const [showNewPatient, setShowNewPatient] = useState(false);
  const [editPatient, setEditPatient] = useState<Patient | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = useMemo(() =>
    patients.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.rut.includes(search) ||
      p.email.toLowerCase().includes(search.toLowerCase())
    ), [patients, search]);

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      deletePatient(id);
      setDeleteConfirm(null);
      if (selectedPatient?.id === id) setSelectedPatient(null);
      toast.success("Paciente eliminado");
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  const patientAppts = useMemo(() =>
    selectedPatient
      ? appointments.filter(a => a.patientId === selectedPatient.id).sort((a, b) => b.date.localeCompare(a.date))
      : [],
    [selectedPatient, appointments]);

  // Patient detail view
  if (selectedPatient) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        {/* Back */}
        <button
          onClick={() => setSelectedPatient(null)}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 nm-transition mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a pacientes
        </button>

        {/* Header */}
        <div className="nm-card p-6 mb-6 fade-in-up" style={{ borderLeft: "3px solid oklch(0.51 0.22 260)" }}>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="nm-avatar w-14 h-14 text-lg">
                {selectedPatient.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">{selectedPatient.name}</h1>
                <p className="text-sm text-slate-500 font-mono mt-0.5">{selectedPatient.rut}</p>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  {selectedPatient.bloodType && (
                    <span className="flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                      <Droplets className="w-3 h-3" />{selectedPatient.bloodType}
                    </span>
                  )}
                  <span className="text-xs text-slate-500">{calcAge(selectedPatient.birthDate)}</span>
                  <span className="text-xs text-slate-500">{selectedPatient.gender === "M" ? "Masculino" : selectedPatient.gender === "F" ? "Femenino" : "Otro"}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => setEditPatient(selectedPatient)}
                className="h-9 px-3 text-xs gap-1.5"
              >
                <Edit2 className="w-3.5 h-3.5" />
                Editar
              </Button>
              <Button
                onClick={() => downloadPatientPDF(selectedPatient)}
                className="h-9 px-3 text-xs gap-1.5"
                style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
              >
                <Download className="w-3.5 h-3.5" />
                Descargar Ficha PDF
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Contact & Clinical data */}
          <div className="space-y-4">
            {/* Contact */}
            <div className="nm-card p-4">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">Contacto</p>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="text-sm text-slate-700">{selectedPatient.phone}</span>
                </div>
                {selectedPatient.email && (
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-sm text-slate-700 truncate">{selectedPatient.email}</span>
                  </div>
                )}
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="text-sm text-slate-700">{formatDate(selectedPatient.birthDate)}</span>
                </div>
              </div>
            </div>

            {/* Allergies */}
            <div className="nm-card p-4">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <AlertTriangle className="w-3 h-3 text-red-400" />
                Alergias
              </p>
              {selectedPatient.allergies?.length ? (
                <div className="flex flex-wrap gap-1.5">
                  {selectedPatient.allergies.map((a, i) => (
                    <span key={i} className="text-xs font-medium px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">{a}</span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">Sin alergias registradas</p>
              )}
            </div>

            {/* Chronic conditions */}
            <div className="nm-card p-4">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Activity className="w-3 h-3 text-blue-400" />
                Condiciones Crónicas
              </p>
              {selectedPatient.chronicConditions?.length ? (
                <div className="flex flex-wrap gap-1.5">
                  {selectedPatient.chronicConditions.map((c, i) => (
                    <span key={i} className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">{c}</span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">Sin condiciones registradas</p>
              )}
            </div>

            {/* Medications */}
            <div className="nm-card p-4">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Pill className="w-3 h-3 text-emerald-500" />
                Medicamentos Actuales
              </p>
              {selectedPatient.medications?.length ? (
                <div className="space-y-1">
                  {selectedPatient.medications.map((m, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span className="text-xs text-slate-700">{m}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">Sin medicamentos registrados</p>
              )}
            </div>
          </div>

          {/* Right: Consultation history */}
          <div className="lg:col-span-2">
            <div className="nm-card overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Historial de Atención</h3>
                  <p className="text-xs text-slate-500">{selectedPatient.consultations?.length || 0} consultas registradas</p>
                </div>
                <FileText className="w-4 h-4 text-slate-400" />
              </div>

              {!selectedPatient.consultations?.length ? (
                <div className="flex flex-col items-center justify-center py-12 text-center px-6">
                  <FileText className="w-8 h-8 text-slate-300 mb-3" />
                  <p className="text-sm text-slate-500">Sin consultas registradas</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-50">
                  {selectedPatient.consultations.map((c, i) => (
                    <div key={c.id} className="p-5 fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{c.reason}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3" />
                            {formatDate(c.date)}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">Diagnóstico</p>
                          <p className="text-xs text-slate-700">{c.diagnosis}</p>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-3">
                          <p className="text-[10px] font-semibold text-blue-400 uppercase tracking-wide mb-1">Tratamiento</p>
                          <p className="text-xs text-blue-800">{c.treatment}</p>
                        </div>
                        {c.notes && (
                          <p className="text-xs text-slate-500 italic px-1">{c.notes}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Upcoming appointments */}
              {patientAppts.length > 0 && (
                <div className="border-t border-slate-100 px-5 py-4">
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">Citas Agendadas</p>
                  <div className="space-y-2">
                    {patientAppts.slice(0, 3).map(a => (
                      <div key={a.id} className="flex items-center gap-3 bg-slate-50 rounded-lg px-3 py-2">
                        <div className="w-1 h-8 rounded-full" style={{ background: "oklch(0.51 0.22 260)" }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-slate-800 truncate">{a.title}</p>
                          <p className="text-[10px] text-slate-500">{formatDate(a.date)} · {a.time}</p>
                        </div>
                        {a.videoLink && <Video className="w-3.5 h-3.5 text-blue-500 shrink-0" />}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {editPatient && (
          <NewPatientModal editPatient={editPatient} onClose={() => setEditPatient(null)} />
        )}
      </div>
    );
  }

  // Patient list view
  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Pacientes</h1>
          <p className="text-sm text-slate-500">{patients.length} pacientes registrados</p>
        </div>
        <Button
          onClick={() => setShowNewPatient(true)}
          className="h-10 px-4 text-sm font-semibold gap-2"
          style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
        >
          <Plus className="w-4 h-4" />
          Agregar Paciente
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <Input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar por nombre, RUT o correo..."
          className="pl-9 h-10 text-sm border-slate-200 focus:border-blue-400 bg-white"
        />
      </div>

      {/* Table */}
      <div className="nm-card overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-12 gap-4 px-5 py-3 bg-slate-50 border-b border-slate-100 text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
          <div className="col-span-4">Paciente</div>
          <div className="col-span-2 hidden sm:block">RUT</div>
          <div className="col-span-2 hidden md:block">Teléfono</div>
          <div className="col-span-2 hidden lg:block">Última visita</div>
          <div className="col-span-2 lg:col-span-2">Acciones</div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-6">
            <Search className="w-8 h-8 text-slate-300 mb-3" />
            <p className="text-sm font-medium text-slate-600">
              {search ? `Sin resultados para "${search}"` : "Sin pacientes registrados"}
            </p>
            {!search && (
              <Button
                onClick={() => setShowNewPatient(true)}
                className="mt-4 h-9 px-4 text-xs font-semibold gap-1.5"
                style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
              >
                <Plus className="w-3.5 h-3.5" />
                Agregar primer paciente
              </Button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {filtered.map((patient, i) => (
              <div
                key={patient.id}
                className="grid grid-cols-12 gap-4 px-5 py-3.5 hover:bg-slate-50 nm-transition items-center fade-in-up"
                style={{ animationDelay: `${i * 30}ms` }}
              >
                {/* Name + avatar */}
                <div
                  className="col-span-4 flex items-center gap-3 cursor-pointer"
                  onClick={() => setSelectedPatient(patient)}
                >
                  <div className="nm-avatar w-8 h-8 text-xs shrink-0">
                    {patient.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate hover:text-blue-600 nm-transition">{patient.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{patient.email || "Sin correo"}</p>
                  </div>
                </div>

                {/* RUT */}
                <div className="col-span-2 hidden sm:block">
                  <span className="text-xs font-mono text-slate-600">{patient.rut}</span>
                </div>

                {/* Phone */}
                <div className="col-span-2 hidden md:block">
                  <span className="text-xs text-slate-600">{patient.phone}</span>
                </div>

                {/* Last visit */}
                <div className="col-span-2 hidden lg:block">
                  <span className="text-xs text-slate-500">{patient.lastVisit ? formatDate(patient.lastVisit) : "—"}</span>
                </div>

                {/* Actions */}
                <div className="col-span-8 sm:col-span-4 lg:col-span-2 flex items-center gap-1 justify-end">
                  <button
                    onClick={() => setSelectedPatient(patient)}
                    className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium px-2 py-1.5 rounded-lg hover:bg-blue-50 nm-transition"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Ver ficha</span>
                  </button>
                  <button
                    onClick={() => setEditPatient(patient)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-slate-100 nm-transition text-slate-400 hover:text-slate-700"
                    title="Editar"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(patient.id)}
                    className={`flex items-center justify-center rounded-lg nm-transition text-xs font-semibold ${
                      deleteConfirm === patient.id
                        ? "bg-red-600 text-white px-2 py-1.5 hover:bg-red-700"
                        : "w-7 h-7 hover:bg-red-50 text-slate-400 hover:text-red-500"
                    }`}
                    title={deleteConfirm === patient.id ? "Confirmar eliminación" : "Eliminar"}
                  >
                    {deleteConfirm === patient.id ? "Confirmar" : <Trash2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showNewPatient && <NewPatientModal onClose={() => setShowNewPatient(false)} />}
      {editPatient && <NewPatientModal editPatient={editPatient} onClose={() => setEditPatient(null)} />}
    </div>
  );
}

/*
 * NubeMédica — NewPatientModal
 * Design: Clínica Nórdica — flujo de registro de paciente con validación de RUT
 */
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, User, Phone, Mail, CreditCard, Calendar, Loader2, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

interface Props {
  onClose: () => void;
  editPatient?: import("@/contexts/AppContext").Patient;
}

type Step = "rut" | "form" | "success";

// ─── Sanitization ───────────────────────────────────────────────────────────

const sanitizeInput = (input: string, fieldType: 'name' | 'email' | 'phone' | 'rut' | 'text' = 'text'): string => {
  switch (fieldType) {
    case 'email':
      return input.replace(/[^a-zA-Z0-9@.\-_]/g, "");
    case 'phone':
      return input.replace(/[^0-9+\s-]/g, "");
    case 'rut':
      return input.replace(/[^0-9.\-kK]/g, "");
    case 'name':
      return input.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s-]/g, "");
    default:
      return input.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s-]/g, "");
  }
};

// ─── RUT Validation ───────────────────────────────────────────────────────────

const validateRUTFormat = (rut: string): boolean => {
  const rutRegex = /^(\d{1,2})\.?(\d{3})\.?(\d{3})-?([0-9K])$/;
  return rutRegex.test(rut);
};

const formatRUT = (rut: string): string => {
  const cleaned = rut.replace(/[.-]/g, "").toUpperCase();
  if (cleaned.length < 8) return cleaned;
  const body = cleaned.slice(0, -1);
  const dv = cleaned.slice(-1);
  return `${body.slice(0, 2)}.${body.slice(2, 5)}.${body.slice(5)}-${dv}`;
};

// ─── Field Component (extracted outside to prevent remounting) ───────────────

interface FieldProps {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  field: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const Field = ({ label, icon: Icon, field, type = "text", placeholder, required = false, value, onChange, error }: FieldProps) => (
  <div className="space-y-1.5">
    <Label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
      <Icon className="w-3.5 h-3.5 text-slate-400" />
      {label} {required && <span className="text-red-400">*</span>}
    </Label>
    <Input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      maxLength={40}
      className={`h-10 text-sm ${error ? "border-red-400 bg-red-50" : "border-slate-200 focus:border-blue-400"}`}
    />
    {error && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{error}</p>}
  </div>
);

export default function NewPatientModal({ onClose, editPatient }: Props) {
  const { addPatient, updatePatient, patients } = useApp();
  const isEdit = !!editPatient;

  // State management
  const [step, setStep] = useState<Step>(isEdit ? "form" : "rut");
  const [rutInput, setRutInput] = useState("");
  const [existingPatient, setExistingPatient] = useState<import("@/contexts/AppContext").Patient | null>(null);
  const [rutError, setRutError] = useState("");
  const [rutValidating, setRutValidating] = useState(false);

  const [form, setForm] = useState<{
    name: string;
    rut: string;
    phone: string;
    email: string;
    birthDate: string;
    gender: "M" | "F" | "O";
    bloodType: string;
    allergies: string;
    chronicConditions: string;
    medications: string;
  }>({
    name: editPatient?.name || "",
    rut: editPatient?.rut || "",
    phone: editPatient?.phone || "",
    email: editPatient?.email || "",
    birthDate: editPatient?.birthDate || "",
    gender: (editPatient?.gender || "M") as "M" | "F" | "O",
    bloodType: editPatient?.bloodType ?? "",
    allergies: editPatient?.allergies?.join(", ") || "",
    chronicConditions: editPatient?.chronicConditions?.join(", ") || "",
    medications: editPatient?.medications?.join(", ") || "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleRutSubmit = async () => {
    setRutError("");
    const sanitizedRut = sanitizeInput(rutInput, 'rut');
    const trimmedRut = sanitizedRut.trim();

    if (!trimmedRut) {
      setRutError("Ingrese un RUT");
      return;
    }

    if (!validateRUTFormat(trimmedRut)) {
      setRutError("Formato de RUT inválido (ej: 12.345.678-9)");
      return;
    }

    setRutValidating(true);
    await new Promise(r => setTimeout(r, 600)); // Simular validación

    const formattedRut = formatRUT(trimmedRut);
    const found = patients.find(p => p.rut === formattedRut);

    if (found) {
      setExistingPatient(found);
      setForm(prev => ({
        ...prev,
        name: found.name,
        rut: found.rut,
        phone: found.phone,
        email: found.email,
        birthDate: found.birthDate,
        gender: found.gender,
        bloodType: found.bloodType ?? "",
        allergies: found.allergies?.join(", ") || "",
        chronicConditions: found.chronicConditions?.join(", ") || "",
        medications: found.medications?.join(", ") || "",
      }));
    } else {
      setExistingPatient(null);
      setForm(prev => ({
        ...prev,
        rut: formattedRut,
        name: "",
        phone: "",
        email: "",
        birthDate: "",
        gender: "M" as const,
        bloodType: "",
        allergies: "",
        chronicConditions: "",
        medications: "",
      }));
    }

    setRutValidating(false);
    setStep("form");
  };

  // ─── Form Validation ────────────────────────────────────────────────────────

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Nombre requerido";
    if (!form.rut.trim()) errs.rut = "RUT requerido";
    if (!form.email.trim()) errs.email = "Email requerido";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Email inválido";
    if (!form.birthDate) errs.birthDate = "Fecha de nacimiento requerida";
    return errs;
  };

  const handleChange = (field: string, value: string) => {
    // Limitar a 40 caracteres primero
    let truncated = value.slice(0, 40);
    
    // Luego sanitizar segun el tipo de campo
    let sanitized = truncated;
    if (field === 'name') sanitized = sanitizeInput(truncated, 'name');
    else if (field === 'email') sanitized = sanitizeInput(truncated, 'email');
    else if (field === 'phone') sanitized = sanitizeInput(truncated, 'phone');
    else if (field === 'rut') sanitized = sanitizeInput(truncated, 'rut');
    else sanitized = sanitizeInput(truncated, 'text');
    
    // Actualizar el estado
    setForm(prev => ({ ...prev, [field]: sanitized }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateForm();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 500));

    const patientData = {
      name: form.name,
      rut: form.rut,
      phone: form.phone,
      email: form.email,
      birthDate: form.birthDate,
      gender: form.gender,
      bloodType: form.bloodType || "",
      allergies: form.allergies.split(",").map(a => a.trim()).filter(a => a),
      chronicConditions: form.chronicConditions.split(",").map(c => c.trim()).filter(c => c),
      medications: form.medications.split(",").map(m => m.trim()).filter(m => m),
    };

    if (isEdit && editPatient) {
      updatePatient(editPatient.id, patientData);
    } else if (existingPatient) {
      updatePatient(existingPatient.id, patientData);
    } else {
      addPatient(patientData);
    }

    setIsSubmitting(false);
    setStep("success");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {step === "rut" ? "Registrar Paciente" : step === "form" ? (existingPatient ? "Paciente Existente" : "Datos del Paciente") : "Registro Completado"}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 nm-transition text-slate-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Step 1: RUT Input */}
          {step === "rut" && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">Ingrese el RUT del paciente para verificar si ya está registrado.</p>
              
              <div className="space-y-2">
                <Label className="text-xs font-medium text-slate-700">RUT del Paciente</Label>
                <Input
                  type="text"
                  value={rutInput}
                  onChange={e => {
                    setRutInput(e.target.value);
                    setRutError("");
                  }}
                  placeholder="12.345.678-9"
                  maxLength={12}
                  className={`h-10 text-sm ${rutError ? "border-red-400 bg-red-50" : "border-slate-200 focus:border-blue-400"}`}
                />
                {rutError && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{rutError}</p>}
              </div>

              <Button
                onClick={handleRutSubmit}
                disabled={rutValidating}
                className="w-full h-10 text-sm font-semibold"
                style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
              >
                {rutValidating ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Continuar <ArrowRight className="w-4 h-4" /></>}
              </Button>
            </div>
          )}

          {/* Step 2: Patient Form */}
          {step === "form" && (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              {/* Existing Patient Alert */}
              {existingPatient && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-blue-900">Paciente ya registrado</p>
                    <p className="text-blue-700 text-xs">Puede actualizar los datos si es necesario</p>
                  </div>
                </div>
              )}

              {/* Name and Last Name */}
              <div className="grid grid-cols-1 gap-4">
                <Field 
                  label="Nombre Completo" 
                  icon={User} 
                  field="name" 
                  placeholder="Ej: María González" 
                  required 
                  value={form.name}
                  onChange={v => handleChange("name", v)}
                  error={errors.name}
                />
              </div>

              {/* RUT */}
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                  RUT <span className="text-red-400">*</span>
                </Label>
                <Input
                  type="text"
                  value={form.rut}
                  disabled
                  className="h-10 text-sm font-mono bg-slate-50 border-slate-200 text-slate-600"
                />
              </div>

              {/* Birth Date and Gender */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Fecha Nacimiento <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    type="date"
                    value={form.birthDate}
                    onChange={e => handleChange("birthDate", e.target.value)}
                    className={`h-10 text-sm ${errors.birthDate ? "border-red-400 bg-red-50" : "border-slate-200 focus:border-blue-400"}`}
                  />
                  {errors.birthDate && <p className="text-xs text-red-500">{errors.birthDate}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-slate-700">Género</Label>
                  <select
                    value={form.gender}
                    onChange={e => handleChange("gender", e.target.value)}
                    className="h-10 text-sm border border-slate-200 rounded-lg px-3 focus:border-blue-400 focus:outline-none"
                  >
                    <option value="M">Masculino</option>
                    <option value="F">Femenino</option>
                    <option value="O">Otro</option>
                  </select>
                </div>
              </div>

              {/* Phone and Email */}
              <div className="grid grid-cols-1 gap-4">
                <Field 
                  label="Teléfono" 
                  icon={Phone} 
                  field="phone" 
                  placeholder="+56 9 XXXX XXXX" 
                  value={form.phone}
                  onChange={v => handleChange("phone", v)}
                  error={errors.phone}
                />
                <Field 
                  label="Correo Electrónico" 
                  icon={Mail} 
                  field="email" 
                  type="email" 
                  placeholder="paciente@email.com" 
                  value={form.email}
                  onChange={v => handleChange("email", v)}
                  error={errors.email}
                />
              </div>

              {/* Blood Type */}
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-700">Tipo de Sangre</Label>
                <select
                  value={form.bloodType}
                  onChange={e => handleChange("bloodType", e.target.value)}
                  className="h-10 text-sm border border-slate-200 rounded-lg px-3 focus:border-blue-400 focus:outline-none"
                >
                  <option value="">Seleccionar...</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              {/* Allergies, Chronic Conditions, Medications */}
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-700">Alergias (separadas por coma)</Label>
                <Input
                  value={form.allergies}
                  onChange={e => handleChange("allergies", e.target.value)}
                  placeholder="Ej: Penicilina, Aspirina"
                  maxLength={40}
                  className="h-10 text-sm border-slate-200 focus:border-blue-400"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-700">Condiciones Crónicas (separadas por coma)</Label>
                <Input
                  value={form.chronicConditions}
                  onChange={e => handleChange("chronicConditions", e.target.value)}
                  placeholder="Ej: Hipertension, Diabetes"
                  maxLength={40}
                  className="h-10 text-sm border-slate-200 focus:border-blue-400"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-700">Medicamentos Actuales (separados por coma)</Label>
                <Input
                  value={form.medications}
                  onChange={e => handleChange("medications", e.target.value)}
                  placeholder="Ej: Metformina 850mg, Enalapril 10mg"
                  maxLength={40}
                  className="h-10 text-sm border-slate-200 focus:border-blue-400"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  onClick={() => {
                    setStep("rut");
                    setRutInput("");
                    setExistingPatient(null);
                  }}
                  variant="outline"
                  className="flex-1 h-10 text-sm"
                >
                  Volver
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 h-10 text-sm font-semibold"
                  style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : (isEdit || existingPatient ? "Actualizar Paciente" : "Guardar Paciente")}
                </Button>
              </div>
            </form>
          )}

          {/* Step 3: Success */}
          {step === "success" && (
            <div className="text-center space-y-4 py-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">¡Éxito!</h3>
                <p className="text-sm text-slate-600 mt-1">
                  {isEdit || existingPatient ? "Paciente actualizado correctamente" : "Paciente registrado correctamente"}
                </p>
              </div>
              <Button
                onClick={onClose}
                className="w-full h-10 text-sm font-semibold"
                style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
              >
                Cerrar
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

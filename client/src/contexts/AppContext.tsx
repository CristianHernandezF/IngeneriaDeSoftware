/**
 * NubeMédica — AppContext
 * Design: Clínica Nórdica — datos mock y estado global de la aplicación
 */
import React, { createContext, useContext, useState, useCallback } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export type AppointmentType = "medical" | "personal";
export type AppointmentStatus = "confirmed" | "pending" | "cancelled";

export interface Appointment {
  id: string;
  patientId?: string;
  patientName?: string;
  title: string;
  date: string; // ISO date string YYYY-MM-DD
  time: string; // HH:MM
  duration: number; // minutes
  type: AppointmentType;
  status: AppointmentStatus;
  notes?: string;
  videoLink?: string;
}

export interface Patient {
  id: string;
  name: string;
  rut: string;
  phone: string;
  email: string;
  birthDate: string;
  gender: "M" | "F" | "O";
  bloodType?: string;
  allergies?: string[];
  chronicConditions?: string[];
  medications?: string[];
  createdAt: string;
  lastVisit?: string;
  consultations?: Consultation[];
}

export interface Consultation {
  id: string;
  date: string;
  reason: string;
  diagnosis: string;
  treatment: string;
  notes: string;
}

export interface Notification {
  id: string;
  type: "appointment" | "reminder" | "system";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  email: string;
  phone: string;
  rut: string;
  licenseNumber: string;
  status: "active" | "inactive";
  availableDays?: string[];
  consultationFee?: number;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  specialty: string;
  createdAt: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const today = new Date();
const fmt = (d: Date) => d.toISOString().split("T")[0];
const addDays = (d: Date, n: number) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

// Mock users storage
const MOCK_USERS_INITIAL: User[] = [
  {
    id: "u1",
    email: "dr.perez@nubemedica.cl",
    password: "demo1234",
    name: "Dr. Alejandro Pérez",
    specialty: "Medicina Interna",
    createdAt: "2023-01-15",
  },
];

export const MOCK_PATIENTS: Patient[] = [
  {
    id: "p1",
    name: "María González Pérez",
    rut: "12.345.678-9",
    phone: "+56 9 8765 4321",
    email: "maria.gonzalez@email.com",
    birthDate: "1985-03-15",
    gender: "F",
    bloodType: "O+",
    allergies: ["Penicilina", "Aspirina"],
    chronicConditions: ["Hipertensión arterial", "Diabetes tipo 2"],
    medications: ["Metformina 850mg", "Enalapril 10mg"],
    createdAt: "2023-01-10",
    lastVisit: "2024-04-20",
    consultations: [
      { id: "c1", date: "2024-04-20", reason: "Control mensual", diagnosis: "HTA controlada", treatment: "Continuar medicación actual", notes: "PA: 130/85. Glucemia en ayunas: 105 mg/dL. Paciente refiere buena adherencia." },
      { id: "c2", date: "2024-01-15", reason: "Chequeo anual", diagnosis: "Diabetes tipo 2 compensada", treatment: "Ajuste de Metformina", notes: "HbA1c: 6.8%. Se aumenta dosis a 1000mg." },
      { id: "c3", date: "2023-09-05", reason: "Dolor de cabeza recurrente", diagnosis: "Cefalea tensional", treatment: "Ibuprofeno 400mg SOS", notes: "Relacionado con estrés laboral. Se recomienda técnicas de relajación." },
    ],
  },
  {
    id: "p2",
    name: "Carlos Rodríguez Muñoz",
    rut: "9.876.543-2",
    phone: "+56 9 1234 5678",
    email: "carlos.rodriguez@email.com",
    birthDate: "1972-07-22",
    gender: "M",
    bloodType: "A+",
    allergies: [],
    chronicConditions: ["Hipotiroidismo"],
    medications: ["Levotiroxina 50mcg"],
    createdAt: "2022-06-14",
    lastVisit: "2024-03-10",
    consultations: [
      { id: "c4", date: "2024-03-10", reason: "Control tiroides", diagnosis: "Hipotiroidismo compensado", treatment: "Mantener dosis actual", notes: "TSH: 2.1 mUI/L. Dentro de rango normal." },
      { id: "c5", date: "2023-11-20", reason: "Fatiga y somnolencia", diagnosis: "Hipotiroidismo descompensado", treatment: "Aumento de levotiroxina a 75mcg", notes: "TSH: 8.5 mUI/L. Se ajusta dosis y se cita en 6 semanas." },
    ],
  },
  {
    id: "p3",
    name: "Ana Martínez López",
    rut: "15.678.901-K",
    phone: "+56 9 5555 7777",
    email: "ana.martinez@email.com",
    birthDate: "1990-11-08",
    gender: "F",
    bloodType: "B-",
    allergies: ["Sulfonamidas"],
    chronicConditions: [],
    medications: [],
    createdAt: "2024-01-05",
    lastVisit: "2024-05-02",
    consultations: [
      { id: "c6", date: "2024-05-02", reason: "Infección urinaria recurrente", diagnosis: "ITU no complicada", treatment: "Nitrofurantoína 100mg x 7 días", notes: "Urocultivo pendiente. Alergia a sulfonamidas confirmada." },
    ],
  },
  {
    id: "p4",
    name: "Roberto Sánchez Vega",
    rut: "7.654.321-5",
    phone: "+56 9 9999 1111",
    email: "roberto.sanchez@email.com",
    birthDate: "1965-05-30",
    gender: "M",
    bloodType: "AB+",
    allergies: ["Látex"],
    chronicConditions: ["Dislipidemia", "Sobrepeso"],
    medications: ["Atorvastatina 20mg"],
    createdAt: "2021-08-20",
    lastVisit: "2024-02-28",
    consultations: [
      { id: "c7", date: "2024-02-28", reason: "Control lípidos", diagnosis: "Dislipidemia en tratamiento", treatment: "Continuar estatina + dieta", notes: "LDL: 98 mg/dL. Mejoría respecto a control anterior." },
      { id: "c8", date: "2023-08-15", reason: "Chequeo preventivo", diagnosis: "Sobrepeso IMC 27.5", treatment: "Plan nutricional + ejercicio", notes: "Derivado a nutricionista. PA normal." },
    ],
  },
  {
    id: "p5",
    name: "Valentina Torres Díaz",
    rut: "20.111.222-3",
    phone: "+56 9 3333 4444",
    email: "valentina.torres@email.com",
    birthDate: "1998-02-14",
    gender: "F",
    bloodType: "O-",
    allergies: [],
    chronicConditions: [],
    medications: [],
    createdAt: "2024-04-01",
    lastVisit: "2024-04-01",
    consultations: [
      { id: "c9", date: "2024-04-01", reason: "Primera consulta — cefalea", diagnosis: "Migraña sin aura", treatment: "Sumatriptán 50mg SOS", notes: "Paciente nueva. Cefaleas 2-3 veces/mes desde hace 1 año. Se indica profilaxis si no mejora." },
    ],
  },
  {
    id: "p6",
    name: "Jorge Fuentes Castillo",
    rut: "11.222.333-4",
    phone: "+56 9 7777 8888",
    email: "jorge.fuentes@email.com",
    birthDate: "1980-09-25",
    gender: "M",
    bloodType: "A-",
    allergies: ["Ibuprofeno"],
    chronicConditions: ["Asma bronquial"],
    medications: ["Salbutamol inhalador SOS", "Fluticasona 250mcg/día"],
    createdAt: "2022-03-10",
    lastVisit: "2024-04-15",
    consultations: [
      { id: "c10", date: "2024-04-15", reason: "Control asma", diagnosis: "Asma controlada", treatment: "Mantener tratamiento", notes: "Sin crisis en últimos 3 meses. Función pulmonar estable." },
    ],
  },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  // Today
  { id: "a1", patientId: "p1", patientName: "María González", title: "Control HTA", date: fmt(today), time: "09:00", duration: 30, type: "medical", status: "confirmed" },
  { id: "a2", patientId: "p3", patientName: "Ana Martínez", title: "Seguimiento ITU", date: fmt(today), time: "09:30", duration: 20, type: "medical", status: "confirmed" },
  { id: "a3", patientId: "p5", patientName: "Valentina Torres", title: "Control migraña", date: fmt(today), time: "10:00", duration: 30, type: "medical", status: "pending" },
  { id: "a4", title: "Almuerzo con colega", date: fmt(today), time: "13:00", duration: 60, type: "personal", status: "confirmed" },
  { id: "a5", patientId: "p2", patientName: "Carlos Rodríguez", title: "Control tiroides", date: fmt(today), time: "15:00", duration: 30, type: "medical", status: "confirmed", videoLink: "https://meet.nubemedica.cl/sala-dr-perez-001" },
  { id: "a6", patientId: "p4", patientName: "Roberto Sánchez", title: "Control lípidos", date: fmt(today), time: "16:00", duration: 30, type: "medical", status: "pending" },
  // Tomorrow
  { id: "a7", patientId: "p6", patientName: "Jorge Fuentes", title: "Control asma", date: fmt(addDays(today, 1)), time: "09:00", duration: 30, type: "medical", status: "confirmed" },
  { id: "a8", title: "Congreso médico virtual", date: fmt(addDays(today, 1)), time: "14:00", duration: 120, type: "personal", status: "confirmed" },
  // Day after tomorrow
  { id: "a9", patientId: "p1", patientName: "María González", title: "Resultado exámenes", date: fmt(addDays(today, 2)), time: "10:30", duration: 20, type: "medical", status: "pending" },
  { id: "a10", patientId: "p3", patientName: "Ana Martínez", title: "Urocultivo resultado", date: fmt(addDays(today, 2)), time: "11:00", duration: 20, type: "medical", status: "pending" },
  // Next week
  { id: "a11", patientId: "p2", patientName: "Carlos Rodríguez", title: "Control mensual", date: fmt(addDays(today, 7)), time: "09:30", duration: 30, type: "medical", status: "confirmed" },
  { id: "a12", title: "Vacaciones", date: fmt(addDays(today, 10)), time: "00:00", duration: 480, type: "personal", status: "confirmed" },
  // Previous days
  { id: "a13", patientId: "p4", patientName: "Roberto Sánchez", title: "Primera consulta", date: fmt(addDays(today, -2)), time: "10:00", duration: 45, type: "medical", status: "confirmed" },
  { id: "a14", patientId: "p5", patientName: "Valentina Torres", title: "Seguimiento migraña", date: fmt(addDays(today, -5)), time: "11:30", duration: 30, type: "medical", status: "confirmed" },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "appointment", title: "Cita próxima", message: "Ana Martínez — Seguimiento ITU en 30 minutos", time: "hace 5 min", read: false },
  { id: "n2", type: "reminder", title: "Recordatorio", message: "Revisar resultados de exámenes de María González", time: "hace 1 hora", read: false },
  { id: "n3", type: "appointment", title: "Cita cancelada", message: "Pedro Álvarez canceló su cita de las 14:30", time: "hace 2 horas", read: false },
  { id: "n4", type: "system", title: "Actualización disponible", message: "Nueva versión de NubeMédica disponible con mejoras de rendimiento", time: "ayer", read: true },
  { id: "n5", type: "reminder", title: "Ficha pendiente", message: "Completar notas de consulta de Carlos Rodríguez", time: "ayer", read: true },
];

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Alejandro Pérez",
    specialty: "Medicina Interna",
    email: "dr.perez@nubemedica.cl",
    phone: "+56 9 8765 4321",
    rut: "15.234.567-8",
    licenseNumber: "MED-2015-001",
    status: "active",
    availableDays: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
    consultationFee: 80000,
    createdAt: "2023-01-15",
  },
  {
    id: "d2",
    name: "Dra. María Rodríguez",
    specialty: "Cardiología",
    email: "dra.rodriguez@nubemedica.cl",
    phone: "+56 9 1234 5678",
    rut: "14.567.890-1",
    licenseNumber: "MED-2012-045",
    status: "active",
    availableDays: ["Lunes", "Miércoles", "Viernes"],
    consultationFee: 100000,
    createdAt: "2022-06-20",
  },
  {
    id: "d3",
    name: "Dr. Carlos López",
    specialty: "Dermatología",
    email: "dr.lopez@nubemedica.cl",
    phone: "+56 9 9876 5432",
    rut: "16.789.012-3",
    licenseNumber: "MED-2018-032",
    status: "active",
    availableDays: ["Martes", "Jueves"],
    consultationFee: 75000,
    createdAt: "2023-03-10",
  },
  {
    id: "d4",
    name: "Dra. Patricia Sánchez",
    specialty: "Pediatría",
    email: "dra.sanchez@nubemedica.cl",
    phone: "+56 9 5432 1098",
    rut: "13.456.789-0",
    licenseNumber: "MED-2014-078",
    status: "active",
    availableDays: ["Lunes", "Martes", "Miércoles", "Jueves"],
    consultationFee: 70000,
    createdAt: "2022-09-05",
  },
];

// ─── Context ──────────────────────────────────────────────────────────────────

interface AppContextType {
  // Auth
  isAuthenticated: boolean;
  currentUser: { name: string; email: string; specialty: string; avatar: string } | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, password: string, name: string, specialty: string) => Promise<{ success: boolean; message: string }>;

  // Navigation
  activeModule: string;
  setActiveModule: (m: string) => void;

  // Patients
  patients: Patient[];
  addPatient: (p: Omit<Patient, "id" | "createdAt" | "consultations">) => void;
  updatePatient: (id: string, data: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  selectedPatient: Patient | null;
  setSelectedPatient: (p: Patient | null) => void;

  // Appointments
  appointments: Appointment[];
  addAppointment: (a: Omit<Appointment, "id">) => Promise<{ success: boolean; message: string }>;
  updateAppointment: (id: string, data: Partial<Appointment>) => Promise<{ success: boolean; message: string }>;
  deleteAppointment: (id: string) => void;
  checkTimeConflict: (date: string, time: string, duration: number, excludeAppointmentId?: string) => boolean;

  // Doctors
  doctors: Doctor[];
  addDoctor: (d: Omit<Doctor, "id" | "createdAt">) => void;
  updateDoctor: (id: string, data: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;

  // Notifications
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // UI State
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [users, setUsers] = useState<User[]>(MOCK_USERS_INITIAL);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; specialty: string; avatar: string } | null>(null);
  const [activeModule, setActiveModule] = useState("dashboard");
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [doctors, setDoctors] = useState<Doctor[]>(MOCK_DOCTORS);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 800));
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setIsAuthenticated(true);
      const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
      setCurrentUser({
        name: user.name,
        email: user.email,
        specialty: user.specialty,
        avatar: initials,
      });
      return true;
    }
    return false;
  }, [users]);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setActiveModule("dashboard");
  }, []);

  const register = useCallback(async (email: string, password: string, name: string, specialty: string): Promise<{ success: boolean; message: string }> => {
    await new Promise(r => setTimeout(r, 600));
    
    // Validar que el email no exista
    if (users.some(u => u.email === email)) {
      return { success: false, message: "El email ya está registrado" };
    }
    
    // Crear nuevo usuario
    const newUser: User = {
      id: `u${Date.now()}`,
      email,
      password,
      name,
      specialty,
      createdAt: new Date().toISOString().split("T")[0],
    };
    
    setUsers(prev => [newUser, ...prev]);
    return { success: true, message: "Cuenta creada exitosamente" };
  }, [users]);

  const addPatient = useCallback((p: Omit<Patient, "id" | "createdAt" | "consultations">) => {
    const newPatient: Patient = {
      ...p,
      id: `p${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
      consultations: [],
    };
    setPatients(prev => [newPatient, ...prev]);
  }, []);

  const updatePatient = useCallback((id: string, data: Partial<Patient>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  }, []);

  const deletePatient = useCallback((id: string) => {
    setPatients(prev => prev.filter(p => p.id !== id));
  }, []);

  const checkTimeConflict = useCallback((date: string, time: string, duration: number, excludeAppointmentId?: string): boolean => {
    const [hours, mins] = time.split(':').map(Number);
    const appointmentStart = hours * 60 + mins;
    const appointmentEnd = appointmentStart + duration;

    return appointments.some(appt => {
      if (appt.id === excludeAppointmentId) return false;
      if (appt.date !== date) return false;

      const [apptHours, apptMins] = appt.time.split(':').map(Number);
      const existingStart = apptHours * 60 + apptMins;
      const existingEnd = existingStart + appt.duration;

      // Verificar si hay solapamiento
      return !(appointmentEnd <= existingStart || appointmentStart >= existingEnd);
    });
  }, [appointments]);

  const addAppointment = useCallback((a: Omit<Appointment, "id">): Promise<{ success: boolean; message: string }> => {
    return new Promise((resolve) => {
      if (checkTimeConflict(a.date, a.time, a.duration)) {
        resolve({ success: false, message: "Ya existe una cita en este horario. Por favor, selecciona otro horario." });
        return;
      }
      const newAppt: Appointment = { ...a, id: `a${Date.now()}` };
      setAppointments(prev => [...prev, newAppt]);
      resolve({ success: true, message: "Cita creada exitosamente" });
    });
  }, [checkTimeConflict]);

  const updateAppointment = useCallback((id: string, data: Partial<Appointment>): Promise<{ success: boolean; message: string }> => {
    return new Promise((resolve) => {
      // Si se está cambiando fecha o hora, verificar conflictos
      if (data.date || data.time || data.duration) {
        const existingAppt = appointments.find(a => a.id === id);
        if (existingAppt) {
          const newDate = data.date || existingAppt.date;
          const newTime = data.time || existingAppt.time;
          const newDuration = data.duration || existingAppt.duration;
          
          if (checkTimeConflict(newDate, newTime, newDuration, id)) {
            resolve({ success: false, message: "Ya existe una cita en este horario. Por favor, selecciona otro horario." });
            return;
          }
        }
      }
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...data } : a));
      resolve({ success: true, message: "Cita actualizada exitosamente" });
    });
  }, [appointments, checkTimeConflict]);

  const deleteAppointment = useCallback((id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
  }, []);

  const addDoctor = useCallback((d: Omit<Doctor, "id" | "createdAt">) => {
    const newDoctor: Doctor = {
      ...d,
      id: `d${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setDoctors(prev => [newDoctor, ...prev]);
  }, []);

  const updateDoctor = useCallback((id: string, data: Partial<Doctor>) => {
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, ...data } : d));
  }, []);

  const deleteDoctor = useCallback((id: string) => {
    setDoctors(prev => prev.filter(d => d.id !== id));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  return (
    <AppContext.Provider value={{
      isAuthenticated, currentUser, login, logout, register,
      activeModule, setActiveModule,
      patients, addPatient, updatePatient, deletePatient, selectedPatient, setSelectedPatient,
      appointments, addAppointment, updateAppointment, deleteAppointment, checkTimeConflict,
      doctors, addDoctor, updateDoctor, deleteDoctor,
      notifications, markNotificationRead, markAllNotificationsRead,
      sidebarOpen, setSidebarOpen,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

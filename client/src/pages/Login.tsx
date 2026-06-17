/**
 * NubeMédica — Login Page
 * Design: Clínica Nórdica — Split layout: hero izquierda, formulario derecha
 * Paleta: Azul acero + Blanco roto + Gris pizarra
 */
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2, CloudCog, AlertCircle, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const LOGIN_HERO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663654624123/ff2y5axif4AhM9WzNvZMcs/login-hero-SXtHo6BqreL9kUnUYkdEBG.webp";

export default function Login() {
  const { login, register } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Register modal state
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regName, setRegName] = useState("");
  const [regSpecialty, setRegSpecialty] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);
  const [regIsLoading, setRegIsLoading] = useState(false);
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState("");
  const [regEmailError, setRegEmailError] = useState("");
  const [regPasswordError, setRegPasswordError] = useState("");
  const [regConfirmPasswordError, setRegConfirmPasswordError] = useState("");
  const [regNameError, setRegNameError] = useState("");
  const [regSpecialtyError, setRegSpecialtyError] = useState("");

  // Forgot password modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotEmailError, setForgotEmailError] = useState("");
  const [forgotIsLoading, setForgotIsLoading] = useState(false);
  const [forgotError, setForgotError] = useState("");
  const [forgotSuccess, setForgotSuccess] = useState("");

  const validateEmail = (v: string) => {
    if (!v) return "El correo electrónico es requerido";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Ingrese un correo válido";
    return "";
  };

  const validatePassword = (v: string) => {
    if (!v) return "La contraseña es requerida";
    if (v.length < 4) return "Mínimo 4 caracteres";
    if (!/^[a-zA-Z0-9\-_]+$/.test(v)) return "Solo se permiten letras, números, guiones y guiones bajos";
    return "";
  };

  const sanitizeInput = (input: string, allowSpecialChars: boolean = false): string => {
    if (allowSpecialChars) {
      // Para email: permitir @ y .
      return input.replace(/[^a-zA-Z0-9@.\-_]/g, "");
    }
    // Para campos normales: solo letras, números, espacios, guiones
    return input.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s-]/g, "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const eErr = validateEmail(email);
    const pErr = validatePassword(password);
    setEmailError(eErr);
    setPasswordError(pErr);
    if (eErr || pErr) return;

    setIsLoading(true);
    setError("");
    try {
      const ok = await login(email, password);
      if (!ok) {
        setError("Credenciales incorrectas. Verifique su correo y contraseña.");
      }
    } catch {
      setError("Error de conexión. Intente nuevamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailBlur = () => setEmailError(validateEmail(email));
  const handlePasswordBlur = () => setPasswordError(validatePassword(password));

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = sanitizeInput(e.target.value, true);
    setEmail(sanitized.slice(0, 40));
    if (emailError) setEmailError("");
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = sanitizeInput(e.target.value, false);
    setPassword(sanitized.slice(0, 40));
    if (passwordError) setPasswordError("");
  };

  const handleRegNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = sanitizeInput(e.target.value, false);
    setRegName(sanitized.slice(0, 40));
    if (regNameError) setRegNameError("");
  };

  const handleRegEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = sanitizeInput(e.target.value, true);
    setRegEmail(sanitized.slice(0, 40));
    if (regEmailError) setRegEmailError("");
  };

  const handleRegPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = sanitizeInput(e.target.value, false);
    setRegPassword(sanitized.slice(0, 40));
    if (regPasswordError) setRegPasswordError("");
  };

  const handleRegConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = sanitizeInput(e.target.value, false);
    setRegConfirmPassword(sanitized.slice(0, 40));
    if (regConfirmPasswordError) setRegConfirmPasswordError("");
  };

  // Register validation
  const validateRegEmail = (v: string) => {
    if (!v) return "El correo electrónico es requerido";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Ingrese un correo válido";
    return "";
  };

  const validateRegPassword = (v: string) => {
    if (!v) return "La contraseña es requerida";
    if (v.length < 4) return "Mínimo 4 caracteres";
    if (!/^[a-zA-Z0-9\-_]+$/.test(v)) return "Solo se permiten letras, números, guiones y guiones bajos";
    return "";
  };

  const validateRegName = (v: string) => {
    if (!v) return "El nombre es requerido";
    if (v.length < 3) return "Mínimo 3 caracteres";
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s-]+$/.test(v)) return "Solo se permiten letras, espacios y guiones";
    return "";
  };

  const validateRegSpecialty = (v: string) => {
    if (!v) return "Seleccione una especialidad";
    return "";
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const eErr = validateRegEmail(regEmail);
    const pErr = validateRegPassword(regPassword);
    const cErr = regPassword !== regConfirmPassword ? "Las contraseñas no coinciden" : "";
    const nErr = validateRegName(regName);
    const sErr = validateRegSpecialty(regSpecialty);

    setRegEmailError(eErr);
    setRegPasswordError(pErr);
    setRegConfirmPasswordError(cErr);
    setRegNameError(nErr);
    setRegSpecialtyError(sErr);

    if (eErr || pErr || cErr || nErr || sErr) return;

    setRegIsLoading(true);
    setRegError("");
    setRegSuccess("");
    try {
      const result = await register(regEmail, regPassword, regName, regSpecialty);
      if (result.success) {
        setRegSuccess(result.message);
        setTimeout(() => {
          setShowRegisterModal(false);
          setEmail(regEmail);
          setPassword(regPassword);
          setRegEmail("");
          setRegPassword("");
          setRegConfirmPassword("");
          setRegName("");
          setRegSpecialty("");
        }, 1500);
      } else {
        setRegError(result.message);
      }
    } catch {
      setRegError("Error al crear la cuenta. Intente nuevamente.");
    } finally {
      setRegIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — Hero */}
      <div
        className="hidden lg:flex lg:w-[55%] relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #BFDBFE 100%)" }}
      >
        <img
          src={LOGIN_HERO_URL}
          alt="NubeMédica — Gestión Clínica Digital"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "oklch(0.51 0.22 260)" }}>
              <CloudCog className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">NubeMédica</span>
          </div>

          {/* Hero content */}
          <div className="max-w-md">
            <h1 className="text-4xl font-bold text-slate-800 leading-tight mb-4">
              Tu consulta,<br />
              <span style={{ color: "oklch(0.51 0.22 260)" }}>digitalizada.</span>
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Gestiona tu agenda, fichas clínicas y pacientes desde un solo lugar. Diseñado para profesionales de salud independientes.
            </p>

            {/* Feature pills */}
            <div className="flex flex-col gap-3">
              {[
                { icon: "📅", text: "Agenda inteligente con vista mensual, semanal y diaria" },
                { icon: "📋", text: "Fichas clínicas digitales con historial completo" },
                { icon: "🎥", text: "Videoconsultas integradas con un clic" },
              ].map((f, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-lg px-4 py-3 fade-in-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <span className="text-lg">{f.icon}</span>
                  <span className="text-sm text-slate-700 font-medium">{f.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p className="text-xs text-slate-500">© 2025 NubeMédica · Todos los derechos reservados</p>
        </div>
      </div>

      {/* Right panel — Form */}
      <div className="flex-1 flex items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "oklch(0.51 0.22 260)" }}>
              <CloudCog className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-800">NubeMédica</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Iniciar sesión</h2>
            <p className="text-slate-500 text-sm">Ingrese sus credenciales para acceder al sistema</p>
          </div>

          {/* Demo hint */}
          <div className="mb-6 flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-lg px-4 py-3">
            <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-blue-700 mb-0.5">Modo demostración</p>
              <p className="text-xs text-blue-600">Use cualquier correo válido y contraseña de 4+ caracteres</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                Correo electrónico
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  placeholder="dr.nombre@clinica.cl"
                  value={email}
                  onChange={handleEmailChange}
                  onBlur={handleEmailBlur}
                  maxLength={40}
                  className={`h-11 text-sm transition-all duration-150 ${
                    emailError
                      ? "border-red-400 focus:border-red-400 focus:ring-red-200 bg-red-50"
                      : "border-slate-200 focus:border-blue-400"
                  }`}
                  disabled={isLoading}
                  autoComplete="email"
                />
              </div>
              {emailError && (
                <p className="flex items-center gap-1.5 text-xs text-red-500 fade-in-up">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {emailError}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                  Contraseña
                </Label>
                <button
                  type="button"
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium nm-transition"
                  onClick={() => setShowForgotModal(true)}
                >
                  ¿Olvidó su contraseña?
                </button>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={handlePasswordChange}
                  onBlur={handlePasswordBlur}
                  maxLength={40}
                  className={`h-11 text-sm pr-11 transition-all duration-150 ${
                    passwordError
                      ? "border-red-400 focus:border-red-400 focus:ring-red-200 bg-red-50"
                      : "border-slate-200 focus:border-blue-400"
                  }`}
                  disabled={isLoading}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 nm-transition"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {passwordError && (
                <p className="flex items-center gap-1.5 text-xs text-red-500 fade-in-up">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {passwordError}
                </p>
              )}
            </div>

            {/* Global error */}
            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3 fade-in-up">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              className="w-full h-12 text-sm font-semibold tracking-wide nm-transition"
              style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verificando...
                </span>
              ) : (
                "INGRESAR"
              )}
            </Button>
          </form>

          {/* Create account link */}
          <p className="mt-6 text-center text-xs text-slate-500">
            ¿No tiene cuenta?{" "}
            <button
              type="button"
              onClick={() => setShowRegisterModal(true)}
              className="font-semibold text-blue-600 hover:text-blue-700 nm-transition"
            >
              Crear cuenta
            </button>
          </p>

          {/* Footer */}
          <p className="mt-8 text-center text-xs text-slate-400">
            Plataforma segura con cifrado SSL · HIPAA compliant
          </p>
        </div>
      </div>

      {/* Register Modal */}
      <Dialog open={showRegisterModal} onOpenChange={setShowRegisterModal}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900">Crear cuenta</DialogTitle>
            <DialogDescription className="text-slate-500">
              Registre sus datos para comenzar a usar NubeMédica
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleRegisterSubmit} noValidate className="space-y-4">
            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-name" className="text-sm font-medium text-slate-700">
                Nombre completo
              </Label>
              <Input
                id="reg-name"
                type="text"
                placeholder="Dr. Juan Pérez"
                value={regName}
                onChange={handleRegNameChange}
                onBlur={() => setRegNameError(validateRegName(regName))}
                maxLength={40}
                className={`h-10 text-sm transition-all duration-150 ${
                  regNameError
                    ? "border-red-400 focus:border-red-400 focus:ring-red-200 bg-red-50"
                    : "border-slate-200 focus:border-blue-400"
                }`}
                disabled={regIsLoading}
              />
              {regNameError && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {regNameError}
                </p>
              )}
            </div>

            {/* Specialty */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-specialty" className="text-sm font-medium text-slate-700">
                Especialidad
              </Label>
              <Select value={regSpecialty} onValueChange={v => { setRegSpecialty(v); if (regSpecialtyError) setRegSpecialtyError(""); }}>
                <SelectTrigger className={`h-10 text-sm ${
                  regSpecialtyError
                    ? "border-red-400 focus:border-red-400 focus:ring-red-200 bg-red-50"
                    : "border-slate-200 focus:border-blue-400"
                }`}>
                  <SelectValue placeholder="Seleccione especialidad" />
                </SelectTrigger>
                <SelectContent>
                  {["Medicina Interna", "Cardiología", "Dermatología", "Pediatría", "Psiquiatría", "Neurología", "Oftalmología", "Otorrinolaringología", "Cirugía General", "Ginecología", "Urología", "Traumatología", "Oncología", "Endocrinología"].map(s => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {regSpecialtyError && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {regSpecialtyError}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-email" className="text-sm font-medium text-slate-700">
                Correo electrónico
              </Label>
              <Input
                id="reg-email"
                type="email"
                placeholder="dr.nombre@clinica.cl"
                value={regEmail}
                onChange={handleRegEmailChange}
                onBlur={() => setRegEmailError(validateRegEmail(regEmail))}
                maxLength={40}
                className={`h-10 text-sm transition-all duration-150 ${
                  regEmailError
                    ? "border-red-400 focus:border-red-400 focus:ring-red-200 bg-red-50"
                    : "border-slate-200 focus:border-blue-400"
                }`}
                disabled={regIsLoading}
              />
              {regEmailError && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {regEmailError}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-password" className="text-sm font-medium text-slate-700">
                Contraseña
              </Label>
              <div className="relative">
                <Input
                  id="reg-password"
                  type={showRegPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={regPassword}
                  onChange={handleRegPasswordChange}
                  onBlur={() => setRegPasswordError(validateRegPassword(regPassword))}
                  maxLength={40}
                  className={`h-10 text-sm pr-11 transition-all duration-150 ${
                    regPasswordError
                      ? "border-red-400 focus:border-red-400 focus:ring-red-200 bg-red-50"
                      : "border-slate-200 focus:border-blue-400"
                  }`}
                  disabled={regIsLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowRegPassword(!showRegPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 nm-transition"
                  tabIndex={-1}
                >
                  {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {regPasswordError && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {regPasswordError}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-confirm-password" className="text-sm font-medium text-slate-700">
                Confirmar contraseña
              </Label>
              <div className="relative">
                <Input
                  id="reg-confirm-password"
                  type={showRegConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={regConfirmPassword}
                  onChange={handleRegConfirmPasswordChange}
                  onBlur={() => setRegConfirmPasswordError(regPassword !== regConfirmPassword ? "Las contraseñas no coinciden" : "")}
                  maxLength={40}
                  className={`h-10 text-sm pr-11 transition-all duration-150 ${
                    regConfirmPasswordError
                      ? "border-red-400 focus:border-red-400 focus:ring-red-200 bg-red-50"
                      : "border-slate-200 focus:border-blue-400"
                  }`}
                  disabled={regIsLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 nm-transition"
                  tabIndex={-1}
                >
                  {showRegConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {regConfirmPasswordError && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {regConfirmPasswordError}
                </p>
              )}
            </div>

            {/* Error message */}
            {regError && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                <p className="text-sm text-red-600">{regError}</p>
              </div>
            )}

            {/* Success message */}
            {regSuccess && (
              <div className="flex items-start gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                <p className="text-sm text-green-600">{regSuccess}</p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 h-10"
                onClick={() => setShowRegisterModal(false)}
                disabled={regIsLoading}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="flex-1 h-10 text-sm font-semibold nm-transition"
                style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
                disabled={regIsLoading}
              >
                {regIsLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creando...
                  </span>
                ) : (
                  "Crear cuenta"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Forgot Password Modal */}
      <Dialog open={showForgotModal} onOpenChange={setShowForgotModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900">Recuperar contraseña</DialogTitle>
            <DialogDescription className="text-slate-500">
              Ingrese su correo electrónico para recibir instrucciones de recuperación
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={(e) => {
            e.preventDefault();
            const eErr = validateEmail(forgotEmail);
            setForgotEmailError(eErr);
            if (eErr) return;

            setForgotIsLoading(true);
            setForgotError("");
            setForgotSuccess("");
            
            // Simular envío de email
            setTimeout(() => {
              setForgotSuccess("Se ha enviado un enlace de recuperación a su correo. Por favor revise su bandeja de entrada.");
              setTimeout(() => {
                setShowForgotModal(false);
                setForgotEmail("");
                setForgotSuccess("");
              }, 2000);
              setForgotIsLoading(false);
            }, 1500);
          }} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="forgot-email" className="text-sm font-medium text-slate-700">
                Correo electrónico
              </Label>
              <Input
                id="forgot-email"
                type="email"
                placeholder="dr.nombre@clinica.cl"
                value={forgotEmail}
                onChange={(e) => {
                  const sanitized = sanitizeInput(e.target.value, true);
                  setForgotEmail(sanitized.slice(0, 40));
                  if (forgotEmailError) setForgotEmailError("");
                }}
                onBlur={() => setForgotEmailError(validateEmail(forgotEmail))}
                maxLength={40}
                className={`h-10 text-sm transition-all duration-150 ${
                  forgotEmailError
                    ? "border-red-400 focus:border-red-400 focus:ring-red-200 bg-red-50"
                    : "border-slate-200 focus:border-blue-400"
                }`}
                disabled={forgotIsLoading}
              />
              {forgotEmailError && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {forgotEmailError}
                </p>
              )}
            </div>

            {forgotError && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                <p className="text-sm text-red-600">{forgotError}</p>
              </div>
            )}

            {forgotSuccess && (
              <div className="flex items-start gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                <p className="text-sm text-green-600">{forgotSuccess}</p>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 h-10"
                onClick={() => setShowForgotModal(false)}
                disabled={forgotIsLoading}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="flex-1 h-10 text-sm font-semibold nm-transition"
                style={{ background: "oklch(0.51 0.22 260)", color: "white" }}
                disabled={forgotIsLoading}
              >
                {forgotIsLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Enviando...
                  </span>
                ) : (
                  "Enviar enlace"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

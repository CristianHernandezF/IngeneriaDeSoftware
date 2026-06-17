# Plan de Testing - NubeMédica

**Proyecto:** NubeMédica - Plataforma de Gestión Clínica Digital  
**Versión:** 1.0  
**Fecha:** Mayo 2026  
**Objetivo:** Validar la funcionalidad, usabilidad, rendimiento y seguridad de la plataforma

---

## 1. Estrategia de Testing

### 1.1 Niveles de Testing

| Nivel | Descripción | Herramientas | Cobertura |
|---|---|---|---|
| **Unitarias** | Pruebas de funciones individuales y componentes aislados | Vitest, React Testing Library | 80%+ |
| **Integración** | Pruebas de interacción entre componentes y contextos | React Testing Library, Vitest | 70%+ |
| **Funcionales** | Pruebas de flujos completos del usuario | Playwright, Cypress | 100% flujos críticos |
| **Usabilidad** | Pruebas con usuarios reales y validación de UX | Manual, Heatmaps | Todos los módulos |
| **Rendimiento** | Pruebas de velocidad y carga | Lighthouse, WebPageTest | <1s carga crítica |
| **Seguridad** | Pruebas de validación y sanitización | OWASP, Manual | Todos los inputs |

### 1.2 Criterios de Aceptación

- **Cobertura de código:** Mínimo 70% en funciones críticas
- **Bugs críticos:** 0 defectos bloqueantes
- **Bugs mayores:** Máximo 5 defectos no bloqueantes
- **Tiempo de carga:** <1 segundo en acciones críticas
- **Accesibilidad:** WCAG 2.1 AA mínimo

---

## 2. Pruebas Unitarias

### 2.1 Contexto de Autenticación (AppContext.tsx)

| Caso | Descripción | Entrada | Resultado Esperado | Estado |
|---|---|---|---|---|
| U1 | Validar login con credenciales correctas | Email válido + contraseña | Usuario autenticado | ⬜ |
| U2 | Rechazar login con credenciales incorrectas | Email válido + contraseña incorrecta | Mensaje de error | ⬜ |
| U3 | Validar registro de nuevo usuario | Datos completos de doctor | Usuario registrado y autenticado | ⬜ |
| U4 | Rechazar registro con email duplicado | Email existente | Mensaje de error | ⬜ |
| U5 | Validar logout | Usuario autenticado | Sesión cerrada, redirige a login | ⬜ |
| U6 | Validar persistencia de datos de pacientes | Agregar paciente | Paciente visible en lista | ⬜ |
| U7 | Validar eliminación de paciente | Eliminar paciente existente | Paciente removido de lista | ⬜ |
| U8 | Validar edición de paciente | Modificar datos de paciente | Datos actualizados correctamente | ⬜ |
| U9 | Validar creación de cita | Datos de cita válidos | Cita aparece en agenda | ⬜ |
| U10 | Validar eliminación de cita | Eliminar cita existente | Cita removida de agenda | ⬜ |

### 2.2 Componentes de UI

| Caso | Componente | Descripción | Entrada | Resultado Esperado | Estado |
|---|---|---|---|---|---|
| U11 | Button | Validar click handler | Click en botón | Callback ejecutado | ⬜ |
| U12 | Input | Validar cambio de valor | Texto ingresado | Estado actualizado | ⬜ |
| U13 | Select | Validar selección de opción | Opción seleccionada | Valor actualizado | ⬜ |
| U14 | Modal | Validar apertura/cierre | Toggle modal | Modal visible/oculto | ⬜ |
| U15 | Sidebar | Validar navegación | Click en item | Ruta cambiada | ⬜ |

---

## 3. Pruebas de Integración

### 3.1 Flujo de Login y Registro

| Caso | Descripción | Pasos | Resultado Esperado | Estado |
|---|---|---|---|---|
| I1 | Flujo completo de registro | 1. Click "Crear cuenta" 2. Llenar formulario 3. Seleccionar especialidad 4. Click "Crear cuenta" | Usuario registrado y redirigido a dashboard | ⬜ |
| I2 | Login después de registro | 1. Registrar nuevo usuario 2. Logout 3. Login con nuevas credenciales | Acceso exitoso al dashboard | ⬜ |
| I3 | Validación de campos en registro | 1. Intentar registrar sin email 2. Intentar registrar con email inválido | Mensajes de error mostrados | ⬜ |

### 3.2 Flujo de Pacientes

| Caso | Descripción | Pasos | Resultado Esperado | Estado |
|---|---|---|---|---|
| I4 | Registro de nuevo paciente | 1. Click "Agregar Paciente" 2. Ingresar RUT nuevo 3. Llenar formulario 4. Guardar | Paciente aparece en lista | ⬜ |
| I5 | Detección de paciente existente | 1. Click "Agregar Paciente" 2. Ingresar RUT existente | Mostrar datos actuales del paciente | ⬜ |
| I6 | Búsqueda de paciente | 1. Ingresar nombre/RUT en buscador | Filtrar lista correctamente | ⬜ |
| I7 | Ver ficha clínica | 1. Click "Ver ficha" en paciente 2. Revisar datos | Mostrar historial completo | ⬜ |
| I8 | Editar paciente | 1. Click editar 2. Modificar datos 3. Guardar | Datos actualizados en lista | ⬜ |
| I9 | Eliminar paciente | 1. Click eliminar 2. Confirmar | Paciente removido de lista | ⬜ |

### 3.3 Flujo de Agenda

| Caso | Descripción | Pasos | Resultado Esperado | Estado |
|---|---|---|---|---|
| I10 | Crear nueva cita | 1. Click "Nueva Cita" 2. Seleccionar paciente 3. Ingresar fecha/hora 4. Guardar | Cita aparece en calendario | ⬜ |
| I11 | Cambiar vista de agenda | 1. Click "Mensual" 2. Click "Semanal" 3. Click "Diaria" | Vistas cambian correctamente | ⬜ |
| I12 | Filtrar citas por tipo | 1. Desmarcar "Citas Médicas" | Solo actividades personales visibles | ⬜ |
| I13 | Editar cita | 1. Click en cita 2. Click "Editar" 3. Modificar datos 4. Actualizar | Cita actualizada en calendario | ⬜ |
| I14 | Eliminar cita | 1. Click en cita 2. Click "Eliminar" 3. Confirmar | Cita removida del calendario | ⬜ |
| I15 | Generar link de videollamada | 1. Crear cita 2. Click "Generar Link" | Link generado y copiable | ⬜ |

### 3.4 Flujo de Notificaciones

| Caso | Descripción | Pasos | Resultado Esperado | Estado |
|---|---|---|---|---|
| I16 | Ver notificaciones | 1. Click en módulo Notificaciones | Mostrar lista de notificaciones | ⬜ |
| I17 | Marcar como leída | 1. Click en notificación | Cambiar estado a leída | ⬜ |
| I18 | Marcar todas como leídas | 1. Click "Marcar todas como leídas" | Todas las notificaciones marcadas | ⬜ |

---

## 4. Pruebas Funcionales

### 4.1 Pantalla de Login

| Caso | Descripción | Entrada | Resultado Esperado | Estado |
|---|---|---|---|---|
| F1 | Login exitoso | Email: dr.perez@nubemedica.cl, Contraseña: demo1234 | Redirige a Dashboard | ⬜ |
| F2 | Login fallido - email incorrecto | Email: invalido@test.com, Contraseña: demo1234 | Mostrar error "Credenciales inválidas" | ⬜ |
| F3 | Login fallido - contraseña incorrecta | Email: dr.perez@nubemedica.cl, Contraseña: incorrecta | Mostrar error "Credenciales inválidas" | ⬜ |
| F4 | Crear cuenta - flujo completo | Llenar todos los campos requeridos | Cuenta creada y login automático | ⬜ |
| F5 | Crear cuenta - email duplicado | Email ya registrado | Mostrar error "Email ya existe" | ⬜ |
| F6 | Toggle de contraseña | Click en ícono de ojo | Mostrar/ocultar contraseña | ⬜ |
| F7 | Modo demostración | Verificar banner informativo | Banner visible con instrucciones | ⬜ |

### 4.2 Dashboard Principal

| Caso | Descripción | Entrada | Resultado Esperado | Estado |
|---|---|---|---|---|
| F8 | Cargar dashboard | Login exitoso | Mostrar panel principal con métricas | ⬜ |
| F9 | Ver citas del día | Dashboard cargado | Mostrar citas programadas para hoy | ⬜ |
| F10 | Ver próxima cita | Dashboard cargado | Mostrar cita más próxima | ⬜ |
| F11 | Acceso a módulos desde sidebar | Click en cada módulo | Navegar correctamente a cada sección | ⬜ |
| F12 | Cerrar sesión | Click "Cerrar sesión" | Redirige a login y limpia sesión | ⬜ |

### 4.3 Módulo de Pacientes

| Caso | Descripción | Entrada | Resultado Esperado | Estado |
|---|---|---|---|---|
| F13 | Agregar paciente - RUT nuevo | RUT: 25.999.888-7 | Mostrar formulario de registro | ⬜ |
| F14 | Agregar paciente - RUT existente | RUT: 12.345.678-9 | Mostrar datos actuales del paciente | ⬜ |
| F15 | Validar formato de RUT | RUT inválido: "abc" | Mostrar error de validación | ⬜ |
| F16 | Validar email | Email inválido: "test@" | Mostrar error de formato | ⬜ |
| F17 | Validar teléfono | Teléfono con caracteres inválidos | Mostrar error de formato | ⬜ |
| F18 | Buscar paciente por nombre | Nombre: "María" | Filtrar y mostrar coincidencias | ⬜ |
| F19 | Buscar paciente por RUT | RUT: "12.345" | Filtrar y mostrar coincidencias | ⬜ |
| F20 | Ver ficha completa | Click "Ver ficha" | Mostrar historial, alergias, medicamentos | ⬜ |
| F21 | Descargar ficha en PDF | Click "Descargar Ficha" | Generar y descargar PDF | ⬜ |
| F22 | Editar paciente | Modificar nombre y teléfono | Guardar cambios correctamente | ⬜ |
| F23 | Eliminar paciente | Click eliminar + confirmar | Paciente removido de la lista | ⬜ |

### 4.4 Módulo de Agenda

| Caso | Descripción | Entrada | Resultado Esperado | Estado |
|---|---|---|---|---|
| F24 | Vista mensual | Click "Mensual" | Mostrar calendario de mes completo | ⬜ |
| F25 | Vista semanal | Click "Semanal" | Mostrar 7 días en vista horizontal | ⬜ |
| F26 | Vista diaria | Click "Diaria" | Mostrar día con franjas horarias | ⬜ |
| F27 | Código de colores | Crear cita médica y actividad personal | Colores diferenciados (azul/violeta) | ⬜ |
| F28 | Filtro de citas médicas | Desmarcar "Citas Médicas" | Mostrar solo actividades personales | ⬜ |
| F29 | Filtro de actividades personales | Desmarcar "Actividades Personales" | Mostrar solo citas médicas | ⬜ |
| F30 | Nueva cita - datos válidos | Paciente, fecha, hora, duración | Cita creada y visible en agenda | ⬜ |
| F31 | Nueva cita - generar link | Click "Generar Link" | Link de videollamada generado | ⬜ |
| F32 | Editar cita | Modificar hora y duración | Cambios reflejados en calendario | ⬜ |
| F33 | Eliminar cita | Click eliminar + confirmar | Cita removida del calendario | ⬜ |
| F34 | Conflicto de horarios | Crear dos citas en mismo horario | Sistema permite (sin validación de conflictos) | ⬜ |

### 4.5 Módulo de Notificaciones

| Caso | Descripción | Entrada | Resultado Esperado | Estado |
|---|---|---|---|---|
| F35 | Cargar notificaciones | Click en módulo | Mostrar lista con 3+ notificaciones | ⬜ |
| F36 | Marcar como leída | Click en notificación no leída | Estado cambia a leída | ⬜ |
| F37 | Marcar todas como leídas | Click botón "Marcar todas" | Todas las notificaciones marcadas | ⬜ |
| F38 | Contador de notificaciones | Sidebar cargado | Mostrar número de no leídas | ⬜ |

---

## 5. Pruebas de Usabilidad

### 5.1 Navegación

| Caso | Descripción | Criterio | Estado |
|---|---|---|---|
| US1 | Acceso rápido a módulos principales | Sidebar siempre visible | ⬜ |
| US2 | Botones grandes y claros | Mínimo 44x44px | ⬜ |
| US3 | Flujo intuitivo de registro de pacientes | RUT → Validación → Formulario | ⬜ |
| US4 | Escape routes desde cualquier pantalla | Back button o cerrar modal | ⬜ |
| US5 | Consistencia de colores | Azul para acciones, rojo para eliminar | ⬜ |

### 5.2 Accesibilidad

| Caso | Descripción | Criterio | Estado |
|---|---|---|---|
| US6 | Contraste de texto | WCAG AA mínimo | ⬜ |
| US7 | Etiquetas en inputs | Todos los campos etiquetados | ⬜ |
| US8 | Navegación por teclado | Tab y Enter funcionales | ⬜ |
| US9 | Mensajes de error claros | Texto rojo y campo resaltado | ⬜ |
| US10 | Confirmación de acciones destructivas | Modal de confirmación | ⬜ |

### 5.3 Rendimiento Percibido

| Caso | Descripción | Criterio | Estado |
|---|---|---|---|
| US11 | Carga inicial | <2 segundos | ⬜ |
| US12 | Cambio de vista en agenda | <1 segundo | ⬜ |
| US13 | Búsqueda de pacientes | <500ms | ⬜ |
| US14 | Apertura de modales | <300ms | ⬜ |
| US15 | Guardado de datos | Feedback visual inmediato | ⬜ |

---

## 6. Pruebas de Seguridad

### 6.1 Validación de Inputs

| Caso | Descripción | Entrada Maliciosa | Resultado Esperado | Estado |
|---|---|---|---|---|
| S1 | XSS en nombre de paciente | `<script>alert('XSS')</script>` | Escapar caracteres especiales | ⬜ |
| S2 | XSS en correo | `test@test.com<img src=x onerror=alert(1)>` | Validar formato email | ⬜ |
| S3 | SQL Injection simulada | `'; DROP TABLE--` | Rechazar entrada | ⬜ |
| S4 | Validación de RUT | RUT con formato incorrecto | Mostrar error de validación | ⬜ |
| S5 | Validación de email | Email sin @ | Mostrar error de formato | ⬜ |

### 6.2 Autenticación y Sesión

| Caso | Descripción | Criterio | Estado |
|---|---|---|---|
| S6 | Contraseña no visible en plain text | Usar input type="password" | ⬜ |
| S7 | Sesión expira al cerrar navegador | No persistir token en localStorage | ⬜ |
| S8 | Protección contra acceso directo | Sin login, no acceder a /dashboard | ⬜ |
| S9 | CSRF protection | Validar origen de requests | ⬜ |

### 6.3 Datos Sensibles

| Caso | Descripción | Criterio | Estado |
|---|---|---|---|
| S10 | No mostrar RUT completo en listados | Mostrar solo últimos 4 dígitos | ⬜ |
| S11 | Sanitizar datos en ficha clínica | No permitir HTML en campos | ⬜ |
| S12 | Validar permisos de acceso | Solo doctor puede ver sus datos | ⬜ |

---

## 7. Pruebas de Rendimiento

### 7.1 Velocidad de Carga

| Métrica | Objetivo | Herramienta | Estado |
|---|---|---|---|
| First Contentful Paint (FCP) | <1.5s | Lighthouse | ⬜ |
| Largest Contentful Paint (LCP) | <2.5s | Lighthouse | ⬜ |
| Cumulative Layout Shift (CLS) | <0.1 | Lighthouse | ⬜ |
| Time to Interactive (TTI) | <3.5s | Lighthouse | ⬜ |

### 7.2 Optimización

| Caso | Descripción | Objetivo | Estado |
|---|---|---|---|
| P1 | Tamaño del bundle | <200KB gzipped | ⬜ |
| P2 | Imágenes optimizadas | WebP con fallback | ⬜ |
| P3 | Code splitting | Lazy loading de rutas | ⬜ |
| P4 | Caching de assets | Headers correctos | ⬜ |

---

## 8. Pruebas de Compatibilidad

### 8.1 Navegadores

| Navegador | Versión | Desktop | Mobile | Estado |
|---|---|---|---|---|
| Chrome | Última | ✓ | ✓ | ⬜ |
| Firefox | Última | ✓ | ✓ | ⬜ |
| Safari | Última | ✓ | ✓ | ⬜ |
| Edge | Última | ✓ | ✓ | ⬜ |

### 8.2 Dispositivos

| Dispositivo | Resolución | Orientación | Estado |
|---|---|---|---|
| Desktop | 1920x1080 | Horizontal | ⬜ |
| Tablet | 768x1024 | Ambas | ⬜ |
| Mobile | 375x667 | Vertical | ⬜ |
| Mobile | 375x812 | Vertical | ⬜ |

---

## 9. Pruebas de Regresión

### 9.1 Checklist de Regresión

Después de cada cambio, validar:

- [ ] Login/Logout funciona
- [ ] Registro de pacientes funciona
- [ ] Agenda muestra citas correctamente
- [ ] Notificaciones se cargan
- [ ] No hay errores en consola
- [ ] Responsive en móvil
- [ ] Botones grandes (44x44px mínimo)
- [ ] Colores consistentes
- [ ] Mensajes de error claros

---

## 10. Defectos Encontrados

### 10.1 Template

| ID | Severidad | Módulo | Descripción | Estado | Fecha |
|---|---|---|---|---|---|
| BUG-001 | Mayor | Pacientes | Validación de email incompleta | ⬜ | - |
| BUG-002 | Menor | Agenda | Conflicto de horarios permitido | ⬜ | - |
| BUG-003 | Crítica | Login | - | ⬜ | - |

---

## 11. Matriz de Trazabilidad

| Requisito | Prueba Unitaria | Prueba Integración | Prueba Funcional | Estado |
|---|---|---|---|---|
| CA1: Acceso a módulo de pacientes | - | I4 | F13 | ⬜ |
| CA2: Ingreso de RUT | U6 | I4 | F13 | ⬜ |
| CA3: Validación de existencia | U6 | I5 | F14 | ⬜ |
| CA4: Paciente ya registrado | U6 | I5 | F14 | ⬜ |
| CA5: Asociación con doctor | U6 | I5 | F14 | ⬜ |
| CA6: Formulario de registro | U6 | I4 | F13 | ⬜ |
| CA7: Validación de formatos | U6 | I4 | F15-F17 | ⬜ |
| CA8: Manejo de errores | U6 | I4 | F15-F17 | ⬜ |
| CA9: Guardado persistente | U6 | I4 | F13 | ⬜ |
| CA10: Modificación de datos | U8 | I8 | F22 | ⬜ |
| CA11: Confirmación de registro | U6 | I4 | F13 | ⬜ |

---

## 12. Recursos y Responsabilidades

| Rol | Responsabilidades | Horas Estimadas |
|---|---|---|
| QA Lead | Planificación, ejecución de pruebas funcionales | 40h |
| QA Automation | Pruebas unitarias e integración | 30h |
| QA Performance | Pruebas de rendimiento y carga | 15h |
| UX Tester | Pruebas de usabilidad | 20h |
| Security Tester | Pruebas de seguridad | 15h |

**Total Estimado:** 120 horas

---

## 13. Cronograma

| Fase | Duración | Inicio | Fin |
|---|---|---|---|
| Pruebas Unitarias | 1 semana | Semana 1 | Semana 1 |
| Pruebas Integración | 1 semana | Semana 2 | Semana 2 |
| Pruebas Funcionales | 2 semanas | Semana 2 | Semana 3 |
| Pruebas Usabilidad | 1 semana | Semana 3 | Semana 3 |
| Pruebas Rendimiento | 3 días | Semana 4 | Semana 4 |
| Pruebas Seguridad | 3 días | Semana 4 | Semana 4 |
| Pruebas Regresión | 2 días | Semana 4 | Semana 4 |

---

## 14. Criterios de Salida

✅ **El proyecto está listo para producción si:**

- [ ] 100% de pruebas funcionales críticas pasadas
- [ ] 0 defectos críticos
- [ ] Máximo 5 defectos mayores resueltos
- [ ] Cobertura de código >70%
- [ ] Lighthouse score >85
- [ ] Accesibilidad WCAG 2.1 AA
- [ ] Pruebas de seguridad completadas
- [ ] Aprobación de stakeholders

---

## 15. Herramientas Recomendadas

| Herramienta | Propósito | Costo |
|---|---|---|
| **Vitest** | Pruebas unitarias | Gratis |
| **React Testing Library** | Pruebas de componentes | Gratis |
| **Playwright** | Pruebas E2E | Gratis |
| **Lighthouse** | Rendimiento y accesibilidad | Gratis |
| **OWASP ZAP** | Seguridad | Gratis |
| **BrowserStack** | Compatibilidad multi-navegador | Pago |
| **Hotjar** | Heatmaps y sesiones | Pago |

---

## 16. Notas Finales

Este plan de testing cubre todos los aspectos críticos de NubeMédica. Se recomienda:

1. **Automatizar** pruebas unitarias e integración en CI/CD
2. **Ejecutar manualmente** pruebas funcionales y usabilidad
3. **Monitorear** rendimiento en producción con herramientas APM
4. **Realizar** pruebas de regresión antes de cada release
5. **Documentar** todos los defectos encontrados con capturas de pantalla

---

**Documento creado:** Mayo 2026  
**Versión:** 1.0  
**Próxima revisión:** Después de cada sprint

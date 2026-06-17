# Ideas de Diseño — NubeMédica

## Contexto
Plataforma de gestión clínica para profesionales de salud independientes. Debe transmitir confianza, claridad y eficiencia. El usuario es un médico o profesional de salud que usa la app entre consultas, con tiempo limitado.

---

<response>
<text>
## Idea 1: "Clínica Nórdica" — Minimalismo Funcional Escandinavo

**Design Movement:** Escandinavo funcional / Swiss International Style

**Core Principles:**
- Claridad absoluta: cada elemento tiene un propósito, nada es decorativo sin función
- Espacio como respiro: márgenes generosos que reducen la carga cognitiva
- Tipografía como arquitectura: jerarquía visual construida exclusivamente con peso y tamaño
- Datos al frente: la información clínica es el protagonista, la UI es el marco

**Color Philosophy:**
- Blanco roto (#F8FAFC) como fondo base — transmite limpieza clínica sin frialdad
- Azul acero (#2563EB → #1D4ED8) como color primario — confianza médica, tecnología
- Gris pizarra (#64748B, #94A3B8) para jerarquía secundaria
- Verde menta (#10B981) para estados positivos (cita confirmada)
- Ámbar suave (#F59E0B) para alertas no críticas
- Rojo coral (#EF4444) solo para acciones destructivas

**Layout Paradigm:**
- Sidebar fija de 240px con iconografía limpia y etiquetas
- Área de contenido con grid asimétrico: columna de contexto (30%) + área principal (70%)
- Cards con sombra muy sutil (box-shadow: 0 1px 3px rgba(0,0,0,0.08))
- Sin bordes decorativos — separación por espacio y color de fondo

**Signature Elements:**
- Línea azul de 3px como acento izquierdo en cards activas
- Avatares circulares con iniciales en gradiente azul para pacientes
- Indicadores de estado como píldoras de color (no iconos)

**Interaction Philosophy:**
- Hover states sutiles: bg-slate-50 en filas de tabla
- Focus rings azules visibles para accesibilidad
- Transiciones de 150ms ease-out para todo

**Animation:**
- Fade-in de 200ms para modales (opacity 0→1, scale 0.97→1)
- Slide-in de 250ms para el sidebar en móvil
- Stagger de 40ms en listas de pacientes/citas

**Typography System:**
- Display/Headings: DM Sans (700, 600) — moderna sin ser tech
- Body: DM Sans (400, 500) — excelente legibilidad en pantallas
- Monospace (RUT, IDs): JetBrains Mono — precisión médica
</text>
<probability>0.08</probability>
</response>

<response>
<text>
## Idea 2: "Consulta Digital" — Neomorfismo Suave con Profundidad

**Design Movement:** Soft Neomorphism / Glassmorphism leve

**Core Principles:**
- Superficies con profundidad: sombras internas y externas crean sensación táctil
- Paleta monocromática azul-gris con acentos de color muy selectivos
- Componentes que "flotan" sobre el fondo
- Interacciones que responden como objetos físicos

**Color Philosophy:**
- Fondo: #E8EDF5 (azul-gris muy claro)
- Cards: #EEF2F9 con sombras neomórficas
- Primario: #3B82F6
- Texto: #1E293B

**Layout Paradigm:**
- Sidebar con efecto glass
- Dashboard con widgets flotantes
- Calendario con celdas en relieve

**Signature Elements:**
- Sombras neomórficas en botones y cards
- Iconos con fondo circular en relieve
- Gradientes muy suaves en headers

**Interaction Philosophy:**
- Botones que se "presionan" al hacer click
- Hover con elevación de sombra

**Animation:**
- Transform scale en botones (0.98 al presionar)
- Sombra que cambia en hover

**Typography System:**
- Nunito (redondeado, amigable)
- Pesos 400/600/800
</text>
<probability>0.04</probability>
</response>

<response>
<text>
## Idea 3: "Precisión Clínica" — Data-Forward con Acento Estructural

**Design Movement:** Information Architecture / Editorial Médico

**Core Principles:**
- La información es el diseño: tablas, calendarios y fichas son los protagonistas visuales
- Estructura editorial: columnas, líneas divisorias y tipografía de periódico médico
- Color con significado semántico estricto: cada color comunica un estado clínico
- Densidad controlada: más información visible sin sensación de caos

**Color Philosophy:**
- Fondo: #FFFFFF puro
- Sidebar: #0F172A (azul marino oscuro) — autoridad y contraste
- Primario en sidebar: #38BDF8 (azul cielo brillante)
- Texto principal: #0F172A
- Citas médicas: #3B82F6 (azul)
- Actividades personales: #8B5CF6 (violeta)
- Urgente: #EF4444
- Confirmado: #10B981

**Layout Paradigm:**
- Sidebar oscura de 260px (dark sidebar, light content) — contraste editorial
- Área de contenido completamente blanca
- Calendario con grid preciso y tipografía densa
- Tabla de pacientes con hover states pronunciados

**Signature Elements:**
- Sidebar oscura con iconos y texto blanco — contraste máximo
- Líneas horizontales finas (#E2E8F0) como separadores en tablas
- Badge de estado con color sólido y texto blanco

**Interaction Philosophy:**
- Acciones primarias con botones grandes (min 44px height) — uso rápido entre consultas
- Búsqueda prominente con Cmd+K
- Shortcuts de teclado visibles

**Animation:**
- Transiciones rápidas (120-180ms) — prioridad en velocidad
- Skeleton loaders para datos
- Toast notifications desde abajo-derecha

**Typography System:**
- Headings: Plus Jakarta Sans (700, 800) — moderna y médica
- Body: Plus Jakarta Sans (400, 500)
- Datos numéricos: Tabular figures activadas
</text>
<probability>0.09</probability>
</response>

---

## Decisión Final: Idea 1 — "Clínica Nórdica"

Se elige la Idea 1 por su equilibrio entre claridad clínica, accesibilidad y modernidad. La sidebar clara con acentos azules transmite profesionalismo sin intimidar. La tipografía DM Sans ofrece excelente legibilidad en pantallas de todos los tamaños, crítico para uso entre consultas.

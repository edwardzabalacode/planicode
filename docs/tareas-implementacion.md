# Tareas de Implementación - Planicode

## Fase 1: Setup y Estructura

- [x] Crear proyecto Ionic 8 + React (`ionic start planicode blank --type=react`)
- [x] Configurar TypeScript estricto
- [x] Instalar Zustand para manejo de estado
- [x] Instalar Capacitor 6 y plugins necesarios
- [x] Instalar date-fns para manejo de fechas
- [x] Instalar uuid para generación de IDs
- [x] Configurar tema oscuro en `theme/variables.css`
  - [x] Fondo principal: #1a1a1a
  - [x] Color primario: #9b7bff (púrpura)
  - [x] Color secundario: #e8a598 (rosa/coral)
- [x] Crear estructura de carpetas según planificación
- [x] Crear archivo `types/Task.ts` con interfaces

---

## Fase 2: Componentes Base

### WeekCalendar
- [x] Crear `components/WeekCalendar/WeekCalendar.tsx`
- [x] Crear `components/WeekCalendar/WeekCalendar.css`
- [x] Mostrar días de la semana actual
- [x] Resaltar día seleccionado
- [x] Navegar entre semanas (swipe o flechas)
- [x] Mostrar fecha completa en header

### TaskCard
- [x] Crear `components/TaskCard/TaskCard.tsx`
- [x] Crear `components/TaskCard/TaskCard.css`
- [x] Mostrar hora inicio y fin
- [x] Mostrar título de la tarea
- [x] Mostrar color lateral de la tarea
- [x] Checkbox para marcar completada
- [x] Animación al completar

### EmptyState
- [x] Crear `components/EmptyState/EmptyState.tsx`
- [x] Mensaje "No hay tareas para este día"
- [x] Icono decorativo

### FloatingButton
- [x] Crear `components/common/FloatingButton.tsx`
- [x] Botón "+" flotante en esquina inferior
- [x] Animación al presionar

### Página Home
- [x] Crear `pages/Home.tsx`
- [x] Integrar WeekCalendar
- [x] Integrar lista de TaskCard
- [x] Integrar EmptyState (condicional)
- [x] Integrar FloatingButton
- [x] Header con fecha, icono notificación y calendario

---

## Fase 3: Modal de Creación

### TaskModal (estructura)
- [x] Crear `components/TaskModal/TaskModal.tsx`
- [x] Crear `components/TaskModal/TaskModal.css`
- [x] Header con título y botón cerrar
- [x] Botón "Crear tarea" al final

### FrequencyTabs
- [x] Implementar tabs: Diario | Semanal | Mensual | Anual
- [x] Estado activo visual

### DateTimePicker
- [x] Crear `components/TaskModal/DateTimePicker.tsx`
- [x] Selector estilo iOS (picker wheels)
- [x] Selección de fecha
- [x] Selección de hora (HH:mm)
- [x] Selector AM/PM

### DurationSelector
- [x] Crear `components/TaskModal/DurationSelector.tsx`
- [x] Chips: 15m | 30m | 45m | 1h | 1h30m
- [x] Estado activo visual

### ColorPicker
- [x] Crear `components/TaskModal/ColorPicker.tsx`
- [x] Mostrar 8 colores disponibles
- [x] Indicador de color seleccionado
- [x] Colores según constantes definidas

### ReminderOptions
- [x] Crear `components/TaskModal/ReminderOptions.tsx`
- [x] Checkboxes múltiples:
  - [x] Al inicio
  - [x] 5 minutos antes
  - [x] 30 minutos antes
  - [x] 1 hora antes
  - [x] 1 día antes

### Campo de Nota
- [x] Input textarea para nota opcional
- [x] Placeholder "Añadir nota..."

### Campo de Título
- [x] Input con icono de tarea
- [x] Placeholder para título

---

## Fase 4: Lógica y Estado

### Zustand Store
- [x] Crear `store/useTaskStore.ts`
- [x] Estado: lista de tareas
- [x] Estado: fecha seleccionada
- [x] Acción: agregar tarea
- [x] Acción: editar tarea
- [x] Acción: eliminar tarea
- [x] Acción: marcar completada/incompleta
- [x] Acción: cambiar fecha seleccionada
- [x] Selector: tareas del día seleccionado

### Hooks personalizados
- [ ] Crear `hooks/useTasks.ts` - lógica de tareas (opcional, lógica en store)
- [ ] Crear `hooks/useReminders.ts` - lógica de recordatorios

### Utilidades
- [x] Crear `utils/dateUtils.ts`
  - [x] Formatear fechas
  - [x] Obtener días de la semana
  - [x] Calcular hora fin (inicio + duración)
- [x] Crear `utils/constants.ts`
  - [x] TASK_COLORS
  - [x] DURATION_OPTIONS
  - [x] REMINDER_OPTIONS

---

## Fase 5: Persistencia

### Ionic Storage
- [x] Crear `services/storage.ts`
- [x] Configurar Ionic Storage con SQLite driver
- [x] Función: guardar tareas
- [x] Función: cargar tareas
- [x] Función: eliminar tarea

### Sincronización
- [x] Sincronizar store con storage al cambiar
- [x] Cargar datos del storage al iniciar app
- [x] Middleware de Zustand para persistencia

---

## Fase 6: Notificaciones

### Capacitor Local Notifications
- [x] Crear `services/notifications.ts`
- [x] Configurar permisos de notificaciones
- [x] Función: programar notificación
- [x] Función: cancelar notificación
- [x] Función: cancelar todas las notificaciones de una tarea

### Integración con tareas
- [x] Programar notificaciones al crear tarea
- [x] Cancelar notificaciones al eliminar tarea
- [x] Cancelar notificaciones al completar tarea
- [x] Reprogramar notificaciones al editar tarea

---

## Fase 7: Testing y Pulido

### Pruebas (PWA)
- [ ] Probar en navegador web
- [x] Configurar vite-plugin-pwa
- [x] Configurar manifest para PWA
- [x] Configurar service worker con Workbox
- [ ] Generar iconos de la app (requiere diseño)

### UI/UX
- [x] Verificar contraste de colores (accesibilidad)
- [x] Verificar tamaños táctiles mínimos (44px)
- [x] Animaciones suaves (animations.css)
- [x] Transiciones entre pantallas
- [x] Feedback visual en interacciones
- [x] Soporte para prefers-reduced-motion

### Optimización
- [ ] Virtualizar lista si hay muchas tareas (futuro)
- [ ] Lazy loading de componentes (futuro)
- [x] Modo iOS consistente en todas las plataformas

### Corrección de bugs
- [x] Error Boundary para errores inesperados
- [x] Manejo de errores
- [x] Estados de carga

---

## Extras (Post-MVP)

### Versión 1.1
- [x] Editar tarea existente (modal reutilizado)
- [ ] Tareas recurrentes funcionales (UI lista, falta lógica de repetición)
- [x] Notas visibles en detalle de tarea
- [x] Modal de tareas vencidas
- [x] Modal de calendario mensual

### Versión 1.2
- [ ] Estadísticas de completado
- [ ] Exportar/Importar datos
- [ ] Tema claro opcional

---

## Recursos

- **Iconos:** Ionicons (incluido en Ionic)
- **Fuente:** System font (San Francisco en iOS, Roboto en Android)
- **Documentación:**
  - [Ionic React](https://ionicframework.com/docs/react)
  - [Zustand](https://docs.pmnd.rs/zustand)
  - [Capacitor](https://capacitorjs.com/docs)

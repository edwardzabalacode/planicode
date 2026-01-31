# 📋 Planificación: Planicode
### App de Seguimiento de Tareas Diarias

---

## Tecnologías
- **Framework:** Ionic 8.7.17 con React
- **Lenguaje:** TypeScript
- **Estado:** Zustand (ligero y simple)
- **Almacenamiento:** Ionic Storage (SQLite para móvil)
- **Notificaciones:** Capacitor Local Notifications
- **Íconos:** Ionicons

---

## 🎨 Diseño Visual (según capturas)

| Elemento | Valor |
|----------|-------|
| Tema | Oscuro (#1a1a1a fondo) |
| Color primario | Púrpura (#9b7bff) |
| Color secundario | Rosa/Coral (#e8a598) |
| Tipografía | Sans-serif, peso medio |
| Bordes | Redondeados (12-16px) |

---

## 📱 Pantallas y Componentes

### 1. Pantalla Principal (Home)
```
┌─────────────────────────────────┐
│  31 de enero 2026    🔔  📅    │
├─────────────────────────────────┤
│ dom  lun  mar  mié  jue  vie [sáb] │
│  25   26   27   28   29   30  [31] │
├─────────────────────────────────┤
│                                 │
│  ┌─────────────────────────┐   │
│  │ 12:00 - 1:30 p.m.       │   │
│  │ 📋 Enviar propuestas  ☐ │   │
│  └─────────────────────────┘   │
│                                 │
│  "No hay tareas para este día"  │
│        (estado vacío)           │
│                                 │
│                          [+]    │
└─────────────────────────────────┘
```

**Componentes:**
- `WeekCalendar` - Selector de días de la semana
- `TaskCard` - Tarjeta de tarea individual
- `EmptyState` - Mensaje cuando no hay tareas
- `FloatingButton` - Botón para agregar tarea

### 2. Modal: Nueva Tarea
```
┌─────────────────────────────────┐
│  Nueva tarea                 ✕  │
├─────────────────────────────────┤
│ [Diario][Semanal][Mensual][Anual]│
├─────────────────────────────────┤
│ Título                          │
│ ┌─────────────────────────────┐ │
│ │ 📋  Dar de comer al gato    │ │
│ └─────────────────────────────┘ │
├─────────────────────────────────┤
│ Fecha                           │
│ ┌─────────────────────────────┐ │
│ │    hoy  11   42   a.m.      │ │
│ └─────────────────────────────┘ │
├─────────────────────────────────┤
│ Duración                        │
│ [15m] [30m] [45m] [1h] [1h30m]  │
├─────────────────────────────────┤
│ Color                           │
│ ○ ● ● ● ● ● ● ● ●              │
├─────────────────────────────────┤
│ Hora del recordatorio           │
│ ☐ Al inicio                     │
│ ☐ 5 minutos antes               │
│ ☐ 30 minutos antes              │
│ ☐ 1 hora antes                  │
│ ☐ 1 día antes                   │
├─────────────────────────────────┤
│ Nota                            │
│ ┌─────────────────────────────┐ │
│ │ Añadir nota...              │ │
│ └─────────────────────────────┘ │
├─────────────────────────────────┤
│       [ Crear tarea ]           │
└─────────────────────────────────┘
```

**Componentes:**
- `TaskModal` - Contenedor del modal
- `FrequencyTabs` - Tabs Diario/Semanal/Mensual/Anual
- `DateTimePicker` - Selector estilo iOS
- `DurationSelector` - Chips de duración
- `ColorPicker` - Selector de colores
- `ReminderOptions` - Lista de opciones de recordatorio

---

## 🗃️ Modelo de Datos

```typescript
// types/Task.ts

interface Task {
  id: string;
  title: string;
  date: string;           // ISO date
  time: string;           // HH:mm
  duration: number;       // minutos (15, 30, 45, 60, 90)
  color: string;          // hex color
  completed: boolean;
  frequency: 'once' | 'daily' | 'weekly' | 'monthly' | 'yearly';
  reminders: ReminderType[];
  note?: string;
  createdAt: string;
}

type ReminderType = 
  | 'at_start' 
  | 'at_end' 
  | '5_min' 
  | '30_min' 
  | '1_hour' 
  | '1_day';

// Colores disponibles
const TASK_COLORS = [
  '#9b7bff', // púrpura (default)
  '#ff7b7b', // rojo
  '#ff7bba', // rosa
  '#7bb8ff', // azul
  '#7bffb8', // verde
  '#b87bff', // violeta
  '#ff5252', // rojo intenso
  '#ffb87b', // naranja
];
```

---

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── WeekCalendar/
│   │   ├── WeekCalendar.tsx
│   │   └── WeekCalendar.css
│   ├── TaskCard/
│   │   ├── TaskCard.tsx
│   │   └── TaskCard.css
│   ├── TaskModal/
│   │   ├── TaskModal.tsx
│   │   ├── DateTimePicker.tsx
│   │   ├── DurationSelector.tsx
│   │   ├── ColorPicker.tsx
│   │   ├── ReminderOptions.tsx
│   │   └── TaskModal.css
│   ├── EmptyState/
│   │   └── EmptyState.tsx
│   └── common/
│       └── FloatingButton.tsx
├── pages/
│   └── Home.tsx
├── store/
│   └── useTaskStore.ts
├── services/
│   ├── storage.ts
│   └── notifications.ts
├── hooks/
│   ├── useTasks.ts
│   └── useReminders.ts
├── types/
│   └── Task.ts
├── utils/
│   ├── dateUtils.ts
│   └── constants.ts
├── theme/
│   └── variables.css
└── App.tsx
```

---

## ⚙️ Funcionalidades Detalladas

### MVP (Versión 1.0)

| # | Funcionalidad | Prioridad |
|---|---------------|-----------|
| 1 | Ver calendario semanal | Alta |
| 2 | Navegar entre semanas | Alta |
| 3 | Crear tarea básica (título, fecha, hora) | Alta |
| 4 | Seleccionar duración | Alta |
| 5 | Seleccionar color | Alta |
| 6 | Marcar tarea como completada | Alta |
| 7 | Ver tareas del día seleccionado | Alta |
| 8 | Eliminar tarea | Alta |
| 9 | Persistencia local (SQLite) | Alta |
| 10 | Estado vacío "No hay tareas" | Media |

### Versión 1.1

| # | Funcionalidad | Prioridad |
|---|---------------|-----------|
| 11 | Notificaciones/Recordatorios | Alta |
| 12 | Editar tarea existente | Alta |
| 13 | Tareas recurrentes (diario/semanal/mensual) | Media |
| 14 | Añadir notas a tareas | Media |

### Versión 1.2 (Futuro)

| # | Funcionalidad | Prioridad |
|---|---------------|-----------|
| 15 | Vista mensual | Baja |
| 16 | Estadísticas de completado | Baja |
| 17 | Exportar/Importar datos | Baja |
| 18 | Tema claro (opcional) | Baja |

---

## 🗓️ Cronograma de Desarrollo

### Fase 1: Setup y Estructura (2-3 días)
- [ ] Crear proyecto Ionic 8 + React (`ionic start planicode blank --type=react`)
- [ ] Configurar TypeScript
- [ ] Instalar dependencias (Zustand, Capacitor 6)
- [ ] Configurar tema oscuro y variables CSS
- [ ] Crear estructura de carpetas

### Fase 2: Componentes Base (3-4 días)
- [ ] Desarrollar `WeekCalendar`
- [ ] Desarrollar `TaskCard`
- [ ] Desarrollar `EmptyState`
- [ ] Desarrollar `FloatingButton`
- [ ] Integrar en página Home

### Fase 3: Modal de Creación (4-5 días)
- [ ] Desarrollar estructura del `TaskModal`
- [ ] Implementar `DateTimePicker` (estilo iOS)
- [ ] Implementar `DurationSelector`
- [ ] Implementar `ColorPicker`
- [ ] Implementar `ReminderOptions`
- [ ] Tabs de frecuencia

### Fase 4: Lógica y Estado (2-3 días)
- [ ] Configurar Zustand store
- [ ] Implementar CRUD de tareas
- [ ] Conectar componentes con store

### Fase 5: Persistencia (2 días)
- [ ] Configurar Ionic Storage
- [ ] Sincronizar store con storage
- [ ] Cargar datos al iniciar app

### Fase 6: Notificaciones (2-3 días)
- [ ] Configurar Capacitor Local Notifications
- [ ] Programar notificaciones según recordatorios
- [ ] Cancelar notificaciones al eliminar/completar

### Fase 7: Testing y Pulido (2-3 días)
- [ ] Pruebas en iOS/Android
- [ ] Ajustes de UI/UX
- [ ] Optimización de rendimiento
- [ ] Corrección de bugs

---

## 📦 Dependencias Principales

```json
{
  "dependencies": {
    "@ionic/react": "^8.7.17",
    "@ionic/react-router": "^8.7.17",
    "@capacitor/core": "^6.x",
    "@capacitor/local-notifications": "^6.x",
    "@ionic/storage": "^4.x",
    "zustand": "^5.x",
    "date-fns": "^4.x",
    "uuid": "^11.x"
  }
}
```

---

## 🎯 Tiempo Total Estimado

| Fase | Días |
|------|------|
| Setup | 2-3 |
| Componentes Base | 3-4 |
| Modal de Creación | 4-5 |
| Lógica y Estado | 2-3 |
| Persistencia | 2 |
| Notificaciones | 2-3 |
| Testing | 2-3 |
| **TOTAL** | **17-23 días** |

*Aproximadamente 3-4 semanas de desarrollo*

---

## 📝 Notas Adicionales

1. **Simplicidad ante todo:** Mantener la UI minimalista como en las capturas
2. **Offline-first:** La app debe funcionar sin conexión
3. **Rendimiento:** Usar virtualización si hay muchas tareas
4. **Accesibilidad:** Asegurar contraste adecuado y tamaños táctiles

---

## ✅ Checklist Pre-desarrollo

- [x] Definir nombre de la app: **Planicode**
- [ ] Crear íconos y splash screen
- [ ] Configurar cuenta de desarrollador (App Store / Play Store)
- [ ] Definir versión mínima de iOS/Android

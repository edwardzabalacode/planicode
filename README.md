# Planicode

Una PWA de seguimiento de tareas diarias con vista de calendario semanal, construida con Ionic 8 + React.

![Planicode](https://img.shields.io/badge/version-1.0.0-purple)
![Ionic](https://img.shields.io/badge/Ionic-8-blue)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## Características

- 📅 **Vista de calendario semanal** - Navega entre semanas con swipe
- ✅ **Gestión de tareas** - Crear, editar, completar y eliminar tareas
- 🎨 **Colores personalizables** - 8 colores para categorizar tareas
- ⏱️ **Duraciones flexibles** - Presets de 15m a 1h30m + duración personalizada
- 🔔 **Recordatorios** - Múltiples opciones de notificación
- 🌙 **Tema oscuro** - Diseño dark mode con acentos púrpura
- 📱 **Vista móvil en desktop** - Frame de dispositivo para preview en navegador
- 💾 **Persistencia local** - Datos guardados con Ionic Storage
- 📲 **PWA** - Instalable como app nativa

## Tech Stack

- **Framework**: Ionic 8 + React
- **Lenguaje**: TypeScript
- **Estado**: Zustand con persistencia
- **Almacenamiento**: Ionic Storage (IndexedDB)
- **Fechas**: date-fns con locale español
- **Build**: Vite + vite-plugin-pwa
- **PWA**: Workbox para service worker

## Instalación

```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/planicode.git
cd planicode

# Instalar Ionic CLI (si no lo tienes)
npm install -g @ionic/cli

# Instalar dependencias
npm install

# Iniciar en desarrollo
ionic serve

# Build para producción
ionic build

# Preview del build
npm run preview
```

## Estructura del Proyecto

```
src/
├── components/
│   ├── common/          # Componentes reutilizables
│   ├── TaskCard/        # Tarjeta de tarea
│   ├── TaskModal/       # Modal de crear/editar tarea
│   ├── WeekCalendar/    # Calendario semanal
│   └── EmptyState/      # Estado vacío
├── pages/
│   └── Home.tsx         # Página principal
├── store/
│   └── useTaskStore.ts  # Estado global con Zustand
├── services/
│   ├── storage.ts       # Servicio de persistencia
│   └── notifications.ts # Servicio de notificaciones
├── theme/
│   ├── variables.css    # Variables CSS y tema oscuro
│   ├── animations.css   # Animaciones
│   └── device-frame.css # Frame móvil para desktop
├── types/
│   └── Task.ts          # Interfaces TypeScript
└── utils/
    ├── constants.ts     # Constantes de la app
    └── dateUtils.ts     # Utilidades de fechas
```

## Deploy en Firebase Hosting

```bash
# Instalar Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Inicializar (seleccionar Hosting, usar dist/ como public)
firebase init hosting

# Build y deploy
ionic build
firebase deploy
```

## Screenshots

La app incluye un frame de dispositivo móvil cuando se visualiza en desktop para mantener la experiencia móvil.

## Licencia

MIT

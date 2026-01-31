import type { ReminderType } from '../types/Task';

export const TASK_COLORS = [
  '#9b7bff', // púrpura (default)
  '#ff7b7b', // rojo
  '#ff7bba', // rosa
  '#7bb8ff', // azul
  '#7bffb8', // verde
  '#b87bff', // violeta
  '#ff5252', // rojo intenso
  '#ffb87b', // naranja
] as const;

export const DURATION_OPTIONS = [
  { value: 15, label: '15m' },
  { value: 30, label: '30m' },
  { value: 45, label: '45m' },
  { value: 60, label: '1h' },
  { value: 90, label: '1h30m' },
] as const;

export const REMINDER_OPTIONS: { value: ReminderType; label: string }[] = [
  { value: 'at_start', label: 'Al inicio' },
  { value: '5_min', label: '5 minutos antes' },
  { value: '30_min', label: '30 minutos antes' },
  { value: '1_hour', label: '1 hora antes' },
  { value: '1_day', label: '1 día antes' },
];

export const FREQUENCY_OPTIONS = [
  { value: 'once', label: 'Una vez' },
  { value: 'daily', label: 'Diario' },
  { value: 'weekly', label: 'Semanal' },
  { value: 'monthly', label: 'Mensual' },
  { value: 'yearly', label: 'Anual' },
] as const;

export const DEFAULT_TASK_COLOR: string = TASK_COLORS[0];
export const DEFAULT_DURATION = 30;

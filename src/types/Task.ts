export interface Task {
  id: string;
  title: string;
  date: string; // ISO date (YYYY-MM-DD)
  time: string; // HH:mm format
  duration: number; // minutes (15, 30, 45, 60, 90)
  color: string; // hex color
  completed: boolean;
  frequency: TaskFrequency;
  reminders: ReminderType[];
  note?: string;
  createdAt: string; // ISO datetime
}

export type TaskFrequency = 'once' | 'daily' | 'weekly' | 'monthly' | 'yearly';

export type ReminderType =
  | 'at_start'
  | 'at_end'
  | '5_min'
  | '30_min'
  | '1_hour'
  | '1_day';

export interface TaskFormData {
  title: string;
  date: string;
  time: string;
  duration: number;
  color: string;
  frequency: TaskFrequency;
  reminders: ReminderType[];
  note: string;
}

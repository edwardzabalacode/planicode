import {
  format,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addWeeks,
  subWeeks,
  addMinutes,
  parseISO,
  isToday,
  isSameDay,
} from 'date-fns';
import { es } from 'date-fns/locale';

export function getWeekDays(date: Date): Date[] {
  const start = startOfWeek(date, { weekStartsOn: 0 }); // Sunday
  const end = endOfWeek(date, { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end });
}

export function formatDate(date: Date | string, formatStr: string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, formatStr, { locale: es });
}

export function formatFullDate(date: Date | string): string {
  return formatDate(date, "d 'de' MMMM yyyy");
}

export function formatDayName(date: Date): string {
  return format(date, 'EEE', { locale: es }).toLowerCase();
}

export function formatDayNumber(date: Date): string {
  return format(date, 'd');
}

export function getNextWeek(date: Date): Date {
  return addWeeks(date, 1);
}

export function getPreviousWeek(date: Date): Date {
  return subWeeks(date, 1);
}

export function calculateEndTime(startTime: string, durationMinutes: number): string {
  const [hours, minutes] = startTime.split(':').map(Number);
  const startDate = new Date();
  startDate.setHours(hours, minutes, 0, 0);
  const endDate = addMinutes(startDate, durationMinutes);
  return format(endDate, 'h:mm a', { locale: es });
}

export function formatTimeRange(startTime: string, durationMinutes: number): string {
  const [hours, minutes] = startTime.split(':').map(Number);
  const startDate = new Date();
  startDate.setHours(hours, minutes, 0, 0);
  const endDate = addMinutes(startDate, durationMinutes);

  const startFormatted = format(startDate, 'h:mm', { locale: es });
  const endFormatted = format(endDate, 'h:mm a', { locale: es });

  return `${startFormatted} - ${endFormatted}`;
}

export function toISODateString(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function isDateToday(date: Date | string): boolean {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return isToday(d);
}

export function areSameDay(date1: Date | string, date2: Date | string): boolean {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return isSameDay(d1, d2);
}

export function getCurrentTimeString(): string {
  return format(new Date(), 'HH:mm');
}

import { LocalNotifications } from '@capacitor/local-notifications';
import type { Task, ReminderType } from '../types/Task';
import { parseISO, subMinutes, subHours, subDays, addMinutes } from 'date-fns';

const REMINDER_OFFSETS: Record<ReminderType, (date: Date) => Date> = {
  at_start: (date) => date,
  at_end: (date) => date, // Will be calculated with duration
  '5_min': (date) => subMinutes(date, 5),
  '30_min': (date) => subMinutes(date, 30),
  '1_hour': (date) => subHours(date, 1),
  '1_day': (date) => subDays(date, 1),
};

class NotificationService {
  async requestPermissions(): Promise<boolean> {
    const result = await LocalNotifications.requestPermissions();
    return result.display === 'granted';
  }

  async checkPermissions(): Promise<boolean> {
    const result = await LocalNotifications.checkPermissions();
    return result.display === 'granted';
  }

  async scheduleTaskNotifications(task: Task): Promise<void> {
    const hasPermission = await this.checkPermissions();
    if (!hasPermission) {
      const granted = await this.requestPermissions();
      if (!granted) return;
    }

    const taskDateTime = parseISO(`${task.date}T${task.time}`);
    const notifications = [];

    for (const reminder of task.reminders) {
      let notificationTime: Date;

      if (reminder === 'at_end') {
        notificationTime = addMinutes(taskDateTime, task.duration);
      } else {
        notificationTime = REMINDER_OFFSETS[reminder](taskDateTime);
      }

      // Only schedule if notification time is in the future
      if (notificationTime > new Date()) {
        notifications.push({
          id: this.generateNotificationId(task.id, reminder),
          title: 'Planicode',
          body: this.getNotificationBody(task.title, reminder),
          schedule: { at: notificationTime },
          sound: 'default',
          smallIcon: 'ic_stat_icon_config_sample',
          iconColor: task.color,
        });
      }
    }

    if (notifications.length > 0) {
      await LocalNotifications.schedule({ notifications });
    }
  }

  async cancelTaskNotifications(taskId: string): Promise<void> {
    const pending = await LocalNotifications.getPending();
    const taskNotifications = pending.notifications.filter((n) =>
      String(n.id).startsWith(this.getTaskIdPrefix(taskId))
    );

    if (taskNotifications.length > 0) {
      await LocalNotifications.cancel({
        notifications: taskNotifications.map((n) => ({ id: n.id })),
      });
    }
  }

  async rescheduleTaskNotifications(task: Task): Promise<void> {
    await this.cancelTaskNotifications(task.id);
    if (!task.completed) {
      await this.scheduleTaskNotifications(task);
    }
  }

  private generateNotificationId(taskId: string, reminder: ReminderType): number {
    // Create a unique numeric ID from task ID and reminder type
    const hash = this.hashString(`${taskId}-${reminder}`);
    return Math.abs(hash);
  }

  private getTaskIdPrefix(taskId: string): string {
    return String(Math.abs(this.hashString(taskId)));
  }

  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    return hash;
  }

  private getNotificationBody(taskTitle: string, reminder: ReminderType): string {
    const messages: Record<ReminderType, string> = {
      at_start: `Es hora de: ${taskTitle}`,
      at_end: `Tarea finalizada: ${taskTitle}`,
      '5_min': `En 5 minutos: ${taskTitle}`,
      '30_min': `En 30 minutos: ${taskTitle}`,
      '1_hour': `En 1 hora: ${taskTitle}`,
      '1_day': `Mañana: ${taskTitle}`,
    };
    return messages[reminder];
  }
}

export const notificationService = new NotificationService();

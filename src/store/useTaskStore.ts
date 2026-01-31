import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { Task, TaskFormData } from '../types/Task';
import { toISODateString, areSameDay } from '../utils/dateUtils';
import { storageService } from '../services/storage';
import { notificationService } from '../services/notifications';

interface TaskState {
  tasks: Task[];
  selectedDate: Date;
  currentWeek: Date;
  isModalOpen: boolean;
  editingTask: Task | null;
  isLoading: boolean;

  // Actions
  loadTasks: () => Promise<void>;
  addTask: (taskData: TaskFormData) => Promise<void>;
  updateTask: (taskId: string, taskData: Partial<Task>) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  toggleTaskComplete: (taskId: string) => Promise<void>;
  setSelectedDate: (date: Date) => void;
  setCurrentWeek: (date: Date) => void;
  openModal: (task?: Task) => void;
  closeModal: () => void;

  // Selectors
  getTasksForSelectedDate: () => Task[];
  getOverdueTasks: () => Task[];
}

export const useTaskStore = create<TaskState>()(
  subscribeWithSelector((set, get) => ({
    tasks: [],
    selectedDate: new Date(),
    currentWeek: new Date(),
    isModalOpen: false,
    editingTask: null,
    isLoading: true,

    loadTasks: async () => {
      set({ isLoading: true });
      const tasks = await storageService.getTasks();
      set({ tasks, isLoading: false });
    },

    addTask: async (taskData: TaskFormData) => {
      const newTask: Task = {
        id: uuidv4(),
        title: taskData.title,
        date: taskData.date,
        time: taskData.time,
        duration: taskData.duration,
        color: taskData.color,
        frequency: taskData.frequency,
        reminders: taskData.reminders,
        note: taskData.note || undefined,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      set((state) => ({
        tasks: [...state.tasks, newTask],
      }));

      await storageService.addTask(newTask);

      // Schedule notifications
      if (newTask.reminders.length > 0) {
        await notificationService.scheduleTaskNotifications(newTask);
      }
    },

    updateTask: async (taskId: string, taskData: Partial<Task>) => {
      const oldTask = get().tasks.find((t) => t.id === taskId);

      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === taskId ? { ...task, ...taskData } : task
        ),
      }));

      await storageService.updateTask(taskId, taskData);

      // Reschedule notifications if task data changed
      if (oldTask) {
        const updatedTask = { ...oldTask, ...taskData };
        await notificationService.rescheduleTaskNotifications(updatedTask);
      }
    },

    deleteTask: async (taskId: string) => {
      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== taskId),
      }));

      await storageService.deleteTask(taskId);

      // Cancel notifications
      await notificationService.cancelTaskNotifications(taskId);
    },

    toggleTaskComplete: async (taskId: string) => {
      const task = get().tasks.find((t) => t.id === taskId);
      if (!task) return;

      const newCompleted = !task.completed;

      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === taskId ? { ...t, completed: newCompleted } : t
        ),
      }));

      await storageService.updateTask(taskId, { completed: newCompleted });

      // Cancel notifications if task is completed
      if (newCompleted) {
        await notificationService.cancelTaskNotifications(taskId);
      } else {
        // Reschedule if task is uncompleted
        await notificationService.scheduleTaskNotifications({ ...task, completed: false });
      }
    },

    setSelectedDate: (date: Date) => {
      set({ selectedDate: date });
    },

    setCurrentWeek: (date: Date) => {
      set({ currentWeek: date });
    },

    openModal: (task?: Task) => {
      set({ isModalOpen: true, editingTask: task || null });
    },

    closeModal: () => {
      set({ isModalOpen: false, editingTask: null });
    },

    getTasksForSelectedDate: () => {
      const { tasks, selectedDate } = get();
      const selectedDateStr = toISODateString(selectedDate);

      return tasks
        .filter((task) => areSameDay(task.date, selectedDateStr))
        .sort((a, b) => a.time.localeCompare(b.time));
    },

    getOverdueTasks: () => {
      const { tasks } = get();
      const now = new Date();
      const todayStr = toISODateString(now);
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

      return tasks
        .filter((task) => {
          if (task.completed) return false;
          // Task is overdue if date is before today, or if it's today but time has passed
          if (task.date < todayStr) return true;
          if (task.date === todayStr && task.time < currentTime) return true;
          return false;
        })
        .sort((a, b) => {
          // Sort by date desc, then time desc (most recent first)
          if (a.date !== b.date) return b.date.localeCompare(a.date);
          return b.time.localeCompare(a.time);
        });
    },
  }))
);

import { Storage } from '@ionic/storage';
import type { Task } from '../types/Task';

const TASKS_KEY = 'planicode_tasks';

class StorageService {
  private storage: Storage | null = null;

  async init(): Promise<void> {
    if (this.storage) return;

    const storage = new Storage();
    this.storage = await storage.create();
  }

  async getTasks(): Promise<Task[]> {
    await this.init();
    const tasks = await this.storage?.get(TASKS_KEY);
    return tasks || [];
  }

  async saveTasks(tasks: Task[]): Promise<void> {
    await this.init();
    await this.storage?.set(TASKS_KEY, tasks);
  }

  async addTask(task: Task): Promise<void> {
    const tasks = await this.getTasks();
    tasks.push(task);
    await this.saveTasks(tasks);
  }

  async updateTask(taskId: string, updates: Partial<Task>): Promise<void> {
    const tasks = await this.getTasks();
    const index = tasks.findIndex((t) => t.id === taskId);
    if (index !== -1) {
      tasks[index] = { ...tasks[index], ...updates };
      await this.saveTasks(tasks);
    }
  }

  async deleteTask(taskId: string): Promise<void> {
    const tasks = await this.getTasks();
    const filtered = tasks.filter((t) => t.id !== taskId);
    await this.saveTasks(filtered);
  }

  async clearAll(): Promise<void> {
    await this.init();
    await this.storage?.clear();
  }
}

export const storageService = new StorageService();

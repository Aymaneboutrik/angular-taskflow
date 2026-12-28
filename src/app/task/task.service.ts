import { Injectable, signal, computed } from '@angular/core';
import { TaskItem } from './task-item';

@Injectable({
  providedIn: 'root'
})

export class TaskService {

  tasks = signal<TaskItem[]>([
    {
      id: 1,
      title: 'apprendre angular',
      dueDate: '2026-11-20'
    },
    {
      id: 2,
      title: 'créer un composant',
      dueDate: '2026-11-22'
    },
    {
      id: 3,
      title: 'lire',
      dueDate: '2026-11-25'
    }
  ]);

  count = computed(() => this.tasks().length);

  addTask() {
    const newTask: TaskItem = {
      id: Date.now(),
      title: 'nouvelle tâche',
      dueDate: '2026-11-30'
    };

    this.tasks.update(items => [...items, newTask]);
  }

  clearTasks() {
    this.tasks.set([]);
  }

  completeTask(taskId: number) {
    this.tasks.update(items =>
      items.filter(task => task.id !== taskId)
    );
  }

}
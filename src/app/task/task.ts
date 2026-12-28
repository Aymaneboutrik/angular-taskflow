import { Component, signal, inject } from '@angular/core';
import { TaskCard } from './task-card/task-card';
import { Modal } from '../modal/modal';
import { TaskService } from './task.service';

@Component({
  selector: 'app-task',
  imports: [TaskCard, Modal],
  templateUrl: './task.html',
  styleUrl: './task.css'
})

export class Task {

  // Injection du service
  private taskService = inject(TaskService);

  tasks = this.taskService.tasks;

  count = this.taskService.count;

  showModal = signal(false);

  addTask() {
    this.taskService.addTask();
  }

  clearTasks() {
    this.taskService.clearTasks();
    this.closeModal();
  }

  onCompleted(taskId: number) {
    this.taskService.completeTask(taskId);
  }

  openModal() {
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
  }

}
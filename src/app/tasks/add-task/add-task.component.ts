import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../taks.service';

@Component({
  selector: 'add-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css',
})
export class AddTaskComponent {
  @Input({ required: true }) userId!: string;
  @Output() dismissDialog = new EventEmitter();
  @Output() createTask = new EventEmitter<{ title: string; summary: string; dueDate: string }>();

  taskTitle = '';
  taskSummary = '';
  taskDate = '';

  private tasksService = inject(TasksService);

  dimissDialogg() {
    this.dismissDialog.emit();
  }

  onCreate() {
    this.tasksService.createTasks(
      {
        title: this.taskTitle,
        summary: this.taskSummary,
        dueDate: this.taskDate,
      },
      this.userId
    );
    this.dismissDialog.emit();
  }
}

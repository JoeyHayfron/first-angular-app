import { Component, Input, input } from '@angular/core';
import { TaskComponent } from './task/task.component';
import { AddTaskComponent } from './add-task/add-task.component';
import { TasksService } from './taks.service';

@Component({
  selector: 'app-tasks',
  standalone: false,
  // imports: [TaskComponent, AddTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  @Input({ required: true }) userName!: string;
  @Input({ required: true }) id!: string;
  showAddTask = false;

  constructor(private tasksService: TasksService) {}

  get userTasks() {
    return this.tasksService.getUserTasks(this.id);
  }

  onAddTaskToggle() {
    this.showAddTask = !this.showAddTask;
  }

  // usrName = input.required<string>();
}

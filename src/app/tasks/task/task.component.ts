import { Component, EventEmitter, inject, input, output, Output } from '@angular/core';
import { CardComponent } from '../../shared/card/card.component';
import { TasksService } from '../taks.service';

import { DatePipe } from '@angular/common';

interface Task {}

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CardComponent, DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent {
  id = input.required<string>();
  title = input.required<string>();
  dueDate = input.required<string>();
  summary = input.required<string>();

  private tasksService = inject(TasksService);

  onCompleteTask() {
    this.tasksService.completeTask(this.id());
  }
}

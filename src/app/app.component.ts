import { Component, computed } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from './user/user.component';
import { TasksComponent } from './tasks/tasks.component';
import { DUMMY_USERS } from './dummy-users';
// import { NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class App {
  users = DUMMY_USERS;
  selectedId = '';

  // usrName = computed(() => this.users.find((usr) => usr.id === this.selectedId)?.name || '');

  get userName() {
    return this.users.find((usr) => usr.id === this.selectedId)?.name || '';
  }

  onSelectUser(id: string) {
    this.selectedId = id;
  }
}

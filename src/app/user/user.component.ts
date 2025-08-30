import { Component, Input, input, computed, Output, EventEmitter } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';
import { CardComponent } from '../shared/card/card.component';

@Component({
  selector: 'app-user',
  imports: [CardComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) name!: string;
  @Input({ required: true }) avatar!: string;
  @Input({ required: true }) selected!: boolean;
  @Output() select = new EventEmitter();
  // avatar = input.required<string>()
  // name = input.required<string>()
  // select = output<string>()
  // selectedUser = signal(DUMMY_USERS[Math.floor(Math.random() * DUMMY_USERS.length)]);
  // imagePath = computed(() => 'assets/' + this.avatar());

  get imagePath() {
    return 'assets/' + this.avatar;
  }

  onSelectUser() {
    this.select.emit(this.id);
    // this.selectedUser.set(DUMMY_USERS[Math.floor(Math.random() * DUMMY_USERS.length)]);
  }
}

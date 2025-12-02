import { Component, signal } from '@angular/core';
import { User } from '../user';
import { UserService } from '../userservice';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-user-dashboard',
  imports: [],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.scss',
})
export class UserDashboard {

  userList = signal<User[]>([]);
  loading = signal<boolean>(true);

  constructor(private userService: UserService){
    this.loadUsers();
  }
   private loadUsers() {
    const rest$ = this.userService.fetchRestUsers();
    const gql$ = this.userService.fetchGraphQLUsers();

    forkJoin([rest$, gql$]).subscribe({
      next: ([restUsers, gqlUsers]) => {
        const combined = [...restUsers, ...gqlUsers];
        this.userList.set(combined);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading users', err);
        this.userList.set([]);
        this.loading.set(false);
      }
    });
  }
}

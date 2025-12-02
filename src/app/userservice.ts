import { Injectable } from '@angular/core';
import { delay, map, Observable, of } from 'rxjs';
import { User } from './user';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private randomDelayMs() {
    return 500 + Math.floor(Math.random() * 500);
  }

  fetchRestUsers(): Observable<User[]> {
    const mock: User[] = [
      { id: 'r1', name: 'Alice REST', email: 'alice.rest@example.com', source: 'REST' },
      { id: 'r2', name: 'Bob REST', email: 'bob.rest@example.com', source: 'REST' }
    ];
    return of(mock).pipe(
      delay(this.randomDelayMs()),
      map(items => items.map(i => ({ ...i })))
    );
  }

  fetchGraphQLUsers(): Observable<User[]> {
    const mock: User[] = [
      { id: 'g1', name: 'Charlie GQL', email: 'charlie.gql@example.com', source: 'GraphQL' },
      { id: 'g2', name: 'Dana GQL', email: 'dana.gql@example.com', source: 'GraphQL' }
    ];
    return of(mock).pipe(
      delay(this.randomDelayMs()),
      map(items => items.map(i => ({ ...i })))
    );
  }
}

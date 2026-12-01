import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthSession {
  private loggedInState = signal(true);

  readonly loggedIn = this.loggedInState.asReadonly();

  login() {
    this.loggedInState.set(true);
  }

  logout() {
    this.loggedInState.set(false);
  }
}
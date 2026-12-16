import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { Authentication } from './services/authentication';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'TravlrAdmin';

  constructor(
    private authentication: Authentication,
    private router: Router
  ) {}

  isLoggedIn(): boolean {
    return !!this.authentication.getToken();
  }

  logout(): void {
    this.authentication.logout();
    this.router.navigate(['/login']);
  }
}

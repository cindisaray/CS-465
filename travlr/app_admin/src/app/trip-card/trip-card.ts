import { RouterLink } from '@angular/router';
import { Component, Input } from '@angular/core';
import { Trip } from '../data/trip';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  imports: [RouterLink],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  @Input({ required: true }) trip!: Trip;

  constructor(private authentication: Authentication) {}

  isLoggedIn(): boolean {
    return !!this.authentication.getToken();
  }
}

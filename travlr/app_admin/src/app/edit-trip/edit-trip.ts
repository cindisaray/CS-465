import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  imports: [FormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  tripCode = '';

  trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  constructor(
    private tripData: TripData,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';

    this.tripData.getTrip(this.tripCode).subscribe({
      next: (data) => {
        this.trip = data[0];
        this.trip.start = this.trip.start.substring(0, 10);
      },
      error: (err) => {
        console.error('Error retrieving trip:', err);
      }
    });
  }

  onSubmit(): void {
    this.tripData.updateTrip(this.tripCode, this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error updating trip:', err);
      }
    });
  }
}
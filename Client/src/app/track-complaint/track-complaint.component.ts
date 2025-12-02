import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-track-complaint',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './track-complaint.component.html',
  styleUrls: ['./track-complaint.component.css']
})
export class TrackComplaintComponent {
  
  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/upload-complaint']);
  }
}
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-student-logged-in',
  standalone: true,  // ✅ ADD THIS LINE
  imports: [CommonModule, RouterModule],  // ✅ ADD THIS LINE
  templateUrl: './StudentLoggedIn.component.html',
  styleUrls: ['./StudentLoggedIn.component.css']
})
export class StudentLoggedInComponent implements OnInit, OnDestroy {
  
  currentTime: Date = new Date();
  private intervalId: any;

  ngOnInit() {
    // Update time every second
    this.intervalId = setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
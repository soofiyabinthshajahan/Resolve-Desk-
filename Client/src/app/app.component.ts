import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentLoginComponent } from './student-login/student-login.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,StudentLoginComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
 
}

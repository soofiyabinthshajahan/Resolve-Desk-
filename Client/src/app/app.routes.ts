import { Routes } from '@angular/router';
import { StudentLoggedInComponent } from './StudentLoggedIn/StudentLoggedIn';
import { ComplaintFormComponent } from './complaint-form/complaint-form.component';
import { ComplaintHistoryComponent } from './complaint-history/complaint-history.component';
import { TrackComplaintComponent } from './track-complaint/track-complaint.component';

export const routes: Routes = [
  {
    path: '',
    component: StudentLoggedInComponent,  // Main layout
    children: [
      { path: '', redirectTo: 'student-logged-in', pathMatch: 'full' },
      { path: 'upload-complaint', component: ComplaintFormComponent },
      { path: 'history', component: ComplaintHistoryComponent },
      { path: 'track-complaint', component: TrackComplaintComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-complaint-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './complaint-form.component.html',
  styleUrls: ['./complaint-form.component.css']
})
export class ComplaintFormComponent implements OnInit {
  
  complaintForm!: FormGroup;
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit() {
    this.complaintForm = this.fb.group({
      complaintType: ['', Validators.required],
      concern: ['', Validators.required],
      image: [null]
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.complaintForm.patchValue({ image: file });
      console.log('File selected:', file.name);
    }
  }

  onNext() {
    if (this.complaintForm.valid) {
      const complaintData = {
        id: Date.now(),
        complaintType: this.complaintForm.value.complaintType,
        concern: this.complaintForm.value.concern,
        image: this.selectedFile ? this.selectedFile.name : null,
        submittedAt: new Date().toISOString(),
        status: 'pending'
      };

      const complaints = JSON.parse(localStorage.getItem('complaints') || '[]');
      complaints.push(complaintData);
      localStorage.setItem('complaints', JSON.stringify(complaints));

      console.log('Complaint submitted:', complaintData);
      alert('Complaint submitted successfully!');

      this.complaintForm.reset();
      this.selectedFile = null;
    } else {
      alert('Please fill in all required fields!');
    }
  }

  onCancel() {
    this.complaintForm.reset();
    this.selectedFile = null;
  }

  goToHistory() {
    this.router.navigate(['/history']);
  }

  goToTrackComplaint() {
    this.router.navigate(['/track-complaint']);
  }
}
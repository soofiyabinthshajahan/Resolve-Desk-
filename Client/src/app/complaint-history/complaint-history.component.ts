import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-complaint-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './complaint-history.component.html',
  styleUrls: ['./complaint-history.component.css']
})
export class ComplaintHistoryComponent implements OnInit {
  
  allComplaints: any[] = [];
  filteredComplaints: any[] = [];
  activeFilter: string = 'all';
  searchQuery: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadComplaints();
  }

  // Load complaints from localStorage
  loadComplaints() {
    this.allComplaints = JSON.parse(localStorage.getItem('complaints') || '[]');
    // Sort by most recent first
    this.allComplaints.sort((a, b) => 
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
    this.applyFilters();
  }

  // Apply both status filter and search
  applyFilters() {
    let filtered = [...this.allComplaints];

    // Apply status filter
    if (this.activeFilter !== 'all') {
      filtered = filtered.filter(
        complaint => complaint.status.toLowerCase() === this.activeFilter.toLowerCase()
      );
    }

    // Apply search filter
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(complaint =>
        complaint.complaintType.toLowerCase().includes(query) ||
        complaint.concern.toLowerCase().includes(query) ||
        complaint.status.toLowerCase().includes(query)
      );
    }

    this.filteredComplaints = filtered;
  }

  // Filter complaints by status
  filterComplaints(status: string) {
    this.activeFilter = status;
    this.applyFilters();
  }

  // Handle search input
  onSearchChange() {
    this.applyFilters();
  }

  // Clear search
  clearSearch() {
    this.searchQuery = '';
    this.applyFilters();
  }

  // Reset all filters
  resetFilters() {
    this.activeFilter = 'all';
    this.searchQuery = '';
    this.applyFilters();
  }

  // Get count for each status
  getCount(status: string): number {
    if (status === 'all') {
      return this.allComplaints.length;
    }
    return this.allComplaints.filter(
      complaint => complaint.status.toLowerCase() === status.toLowerCase()
    ).length;
  }

  // Get status CSS class
  getStatusClass(status: string): string {
    switch(status.toLowerCase()) {
      case 'pending': return 'status-pending';
      case 'in-progress': return 'status-progress';
      case 'resolved': return 'status-resolved';
      default: return 'status-pending';
    }
  }

  // Get status icon
  getStatusIcon(status: string): string {
    switch(status.toLowerCase()) {
      case 'pending': return '⏳';
      case 'in-progress': return '🔄';
      case 'resolved': return '✅';
      default: return '📋';
    }
  }

  // Get type emoji
  getTypeEmoji(type: string): string {
    const emojis: { [key: string]: string } = {
      'Academics': '📚',
      'Infrastructure': '🏢',
      'Hostel': '🏠',
      'Transport': '🚌',
      'Canteen': '🍽️',
      'Library': '📖',
      'Other': '📋'
    };
    return emojis[type] || '📋';
  }

  // Navigate back
  goBack() {
    this.router.navigate(['/upload-complaint']);
  }

  // View complaint details
  viewDetails(complaint: any) {
    console.log('Viewing details for complaint:', complaint);
    // TODO: Navigate to details page or open modal
    alert(`Complaint #${complaint.id}\nType: ${complaint.complaintType}\nStatus: ${complaint.status}`);
  }
}
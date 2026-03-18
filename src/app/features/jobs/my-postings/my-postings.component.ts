// src/app/features/jobs/my-postings/my-postings.component.ts

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { OnInit } from '@angular/core';

import { JobService } from '../../../core/services/job.service';

@Component({
  selector: 'app-my-postings',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-postings.component.html',
})
export class MyPostingsComponent implements OnInit {
  // Stores API errors
  errorMessage: string = '';

  // Holds list of the user's jobs
  jobs: any[] = [];

  // Inject services
  private jobService = inject(JobService);
  private router = inject(Router);

  ngOnInit(): void {
    // Load jobs created by the logged-in user
    this.errorMessage = '';

    this.jobService.getMyPostings().subscribe({
      next: (data) => {
        this.jobs = Array.isArray(data) ? data : (data?.jobs ?? data?.data ?? []);
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }

  // Navigate to a job detail page
  viewJob(id: string): void {
    this.router.navigate(['/jobs', id]);
  }

  // Navigate to a job edit page
  editJob(id: string): void {
    this.router.navigate(['/jobs', id, 'edit']);
  }
}
// src/app/features/jobs/job-list/job-list.component.ts

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { JobService } from '../../../core/services/job.service';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './job-list.component.html',
})
export class JobListComponent implements OnInit {
  category: string = '';
  status: string = 'open';
  minBudget: number | null = null;
  jobs: any[] = [];
  errorMessage: string = '';

  private jobService = inject(JobService);
  private router = inject(Router);

  ngOnInit(): void {
    this.searchJobs();
  }

searchJobs(): void {
  this.errorMessage = '';
  const filters: any = {};
  if (this.category?.trim()) {
    filters.category = this.category.trim();
  }
  if (this.status?.trim()) {
    filters.status = this.status;
  }
  // Only add min_budget when it's actually a value
  if (this.minBudget != null) {
    const num = Number(this.minBudget);
    if (!isNaN(num)) {
      filters.min_budget = num;
    }
  }
  this.jobService.searchJobs(filters).subscribe({
    next: (data) => {
      this.jobs = Array.isArray(data) ? data : (data?.jobs ?? data?.data ?? []);
    },
    error: (err) => {
      this.errorMessage = err?.error?.error || 'Something went wrong loading jobs.';
    },
  });
}

  viewDetails(id: string): void {
    this.router.navigate(['/jobs', id]);
  }
}
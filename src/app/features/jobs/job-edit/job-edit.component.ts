// src/app/features/jobs/job-edit/job-edit.component.ts

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';

import { JobService } from '../../../core/services/job.service';
import { ErrorMessageComponent } from '../../../shared/error-message/error-message.component';

@Component({
  selector: 'app-job-edit',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ErrorMessageComponent],
  templateUrl: './job-edit.component.html',
})
export class JobEditComponent implements OnInit {
  // Stores API/form errors
  errorMessage: string = '';

  // The job id from the route
  jobId: string = '';

  // Form fields (prefilled from API)
  title: string = '';
  description: string = '';
  budget: number | null = null;
  category: string = '';
  status: string = 'open';

  // Used to show loading message
  isLoading: boolean = false;

  // Inject services
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private jobService = inject(JobService);

  ngOnInit(): void {
    // Read job id from URL: /jobs/:id/edit
    this.route.params.subscribe((params) => {
      const id = params['id'];
      if (!id) {
        this.errorMessage = 'Job id is missing.';
        return;
      }

      // Store job id
      this.jobId = id;

      // Load job details so we can prefill the form
      this.loadJob();
    });
  }

  // Loads job and fills form fields
  loadJob(): void {
    this.errorMessage = '';
    this.isLoading = true;

    this.jobService.getJob(this.jobId).subscribe({
      next: (data) => {
        this.jobId = data?.id ?? this.jobId;
        this.title = data?.title ?? '';
        this.description = data?.description ?? '';
        this.budget = data?.budget ?? null;
        this.category = data?.category ?? '';
        this.status = data?.status ?? 'open';

        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
        this.isLoading = false;
      },
    });
  }

  // Called when the form is submitted
  onSubmit(): void {
    this.errorMessage = '';

    const data = {
      title: this.title,
      description: this.description,
      budget: this.budget,
      category: this.category,
      status: this.status,
    };

    this.jobService.updateJob(this.jobId, data).subscribe({
      next: () => {
        // After success, navigate back to job details
        this.router.navigate(['/jobs', this.jobId]);
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }
}
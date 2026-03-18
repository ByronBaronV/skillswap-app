// src/app/features/jobs/job-create/job-create.component.ts

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { JobService } from '../../../core/services/job.service';
import { ErrorMessageComponent } from '../../../shared/error-message/error-message.component';

@Component({
  selector: 'app-job-create',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ErrorMessageComponent],
  templateUrl: './job-create.component.html',
})
export class JobCreateComponent {
  // Stores API/form errors
  errorMessage: string = '';

  // These are the form fields
  title: string = '';
  description: string = '';
  budget: number | null = null;
  category: string = '';

  // Inject services
  private jobService = inject(JobService);
  private router = inject(Router);

  // Called when the user submits the form
  onSubmit(): void {
    this.errorMessage = '';

    // Build request body for backend
    const data = {
      title: this.title,
      description: this.description,
      budget: this.budget,
      category: this.category,
    };

    this.jobService.createJob(data).subscribe({
      next: () => {
        // After successful creation, go to my postings
        this.router.navigate(['/jobs/my-postings']);
      },
      error: (err) => {
        // Show backend error message
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }
}
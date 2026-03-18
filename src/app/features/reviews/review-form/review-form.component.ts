// src/app/features/reviews/review-form/review-form.component.ts

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';

import { JobService } from '../../../core/services/job.service';
import { ReviewService } from '../../../core/services/review.service';
import { AuthService } from '../../../core/services/auth.service';

import { ErrorMessageComponent } from '../../../shared/error-message/error-message.component';

@Component({
  selector: 'app-review-form',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ErrorMessageComponent],
  templateUrl: './review-form.component.html',
})
export class ReviewFormComponent implements OnInit {
  // Stores API/form errors
  errorMessage: string = '';

  // Stores a success message after submitting
  successMessage: string = '';

  // The job id from the route
  jobId: string = '';

  // The other participant id (target_id)
  target_id: string = '';

  // Rating submitted by user (1-5)
  rating: number | null = null;

  // Used to show loading while we load job info
  isLoading: boolean = false;

  // Inject services
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private jobService = inject(JobService);
  private reviewService = inject(ReviewService);
  private authService = inject(AuthService);

  ngOnInit(): void {
    // Read job id from URL: /jobs/:id/review
    this.route.params.subscribe((params) => {
      const id = params['id'];
      if (!id) {
        this.errorMessage = 'Job id is missing.';
        return;
      }

      this.jobId = id;
      this.loadJobAndSetTarget();
    });
  }

  // Loads job and decides who we should review (the other participant)
  loadJobAndSetTarget(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = true;

    this.jobService.getJob(this.jobId).subscribe({
      next: (data) => {
        const job = data;

        // Get logged-in user id from localStorage
        const loggedUser = this.authService.getUser();
        const loggedUserId: string | null = loggedUser?.id ?? null;

        // Try to find owner and freelancer ids (API shape may vary)
        const ownerId: string | null =
          job?.owner?.id ?? job?.owner_id ?? job?.ownerId ?? null;

        const freelancerId: string | null =
          job?.freelancer?.id ?? job?.freelancer_id ?? job?.freelancerId ?? null;

        // Decide target_id = the participant that is NOT the logged-in user
        if (loggedUserId && ownerId && freelancerId) {
          if (loggedUserId === ownerId) {
            this.target_id = freelancerId;
          } else if (loggedUserId === freelancerId) {
            this.target_id = ownerId;
          } else {
            // If we cannot match, pick freelancer if available
            this.target_id = freelancerId;
          }
        } else {
          // Fallback: if only one id exists, choose the one that exists
          this.target_id = freelancerId ?? ownerId ?? '';
        }

        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
        this.isLoading = false;
      },
    });
  }

  // Called when user submits the review form
  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.target_id) {
      this.errorMessage = 'Target user id is missing.';
      return;
    }

    if (this.rating == null) {
      this.errorMessage = 'Rating is required.';
      return;
    }

    const data = {
      target_id: this.target_id,
      rating: this.rating,
    };

    this.reviewService.submitReview(this.jobId, data).subscribe({
      next: () => {
        this.successMessage = 'Review submitted!';
        // Navigate back to job details after showing the message briefly
        setTimeout(() => {
          this.router.navigate(['/jobs', this.jobId]);
        }, 1000);
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }
}
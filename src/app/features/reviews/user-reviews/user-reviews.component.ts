// src/app/features/reviews/user-reviews/user-reviews.component.ts

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { OnInit } from '@angular/core';

import { ReviewService } from '../../../core/services/review.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-reviews',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-reviews.component.html',
})
export class UserReviewsComponent implements OnInit {
  // Stores API errors
  errorMessage: string = '';

  // Holds reviews array
  reviews: any[] = [];

  // User id from route
  userId: string = '';

  // Inject services
  private route = inject(ActivatedRoute);
  private reviewService = inject(ReviewService);

  ngOnInit(): void {
    // Read id from URL: /users/:id/reviews
    this.route.params.subscribe((params) => {
      const id = params['id'];
      if (!id) {
        this.errorMessage = 'User id is missing.';
        return;
      }

      this.userId = id;
      this.loadReviews();
    });
  }

  // Load reviews for a user
  loadReviews(): void {
    this.errorMessage = '';
    this.reviews = [];

    this.reviewService.getUserReviews(this.userId).subscribe({
      next: (data) => {
        this.reviews = Array.isArray(data) ? data : (data?.reviews ?? data?.data ?? []);
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }

  // Best-effort reviewer name
  getReviewerName(r: any): string {
    return (
      r?.reviewer?.name ??
      r?.reviewer?.username ??
      r?.reviewer_name ??
      r?.name ??
      'Anonymous'
    );
  }

  // Best-effort comment text
  getCommentText(r: any): string {
    return r?.comment ?? r?.text ?? r?.message ?? '';
  }
}
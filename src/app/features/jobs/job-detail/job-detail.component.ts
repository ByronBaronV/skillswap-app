import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { JobService } from '../../../core/services/job.service';
import { ProposalService } from '../../../core/services/proposal.service';

import { ErrorMessageComponent } from '../../../shared/error-message/error-message.component';

@Component({
  selector: 'app-job-detail',
  standalone: true,

  imports: [CommonModule, RouterModule, FormsModule, ErrorMessageComponent],

  templateUrl: './job-detail.component.html',
})
export class JobDetailComponent implements OnInit {
  // Stores errors for actions like loading, submitting proposals, accepting, etc.
  errorMessage: string = '';

  // Stores success messages for actions like accepting a proposal or completing a job
  successMessage: string = '';

  // Holds the job data returned from the API
  job: any = null;

  // Holds the proposal list returned from the API
  proposals: any[] = [];

  // Controls whether we show the proposal list section
  showProposals: boolean = false;

  // The job id from the route
  jobId: string = '';

  // Form fields shown only when the logged-in user is NOT the job owner
  price: number | null = null;
  coverLetter: string = '';

  // Inject services (Angular 17+ style)
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private authService = inject(AuthService);
  private jobService = inject(JobService);
  private proposalService = inject(ProposalService);

  ngOnInit(): void {
    // Read job id from the URL: /jobs/:id
    this.route.params.subscribe((params) => {
      const id = params['id'];
      if (!id) {
        this.errorMessage = 'Job id is missing.';
        return;
      }

      // Store the job id for later actions
      this.jobId = id;

      // Load the job details when the component starts
      this.loadJob();
    });
  }

  // Loads job details from the backend
  loadJob(): void {
    this.errorMessage = '';
    this.successMessage = '';

    this.jobService.getJob(this.jobId).subscribe({
      next: (data) => {
        // Save job data in component state
        this.job = data;

        // Clear proposals section (it will be reloaded if user clicks "View Proposals")
        this.proposals = [];
        this.showProposals = false;
      },
      error: (err) => {
        // Show API error message
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }

  // Returns the logged-in user id from localStorage (via AuthService)
  getLoggedInUserId(): string | null {
    const user = this.authService.getUser();
    return user?.id ?? null;
  }

  // Tries to read the job owner id from job data (API shape may vary)
  getJobOwnerId(): string | null {
    return (
      this.job?.owner?.id ??
      this.job?.owner_id ??
      this.job?.ownerId ??
      null
    );
  }

  // Checks if logged-in user is the owner
  isOwner(): boolean {
    const loggedId = this.getLoggedInUserId();
    const ownerId = this.getJobOwnerId();

    if (!loggedId || !ownerId) return false;
    return loggedId === ownerId;
  }

  // Reads owner name from job data (best-effort)
  getOwnerName(): string {
    return (
      this.job?.owner?.name ??
      this.job?.owner?.username ??
      this.job?.owner_name ??
      '—'
    );
  }

  // Tries to load proposals when job owner clicks "View Proposals"
  viewProposals(): void {
    this.errorMessage = '';
    this.successMessage = '';

    this.proposalService.getProposals(this.jobId).subscribe({
      next: (data) => {
        // Normalize response into an array
        const list = Array.isArray(data) ? data : (data?.proposals ?? data?.data ?? []);
        this.proposals = list;
        this.showProposals = true;
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }

  // Tries to read proposal id
  getProposalId(p: any): string {
    return p?.id ?? p?._id ?? p?.proposal_id ?? '';
  }

  // Tries to read freelancer name
  getFreelancerName(p: any): string {
    return (
      p?.freelancer?.name ??
      p?.freelancer?.username ??
      p?.freelancer_name ??
      p?.name ??
      '—'
    );
  }

  // Accept a proposal (owner action) and then reload job details
  acceptProposal(proposalId: string): void {
    this.errorMessage = '';
    this.successMessage = '';

    this.proposalService.acceptProposal(proposalId).subscribe({
      next: () => {
        this.successMessage = 'Proposal accepted!';
        // Reload job to refresh status
        this.loadJob();
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }

  // Complete the job (owner or assigned freelancer per backend rules)
  markAsCompleted(): void {
    this.errorMessage = '';
    this.successMessage = '';

    this.jobService.completeJob(this.jobId).subscribe({
      next: () => {
        this.successMessage = 'Job marked as completed!';
        this.loadJob();
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }

  // Submit a proposal (non-owner action)
  onSubmitProposal(): void {
    this.errorMessage = '';
    this.successMessage = '';

    // Basic check before calling API
    if (this.price == null || !this.coverLetter.trim()) {
      this.errorMessage = 'Price and cover letter are required.';
      return;
    }

    const data = {
      price: this.price,
      cover_letter: this.coverLetter,
      // Backend accepts cover_letter OR message (we send both to be safe)
      message: this.coverLetter,
    };

    this.proposalService.submitProposal(this.jobId, data).subscribe({
      next: () => {
        this.successMessage = 'Proposal submitted!';
        // Reload job so owner view can update, and status/proposals can change
        this.loadJob();
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }

  // Navigation helpers
  goToEdit(): void {
    this.router.navigate(['/jobs', this.jobId, 'edit']);
  }

  goToJobProposals(): void {
    // This loads proposals and shows them on the same page
    this.viewProposals();
  }

  goToLeaveReview(): void {
    this.router.navigate(['/jobs', this.jobId, 'review']);
  }
}
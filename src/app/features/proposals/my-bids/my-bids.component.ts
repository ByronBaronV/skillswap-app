// src/app/features/proposals/my-bids/my-bids.component.ts

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { OnInit } from '@angular/core';

import { ProposalService } from '../../../core/services/proposal.service';

@Component({
  selector: 'app-my-bids',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-bids.component.html',
})
export class MyBidsComponent implements OnInit {
  // Stores API errors
  errorMessage: string = '';

  // Holds the list of proposals submitted by the logged-in user
  proposals: any[] = [];

  // Inject services
  private proposalService = inject(ProposalService);
  private router = inject(Router);

  ngOnInit(): void {
    // Load proposals for the logged-in user
    this.errorMessage = '';

    this.proposalService.getMyBids().subscribe({
      next: (data) => {
        this.proposals = Array.isArray(data) ? data : (data?.proposals ?? data?.data ?? []);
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

  // Tries to read job id
  getJobId(p: any): string {
    return p?.job?.id ?? p?.job_id ?? '';
  }

  // Tries to read job title
  getJobTitle(p: any): string {
    return p?.job?.title ?? p?.job_title ?? '—';
  }

  // Withdraw a pending proposal
  withdraw(proposalId: string): void {
    this.errorMessage = '';

    this.proposalService.deleteProposal(proposalId).subscribe({
      next: () => {
        // Reload list after successful withdraw
        this.proposalService.getMyBids().subscribe({
          next: (data) => {
            this.proposals = Array.isArray(data) ? data : (data?.proposals ?? data?.data ?? []);
          },
          error: (err) => {
            this.errorMessage = err?.error?.error || 'Something went wrong';
          },
        });
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong';
      },
    });
  }

  // Navigate to job detail (optional convenience button)
  viewJob(id: string): void {
    this.router.navigate(['/jobs', id]);
  }
}
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProposalService {
  API = 'https://stingray-app-wxhhn.ondigitalocean.app';

  private http = inject(HttpClient);

  submitProposal(jobId: string, data: any): Observable<any> {
    const url = `${this.API}/jobs/${jobId}/proposals`;
    return this.http.post<any>(url, data);
  }

  getProposals(jobId: string): Observable<any> {
    const url = `${this.API}/jobs/${jobId}/proposals`;
    return this.http.get<any>(url);
  }

  acceptProposal(proposalId: string): Observable<any> {
    const url = `${this.API}/proposals/${proposalId}/accept`;
    return this.http.patch<any>(url, {});
  }

  getMyBids(): Observable<any> {
    const url = `${this.API}/proposals/my-bids`;
    return this.http.get<any>(url);
  }

  deleteProposal(proposalId: string): Observable<any> {
    const url = `${this.API}/proposals/${proposalId}`;
    return this.http.delete<any>(url);
  }
}
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class JobService {
  API = 'https://stingray-app-wxhhn.ondigitalocean.app';

  private http = inject(HttpClient);

  // This calls POST /jobs/search with filter data
  searchJobs(filters: any): Observable<any> {
    const url = `${this.API}/jobs/search`;
    return this.http.post<any>(url, filters);
  }

  // This calls POST /jobs to create a new job
  createJob(data: any): Observable<any> {
    const url = `${this.API}/jobs`;
    return this.http.post<any>(url, data);
  }

  // This calls GET /jobs/:id to get job details
  getJob(id: string): Observable<any> {
    const url = `${this.API}/jobs/${id}`;
    return this.http.get<any>(url);
  }

  // This calls PATCH /jobs/:id to update a job
  updateJob(id: string, data: any): Observable<any> {
    const url = `${this.API}/jobs/${id}`;
    return this.http.patch<any>(url, data);
  }

  // This calls GET /jobs/my-postings to get jobs created by the logged-in user
  getMyPostings(): Observable<any> {
    const url = `${this.API}/jobs/my-postings`;
    return this.http.get<any>(url);
  }

  // This calls PATCH /jobs/:id/complete to mark a job as completed
  completeJob(id: string): Observable<any> {
    const url = `${this.API}/jobs/${id}/complete`;
    return this.http.patch<any>(url, {});
  }
}
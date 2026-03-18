import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  API = 'https://stingray-app-wxhhn.ondigitalocean.app';

  private http = inject(HttpClient);

  submitReview(jobId: string, data: any): Observable<any> {
    const url = `${this.API}/jobs/${jobId}/reviews`;
    return this.http.post<any>(url, data);
  }

  getUserReviews(userId: string): Observable<any> {
    const url = `${this.API}/reviews/user/${userId}`;
    return this.http.get<any>(url);
  }
}
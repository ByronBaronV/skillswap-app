import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PlatformService {
  API = 'https://stingray-app-wxhhn.ondigitalocean.app';

  private http = inject(HttpClient);

  // This method calls GET /platform/stats to get global platform statistics
  getStats(): Observable<any> {
    const url = `${this.API}/platform/stats`;
    return this.http.get<any>(url);
  }
}
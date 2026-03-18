import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  // This is the base URL for the SkillSwap API
  API = 'https://stingray-app-wxhhn.ondigitalocean.app';

  // This creates an HttpClient instance using inject()
  private http = inject(HttpClient);

  getMe(): Observable<any> {
    const url = `${this.API}/users/me`;
    return this.http.get<any>(url);
  }

  getByUsername(username: string): Observable<any> {
    const url = `${this.API}/users/${username}`;
    return this.http.get<any>(url);
  }
}
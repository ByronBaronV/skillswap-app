import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // This is the base URL for the SkillSwap API
  API = 'https://stingray-app-wxhhn.ondigitalocean.app';

  // create a property that holds the HttpClient instance
  private http = inject(HttpClient);

  // create a property that holds the Router instance
  private router = inject(Router);

  register(data: any): Observable<any> {
    // We build the full URL using the API base and the /auth/register endpoint
    const url = `${this.API}/auth/register`;

    return this.http.post(url, data);
  }

  login(data: any): Observable<any> {
    const url = `${this.API}/auth/login`;

    return this.http.post<any>(url, data).pipe(
      tap((response) => {
        const token = response?.token;
        const user = response?.user;

        if (token) {
          localStorage.setItem('token', token);
        }

        if (user) {
          localStorage.setItem('user', JSON.stringify(user));
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');

    localStorage.removeItem('user');

    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUser(): any | null {
    const userString = localStorage.getItem('user');

    if (!userString) {
      return null;
    }

    try {
      return JSON.parse(userString);
    } catch (error) {
      return null;
    }
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    return !!token;
  }
}
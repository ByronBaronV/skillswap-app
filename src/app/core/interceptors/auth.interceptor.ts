import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Get the Router so we can redirect to /login if needed
  const router = inject(Router);

  const token = localStorage.getItem('token');

  let requestToSend = req;

  if (token) {
    requestToSend = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  return next(requestToSend).pipe(
    catchError((err: any) => {
      if (err?.status === 401) {
        router.navigate(['/login']);
      }

      return throwError(() => err);
    })
  );
};
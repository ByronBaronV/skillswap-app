import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // If the user logged in, we should have saved it as 'token'
  const token = localStorage.getItem('token');

  // If a token exists, allow the user to access the route
  if (token) {
    return true;
  }

  // If no token exists, redirect the user to the login page
  router.navigate(['/login']);

  // Block access to the route
  return false;
};
import { CanActivateFn, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from './auth/auth';

export const loginGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(Auth);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const userRole = payload.role;
        
        if (userRole === 'ADMIN') {
          router.navigate(['/dashboard']);
        } else if (userRole === 'USER') {
          router.navigate(['/user-dashboard']);
        }
      } catch (e) {
        console.error('Failed to parse token in login guard:', e);
        // Fallback to login if token is invalid, by allowing access to the login page
        return true;
      }
    }
    return false; // Block access to the login page after redirection
  }
  
  // If the user is not logged in, allow them to proceed
  return true;
};
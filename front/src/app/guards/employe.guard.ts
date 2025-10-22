import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const employeGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.token) {
    router.navigate(['login']);
    return false;
  }

  if (authService.isAdmin()) {
    return true;
  }

  router.navigate(['app-forbidden']);
  return false;
};
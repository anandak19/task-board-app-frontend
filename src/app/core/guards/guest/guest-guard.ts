import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@features/auth/services/auth/auth-service';
import { catchError, map, of } from 'rxjs';

export const guestGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isAuthenticated().pipe(
    map((res) => {
      if (res.success) {
        return router.createUrlTree(['/board']);
      }

      return true;
    }),
    catchError(() => {
      return of(true);
    })
  );
};
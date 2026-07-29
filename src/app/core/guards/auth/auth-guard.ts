import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '@features/auth/services/auth/auth-service';
import { catchError, map, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  

  return authService.isAuthenticated().pipe(
    map((res) => {
      if (res.success) {
        return true;
      }
      authService.logout();
      return false;
    }),
    catchError(() => {
      authService.logout();
      return of(false);
    })
  );
};

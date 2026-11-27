import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

export const loginAsyncGuard: CanActivateFn = (_, state) => {
  let authService = inject(AuthService);
  let router = inject(Router);
  return authService.isLoggedInAsync().then((loggedIn) => {
    if (!loggedIn) {
      return router.createUrlTree(['/login'], {
        queryParams: { returnUrl: state.url },
      });
    }
    return true;
  });
};

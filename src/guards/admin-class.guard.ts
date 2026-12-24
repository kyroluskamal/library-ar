import { inject, Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateChild,
  GuardResult,
  MaybeAsync,
  RedirectCommand,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AdminClassGuard implements CanActivateChild {
  authService = inject(AuthService);
  router = inject(Router);
  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): MaybeAsync<GuardResult> {
    if (!this.authService.isAdmin()) {
      const accessDenied = this.router.parseUrl('/access-denied');
      return new RedirectCommand(accessDenied, {
        browserUrl: state.url,
        state: { from: state.url },
      });
    }
    return true;
  }
}

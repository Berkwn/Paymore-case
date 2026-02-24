import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';


export const LogoutGuard: CanDeactivateFn<unknown> = (component, currentRoute, currentState, nextState) => {
  const authService = inject(AuthService);
  if(nextState?.url === '/login' && authService.isAuthenticated()) {
    authService.logout();

    }
    return true;
};
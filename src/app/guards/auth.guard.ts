import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { map, of } from 'rxjs';
import { environment } from '../../environments/environment';

export const authGuard = () => {
  // Skip auth in test environment
  if ((environment as any).testing) {
    return of(true);
  }

  try {
    const auth = inject(AuthService);
    const router = inject(Router);

    return auth.isAuthenticated$.pipe(
      map(isAuthenticated => {
        if (!isAuthenticated) {
          router.navigate(['/login']);
          return false;
        }
        return true;
      })
    );
  } catch {
    // Auth0 not available, allow access
    return of(true);
  }
};

import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { switchMap, catchError, of } from 'rxjs';
import { environment } from '../../environments/environment';

export const authHttpInterceptor: HttpInterceptorFn = (req, next) => {
  // Skip auth in test environment
  if ((environment as any).testing) {
    return next(req);
  }

  const authService = inject(AuthService);

  return authService.getAccessTokenSilently().pipe(
    switchMap(token => {
      const clonedRequest = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next(clonedRequest);
    }),
    catchError(() => next(req))
  );
};

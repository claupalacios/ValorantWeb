import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideAuth0 } from '@auth0/auth0-angular';
import { routes } from './app.routes';
import { authHttpInterceptor } from './services/auth-http.interceptor';
import { environment } from '../environments/environment';

const providers: any[] = [
  provideZoneChangeDetection({ eventCoalescing: true }),
  provideRouter(routes),
  provideHttpClient(), // Sin interceptor de Auth0
  provideAnimations()
];

// Auth0 desactivado temporalmente
// if (!(environment as any).testing) {
//   providers.push(
//     provideAuth0({
//       domain: environment.auth0.domain,
//       clientId: environment.auth0.clientId,
//       authorizationParams: environment.auth0.authorizationParams
//     })
//   );
// }

export const appConfig: ApplicationConfig = { providers };

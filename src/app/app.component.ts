import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { inject } from '@angular/core';
import { TranslationService, Language } from './services/translation.service';
import { ThemeService } from './services/theme.service';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  auth?: AuthService;

  constructor(
    public translationService: TranslationService,
    public themeService: ThemeService
  ) {
    try {
      this.auth = inject(AuthService);
    } catch {
      // Auth0 not available in test mode
    }
  }

  isDark = computed(() => this.themeService.currentTheme() === 'dark');

  setLanguage(lang: Language): void {
    this.translationService.setLanguage(lang);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  login(): void {
    this.auth?.loginWithRedirect();
  }

  logout(): void {
    this.auth?.logout({ logoutParams: { returnTo: window.location.origin } });
  }
}

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loading = false;
  error = '';
  window = window;

  auth?: AuthService;

  constructor(
    private router: Router
  ) {
    try {
      this.auth = inject(AuthService);
    } catch {
      // Auth0 not available in test mode
    }
  }

  ngOnInit(): void {
    if (this.auth) {
      this.auth.isAuthenticated$.subscribe(isAuth => {
        if (isAuth) {
          this.router.navigate(['/agents']);
        }
      });

      this.auth.error$.subscribe(err => {
        if (err) {
          this.error = err.message;
          this.loading = false;
        }
      });
    }
  }

  login(): void {
    this.loading = true;
    this.error = '';
    this.auth?.loginWithRedirect();
  }
}

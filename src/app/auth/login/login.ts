// src/app/auth/login/login.ts

import { Component } from '@angular/core';
import { Auth } from '../auth';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [CommonModule, FormsModule]
})
export class Login {
  user_id: string = '';
  password: string = '';
  role: string = '';
  errorMessage: string = '';

  loading: boolean = false;

  constructor(private authService: Auth, private router: Router) { }

  login() {
    this.loading = true;
    const userIdAsNumber = parseInt(this.user_id, 10);

    if (isNaN(userIdAsNumber)) {
      this.errorMessage = 'User ID must be a number.';
      this.loading = false;
      return;
    }

    this.authService
      .login(userIdAsNumber, this.password, this.role)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (token: string) => {
          localStorage.setItem('token', token);

          const payload = JSON.parse(atob(token.split('.')[1]));
          const userRole = payload.role;

          if (userRole === 'ADMIN') {
            this.router.navigate(['/dashboard']); 
          } else if (userRole === 'USER') {
            this.router.navigate(['/user-dashboard']); 
          } else {
            this.errorMessage = 'Unknown user role.';
            console.error('Unknown user role:', userRole);
          }
        },
        error: (err) => {
          this.errorMessage = 'Invalid credentials';
          console.error('Login error:', err);
        },
      });
  }
}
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
  imports:[CommonModule,FormsModule]
})
export class Login {
  user_id: string = '';
  password: string = '';
  role: string = '';
  errorMessage: string = '';

  loading: boolean = false;

  constructor(private authService: Auth, private router: Router) {}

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
        next: (token: string) => { // Changed response to token
          localStorage.setItem('token', token); // Use the response directly
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.errorMessage = 'Invalid credentials';
          console.error('Login error:', err);
        },
      });
  }
}
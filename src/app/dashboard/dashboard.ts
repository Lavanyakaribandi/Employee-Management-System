// src/app/dashboard/dashboard.ts

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  employeeName: string = '';
  isProfileMenuOpen: boolean = false;
  currentEmployeeId: number | null = null;

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        this.currentEmployeeId = parseInt(payload.sub);
        this.getEmployeeName();
      } catch (e) {
        console.error('Failed to parse token payload:', e);
      }
    }
  }

  getEmployeeName(): void {
    const token = localStorage.getItem('token');
    if (!token || !this.currentEmployeeId) {
      return;
    }
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<any>(`http://localhost:8080/users/${this.currentEmployeeId}`, { headers })
      .subscribe({
        next: (user) => {
          this.employeeName = user.username;
          this.cdr.detectChanges(); // Manually trigger change detection
        },
        error: (err) => {
          console.error('Failed to fetch username:', err);
          this.employeeName = 'Employee';
        }
      });
  }

  toggleProfileMenu(): void {
    this.isProfileMenuOpen = !this.isProfileMenuOpen;
  }

  viewProfile(): void {
    console.log('Navigating to profile...');
    this.router.navigate(['/dashboard/profile']); // Navigate to the admin profile route
    this.isProfileMenuOpen = false;
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
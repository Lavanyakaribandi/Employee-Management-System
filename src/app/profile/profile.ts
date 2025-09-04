import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [CommonModule,FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  employeeData: any;
  loading: boolean = true;
  private currentEmployeeId: number | null = null;

  constructor(private http: HttpClient, private router: Router) {
    // Extract employee ID from the JWT token (same logic as in the dashboard)
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        this.currentEmployeeId = parseInt(payload.sub);
      } catch (e) {
        console.error('Failed to parse token payload:', e);
        
      }
    } 
  }

  ngOnInit(): void {
    if (this.currentEmployeeId) {
      this.getProfileData();
    } 
    
  }

  getProfileData(): void {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<any>(`http://localhost:8080/employees/${this.currentEmployeeId}`, { headers })
      .subscribe({
        next: (data: any) => {
          this.employeeData = data;
          this.loading = false;
        },
        error: (err: any) => {
          console.error('Failed to fetch profile data:', err);
          this.loading = false;
        }
      });
  }

}

// src/app/auth/auth.ts
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private baseUrl = 'http://localhost:8080/users';

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: Object) {}

  login(user_id: number, password: string, role: string): Observable<any> {
    const loginPayload = { user_id: user_id, password: password, role: role };
    return this.http.post(`${this.baseUrl}/login`, loginPayload, { responseType: 'text' }).pipe(
      tap(token => {
        if (isPlatformBrowser(this.platformId)) {
          // Store the token in localStorage upon successful login
          localStorage.setItem('token', token);
        }
        console.log('Received and stored token:', token);
      })
    );
  }

  isLoggedIn(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      // Check if a token exists in localStorage
      const token = localStorage.getItem('token');
      // Return true if the token is not null or undefined
      return !!token;
    }
    // For server-side rendering, return false as localStorage isn't available
    return false;
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Remove the token on logout
      localStorage.removeItem('token');
    }
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('token');
    }
    return null;
  }
}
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
      tap(token => console.log('Received token:', token))
    );
  }


  isLoggedIn(): boolean {
  if (isPlatformBrowser(this.platformId)) {
    const token = localStorage.getItem('token');
    return !!token;
  }
  return false; // Return false if not in a browser environment
}

  logout(): void {
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
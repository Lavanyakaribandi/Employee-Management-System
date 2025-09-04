// src/app/services/jwt-interceptor.ts

import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class JwtInterceptor implements HttpInterceptor {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Check if the request is for the login endpoint
    if (request.url.includes('/users/login')) {
      // For the login endpoint, just pass the request without modification
      return next.handle(request);
    }
    
    if (isPlatformBrowser(this.platformId)) {
      // For all other endpoints, get the token and add the Authorization header
      const token = localStorage.getItem('token');
      
      if (token) {
        request = request.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`
          }
        });
      }
    }

    return next.handle(request);
  }
}
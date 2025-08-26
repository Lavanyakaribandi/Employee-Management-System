// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { AuthGuard } from './services/auth-guard';
import { Login } from './auth/login/login'; // Import your Login component

export const routes: Routes = [
  // Add the login route here without an AuthGuard
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then(m => m.Login),
  },

  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
    children: [
      {
        path: 'departments',
        loadComponent: () => import('./department-management/department-management').then(m => m.DepartmentManagement),
      },
      {
        path: 'departments/:id',
        loadComponent: () => import('./department-details/department-details').then(m => m.DepartmentDetailsComponent)
      },
      {
        path: '',
        redirectTo: 'departments',
        pathMatch: 'full'
      }
    ]
  },
  
  // The default route should redirect to the login page if no path is given
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  
  // The wildcard route should also redirect to the login page
  {
    path: '**',
    redirectTo: 'login'
  }
];
// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { AuthGuard } from './services/auth-guard';
import { Login } from './auth/login/login';
import { RegulationManagementComponent } from './regulation-management/regulation-management';
import { UserCommentsComponent } from './user-comments-component/user-comments-component';
import { UserDashboard } from './user-dashboard/user-dashboard';
import { loginGuard } from './login-guard';
import { Dashboard } from './dashboard/dashboard'; 
import { DepartmentManagement } from './department-management/department-management'; 

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then(m => m.Login),
    canActivate: [loginGuard]
  },
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard), // Load the Dashboard component here
    children: [
      {
        path: '',
        redirectTo: 'departments', // Redirect the root of the dashboard to the departments page
        pathMatch: 'full'
      },
      {
        path: 'departments',
        loadComponent: () => import('./department-management/department-management').then(m => m.DepartmentManagement),
      },
      {
        path: 'departments/:id',
        loadComponent: () => import('./department-details/department-details').then(m => m.DepartmentDetailsComponent)
      },
      { 
        path: 'regulations', 
        component: RegulationManagementComponent 
      },
      { 
        path: 'employees/:employeeId/comments', 
        component: UserCommentsComponent 
      },
      {
        path: 'profile', 
        loadComponent: () => import('./profile/profile').then(m => m.Profile)
      }
    ]
  },
  {
    path: 'user-dashboard',
    canActivate: [AuthGuard],
    component: UserDashboard,
    children: [
      {
        path: '',
        loadComponent: () => import('./dashboard-home/dashboard-home').then(m => m.DashboardHome),
        pathMatch: 'full'
      },
      {
        path: 'profile',
        loadComponent: () => import('./profile/profile').then(m => m.Profile)
      },
    ]
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
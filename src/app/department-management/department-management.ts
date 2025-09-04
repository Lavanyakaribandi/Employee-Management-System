// src/app/department-management/department-management.ts

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { DepartmentService } from '../services/department.service';
import { Department } from '../models/department';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-department-management',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule
  ],
  templateUrl: './department-management.html',
  styleUrls: ['./department-management.css']
})
export class DepartmentManagement implements OnInit {
  departments: Department[] = [];
  showAddDepartment = false;
  newDepartmentName = '';
  addDeptError: string | null = null;

  constructor(
    private departmentService: DepartmentService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    // We only need to call getDepartments() once on initialization
    this.getDepartments();
  }

  getDepartments(): void {
    this.departmentService.getAllDepartments().subscribe({
      next: (response: Department[]) => {
        this.departments = response;
        console.log('Departments fetched successfully:', this.departments);
        // Manually trigger change detection after data is received
        this.cdr.detectChanges(); 
      },
      error: (error: any) => {
        console.error('Error fetching departments:', error);
        this.addDeptError = 'Could not load departments.';
        this.cdr.detectChanges();
      }
    });
  }

  addDepartment(): void {
    if (!this.newDepartmentName.trim()) return;
    this.departmentService.createDepartment({ name: this.newDepartmentName.trim() }).subscribe({
      next: (dept) => {
        this.showAddDepartment = false;
        this.newDepartmentName = '';
        this.addDeptError = null;
        // Re-fetch the entire list from the server to get the updated list
        this.getDepartments();
      },
      error: (err) => {
        this.addDeptError = err?.error?.message || 'Failed to add department.';
        this.cdr.detectChanges();
      }
    });
  }

deleteDepartment(id: number | null | undefined): void {
  // A simple truthy check works for both null and undefined
  if (!id) return; 

  if (!confirm('Are you sure you want to delete this department?')) return;
  this.departmentService.deleteDepartment(id).subscribe({
    next: () => {
      this.getDepartments();
    },
    error: (err) => {
      this.addDeptError = err?.error?.message || 'Failed to delete department.';
      this.cdr.detectChanges();
    }
  });
}
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DepartmentService } from '../services/department.service';
import { Department } from '../models/department'; // Import the Department interface

@Component({
  selector: 'app-department-management',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './department-management.html',
  styleUrls: ['./department-management.css']
})
export class DepartmentManagement implements OnInit {
  departments: Department[] = [];

  constructor(private departmentService: DepartmentService) {}

  ngOnInit(): void {
    this.getDepartments();
  }

  getDepartments(): void {
    this.departmentService.getAllDepartments().subscribe({
      next: (response: Department[]) => {
        this.departments = response;
        console.log('Departments fetched successfully:', this.departments);
      },
      error: (error: any) => {
        console.error('Error fetching departments:', error);
      }
    });
  }
}
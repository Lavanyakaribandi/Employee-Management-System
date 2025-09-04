// src/app/employee-management/employee-management.ts

import { Component, EventEmitter, Input, OnInit, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators'; // Correct import for operators
import { EmployeeService } from '../services/employee.service';
import { DepartmentService } from '../services/department.service';
import { Department } from '../models/department';
import { Employee } from '../models/employee';
import { EmployeeCreationDTO } from '../models/employee-creation-dto'; // Import the DTO

@Component({
  selector: 'app-employee-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-management.html',
  styleUrl: './employee-management.css'
})
export class EmployeeManagement implements OnInit, OnChanges {
  departments: Department[] = [];
  isFormVisible: boolean = true;
  temporaryPassword: string | null = null;
  newEmployeeDetails: Employee | null = null;

  @Input() employee: Employee | null = null;
  @Input() departmentId: any;
  @Output() close = new EventEmitter<void>();
  @Output() employeeSaved = new EventEmitter<EmployeeCreationDTO | null>();

  employeeForm: Partial<Employee> = {
    firstName: '',
    lastName: '',
    email: '',
    dob: '',
    department: { id: undefined, name: '' }
  };

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService
  ) { }

  ngOnInit(): void {
    this.loadDepartments();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['employee'] || changes['departmentId']) {
      this.prepareForm();
    }
  }

  prepareForm(): void {
    if (this.employee) {
      this.employeeForm = {
        firstName: this.employee.firstName,
        lastName: this.employee.lastName,
        email: this.employee.email,
        dob: this.employee.dob,
        department: this.employee.department
      };
      this.isFormVisible = true;
      this.temporaryPassword = null; 
    this.newEmployeeDetails = null;
    } else {
      this.employeeForm = {
        firstName: '',
        lastName: '',
        email: '',
        dob: '',
        department: { id: this.departmentId, name: '' }
      };
      this.isFormVisible = true;
      this.temporaryPassword = null;
      this.newEmployeeDetails = null;
    }
  }

  loadDepartments(): void {
    this.departmentService.getAllDepartments().subscribe({
      next: (data: Department[]) => {
        this.departments = data;
        if (this.departmentId) {
          const dept = this.departments.find(d => d.id === this.departmentId);
          if (dept) {
            this.employeeForm.department = dept;
          }
        }
      },
      error: (err: any) => {
        console.error('Failed to load departments:', err);
      }
    });
  }

  saveEmployee(): void {
    const finalEmployee = {
      firstName: this.employeeForm.firstName,
      lastName: this.employeeForm.lastName,
      dob: this.employeeForm.dob,
      email: this.employeeForm.email,
      department: {
        id: this.employeeForm.department?.id
      }
    };

    if (this.employee) {
      this.employeeService.updateEmployee(this.employee.id!, finalEmployee as Employee)
        .subscribe({
          next: () => {
            alert('Employee updated successfully!');
            this.employeeSaved.emit(null);
            this.close.emit();
          },
          error: (err: any) => {
            console.error('Failed to update employee:', err);
          }
        });
    } else {
      // Logic for new employee creation
      this.employeeService.createEmployee(finalEmployee as Employee)
        .subscribe({
          next: (response: EmployeeCreationDTO) => {
            this.temporaryPassword = response.temporaryPassword;
            this.isFormVisible = false; // Hide the form after success
            alert('Employee added successfully!');
            this.employeeSaved.emit(response);
          },
          error: (err: any) => {
            console.error('Failed to add employee:', err);
          }
        });
    }
  }
}
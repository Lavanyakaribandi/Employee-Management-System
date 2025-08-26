import { Component } from '@angular/core';
import { finalize } from 'rxjs';
import { EmployeeService } from '../services/EmployeeService';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-management.html',
  styleUrl: './employee-management.css'
})
export class EmployeeManagement {

  employees: any[] = [];
  selectedEmployee: any | null = null;
  isFormVisible: boolean = false;
  
  // Form fields for adding/editing an employee
  employeeForm = {
    name: '',
    email: '',
    departmentId: null
  };

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getAllEmployees().subscribe({
      next: (data: any[]) => {
        this.employees = data;
      },
      error: (err: any) => {
        console.error('Failed to load employees:', err);
      }
    });
  }

  showAddForm(): void {
    this.selectedEmployee = null;
    this.employeeForm = { name: '', email: '', departmentId: null };
    this.isFormVisible = true;
  }

  showEditForm(employee: any): void {
    this.selectedEmployee = employee;
    this.employeeForm = { 
      name: employee.name, 
      email: employee.email, 
      departmentId: employee.departmentId 
    };
    this.isFormVisible = true;
  }

  saveEmployee(): void {
    if (this.selectedEmployee) {
      // Update existing employee
      this.employeeService.updateEmployee(this.selectedEmployee.id, this.employeeForm)
        .pipe(finalize(() => this.isFormVisible = false))
        .subscribe({
          next: () => {
            alert('Employee updated successfully!');
            this.loadEmployees();
          },
          error: (err: any) => {
            console.error('Failed to update employee:', err);
          }
        });
    } else {
      // Add a new employee
      this.employeeService.createEmployee(this.employeeForm)
        .pipe(finalize(() => this.isFormVisible = false))
        .subscribe({
          next: () => {
            alert('Employee added successfully!');
            this.loadEmployees();
          },
          error: (err: any) => {
            console.error('Failed to add employee:', err);
          }
        });
    }
  }

  deleteEmployee(employee: any): void {
    if (confirm(`Are you sure you want to delete ${employee.name}?`)) {
      this.employeeService.deleteEmployee(employee.id).subscribe({
        next: () => {
          alert('Employee deleted successfully!');
          this.loadEmployees();
        },
        error: (err: any) => {
          console.error('Failed to delete employee:', err);
        }
      });
    }
  }

}

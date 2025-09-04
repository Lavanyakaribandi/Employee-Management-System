// src/app/add-employee/add-employee.ts

import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee';
import { EmployeeCreationDTO } from '../models/employee-creation-dto';
import { Department } from '../models/department'; // Assuming you have a Department model
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.html',
  imports: [FormsModule,CommonModule],
  styleUrls: ['./add-employee.css']
})
export class AddEmployeeComponent implements OnInit {

  employee: Employee = {
      firstName: '',
      lastName: '',
      dob: '', 
      email: '',
      department: { id: null, name: '' }
  };

newEmployee: Employee | null = null;
temporaryPassword: string | null = null;

  departments: Department[] = [];

  @Output() employeeAdded = new EventEmitter<void>();

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    // You should fetch departments here
    // this.departmentService.getAllDepartments().subscribe(data => this.departments = data);
  }

  onSubmit(): void {
    this.employeeService.createEmployee(this.employee).subscribe(
      (response: EmployeeCreationDTO) => {
        this.newEmployee = response.employee;
        this.temporaryPassword = response.temporaryPassword;
        console.log('Employee registered successfully', this.newEmployee);
        this.employeeAdded.emit();
      },
      error => {
        console.error('Error registering employee', error);
      }
    );
  }

  closeModal(): void {
    // Logic to close the modal
  }
}
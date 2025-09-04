import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee';
import { Department } from '../models/department';
import { EmployeeManagement } from "../employee-management/employee-management";
import { Regulation } from '../models/regulation';
import { RegulationService } from '../services/RegulationService ';
import { RegulationManagementComponent } from '../regulation-management/regulation-management';
import { EmployeeCreationDTO } from '../models/employee-creation-dto';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-department-details',
  standalone: true,
  imports: [CommonModule, EmployeeManagement,RegulationManagementComponent,FormsModule, RouterModule],
  templateUrl: './department-details.html',
  styleUrl: './department-details.css'
})
export class DepartmentDetailsComponent implements OnInit {
  departmentId!: number;
  employees: Employee[] = [];
  errorMessage: string | null = null;
  showEmployeeModal = false;
  selectedEmployeeForEdit: Employee | null = null;
  regulations: Regulation[] = [];
  showRegulationModal = false
  temporaryPassword: string | null = null;
  newEmployeeDetails: Employee | null = null;
  
  
  constructor(
    private employeeService: EmployeeService,
     private regulationService: RegulationService, 
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.departmentId = +id;
        this.getEmployeesForDepartment();
        this.getRegulationsForDepartment(); 
      } else {
        this.errorMessage = 'Department not found or invalid ID.';
      }
    });
  }


  // Modified to handle the DTO from the child component
  handleEmployeeSaved(dto: EmployeeCreationDTO | null): void {
    if (dto) {
      this.temporaryPassword = dto.temporaryPassword;
      this.newEmployeeDetails = dto.employee;
    }
    this.getEmployeesForDepartment();
  }

  closeEmployeeModal(): void {
    this.showEmployeeModal = false;
    this.selectedEmployeeForEdit = null;
    this.temporaryPassword = null;
    this.newEmployeeDetails = null;
  }

  openAddEmployeeModal(): void {
    this.selectedEmployeeForEdit = null;
    this.showEmployeeModal = true;
  }

  openEditEmployeeModal(employee: Employee): void {
    this.selectedEmployeeForEdit = employee;
    this.showEmployeeModal = true;
  }

  deleteEmployee(employee: Employee): void {
    if (confirm(`Are you sure you want to delete ${employee.firstName} ${employee.lastName}?`)) {
      this.employeeService.deleteEmployee(employee.id!).subscribe({
        next: () => {
          alert('Employee deleted successfully!');
          this.getEmployeesForDepartment();
        },
        error: (err: any) => {
          console.error('Failed to delete employee:', err);
          this.errorMessage = 'Failed to delete employee.';
        }
      });
    }
  }


    getEmployeesForDepartment(): void {
    this.employeeService.getEmployeesByDepartmentId(this.departmentId)
      .subscribe({
        next: (data) => {
          this.employees = data;
          this.errorMessage = null;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error fetching employees:', err);
          this.employees = [];
          this.errorMessage = 'Could not load employee details.';
          this.cdr.detectChanges();
        }
      });
  }


     getRegulationsForDepartment(): void {
    this.regulationService.getRegulationsByDepartmentId(this.departmentId)
      .subscribe({
        next: (data: Regulation[]) => {
          this.regulations = data;
          this.cdr.detectChanges();
        },
        error: (err: any) => {
          console.error('Failed to load regulations:', err);
        }
      });
  }

  openAddRegulationModal(): void {
    this.showRegulationModal = true;
  }

  closeRegulationModal(): void {
    this.showRegulationModal = false;
  }
}



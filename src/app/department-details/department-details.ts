import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-department-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './department-details.html',
  styleUrls: ['./department-details.css']
})
export class DepartmentDetailsComponent implements OnInit {
  departmentId: number | null = null;
  employees: any[] = []; // Consider creating an Employee interface for type safety
  regulations: any[] = []; // Consider creating a Regulation interface for type safety

  constructor(private route: ActivatedRoute, private http: HttpClient) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      this.departmentId = id ? +id : null;
      
      if (this.departmentId) {
        this.getEmployeesForDepartment(this.departmentId);
        this.getRegulationsForDepartment(this.departmentId);
      }
    });
  }

  getEmployeesForDepartment(deptId: number): void {
    this.http.get<any[]>(`http://localhost:8080/employees/by-department/${deptId}`).subscribe({
      next: (response) => {
        this.employees = response;
        console.log('Employees for department fetched successfully:', this.employees);
      },
      error: (error) => {
        console.error('Error fetching employees:', error);
      }
    });
  }

  getRegulationsForDepartment(deptId: number): void {
    this.http.get<any[]>(`http://localhost:8080/regulations/by-department/${deptId}`).subscribe({
      next: (response) => {
        this.regulations = response;
        console.log('Regulations for department fetched successfully:', this.regulations);
      },
      error: (error) => {
        console.error('Error fetching regulations:', error);
      }
    });
  }
}
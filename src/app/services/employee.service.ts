// src/app/services/employee.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee'; // Ensure you have this import
import { EmployeeCreationDTO } from '../models/employee-creation-dto';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  // Use the correct base URL for your backend API
  private apiUrl = 'http://localhost:8080/employees';

  constructor(private http: HttpClient) { }


  getAllEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/getAllEmployees`);
  }

    createEmployee(employee: Employee): Observable<EmployeeCreationDTO> {
    return this.http.post<EmployeeCreationDTO>(`${this.apiUrl}/register`, employee);
  }


  updateEmployee(id: number, employee: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.apiUrl}/update/${id}`, employee);
  }


  deleteEmployee(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/delete/${id}`, { responseType: 'text' });
  }


  getEmployeesByDepartmentId(departmentId: number): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/by-department/${departmentId}`);
  }
}
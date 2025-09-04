// src/app/services/regulation.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Regulation } from '../models/regulation'; // Make sure to import the Regulation model

@Injectable({
  providedIn: 'root'
})
export class RegulationService {
  private apiUrl = 'http://localhost:8080/regulations';

  constructor(private http: HttpClient) { }

  getAllRegulations(): Observable<Regulation[]> {
    return this.http.get<Regulation[]>(`${this.apiUrl}/getAll`);
  }

  getAssignedRegulations(userId: number): Observable<Regulation[]> {
    return this.http.get<Regulation[]>(`${this.apiUrl}/assigned/${userId}`);
  }
  
  createRegulation(regulation: Regulation): Observable<Regulation> {
    return this.http.post<Regulation>(`${this.apiUrl}/create`, regulation);
  }
  
  getRegulationById(id: number): Observable<Regulation> {
    return this.http.get<Regulation>(`${this.apiUrl}/byId/${id}`);
  }

   checkCompliance(regulationId: number): Observable<string> {
    return this.http.put(`${this.apiUrl}/checkCompliance/${regulationId}`, {}, { responseType: 'text' });
  }
  getRegulationsByDepartmentId(departmentId: number): Observable<Regulation[]> {
    return this.http.get<Regulation[]>(`${this.apiUrl}/by-department/${departmentId}`);
  }
}
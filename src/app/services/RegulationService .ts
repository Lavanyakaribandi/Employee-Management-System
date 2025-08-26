import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegulationService {
  private apiUrl = 'http://localhost:8080/regulations';

  constructor(private http: HttpClient) { }


  getAllRegulations(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/getAll`);
  }

  

  getAssignedRegulations(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/assigned/${userId}`);
  }

 

  createRegulation(regulation: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, regulation);
  }



  getRegulationById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/byId/${id}`);
  }

 

  updateRegulation(id: number, regulation: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update/${id}`, regulation);
  }

 

  deleteRegulation(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/delete/${id}`, { responseType: 'text' });
  }

 
  
  checkCompliance(regulationId: number): Observable<string> {
    return this.http.put(`${this.apiUrl}/checkCompliance/${regulationId}`, {}, { responseType: 'text' });
  }
}
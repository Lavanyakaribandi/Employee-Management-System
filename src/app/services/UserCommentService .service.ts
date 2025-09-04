// src/app/services/user-comment.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserComment } from '../models/UserComment';

@Injectable({
  providedIn: 'root'
})
export class UserCommentService {
  private apiUrl = 'http://localhost:8080/comments';

  constructor(private http: HttpClient) { }

  addComment(comment: UserComment): Observable<UserComment> {
    return this.http.post<UserComment>(`${this.apiUrl}/add`, comment);
  }

  getCommentsByEmployee(employeeId: number): Observable<UserComment[]> {
    return this.http.get<UserComment[]>(`${this.apiUrl}/byEmployee/${employeeId}`);
  }

  getCommentsByRegulation(regulationId: number): Observable<UserComment[]> {
    return this.http.get<UserComment[]>(`${this.apiUrl}/byRegulation/${regulationId}`);
  }
}
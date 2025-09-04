import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Regulation } from '../models/regulation';
import { Router, RouterModule } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { UserComment } from '../models/UserComment';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './user-dashboard.html',
  styleUrls: ['./user-dashboard.css']
})
export class UserDashboard implements OnInit {
  // Add a myComment property to the regulations type
  regulations: (Regulation & { comments: UserComment[], showComments?: boolean, newCommentText?: string, myComment?: UserComment })[] = [];
  departmentName: string = '';
  currentEmployeeId: number | null = null;
  editingComment: UserComment | null = null;
  loading: boolean = false;
  isSubmittingComment: boolean = false;
  employeeName: string = '';
  isProfileMenuOpen: boolean = false;

  constructor(private http: HttpClient, private router: Router, private cdr: ChangeDetectorRef) {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        this.currentEmployeeId = parseInt(payload.sub);
      } catch (e) {
        console.error('Failed to parse token payload:', e);
        // this.router.navigate(['/login']);
      }
    } 
    // else {
    //   this.router.navigate(['/login']);
    // }
  }

  ngOnInit(): void {
    this.getRegulations();
    this.getEmployeeName();
  }


  getEmployeeName(): void {
    const token = localStorage.getItem('token');
    if (!token) {
      return;
    }
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    // Call the user endpoint to get the username
    this.http.get<any>(`http://localhost:8080/users/${this.currentEmployeeId}`, { headers })
      .subscribe({
        next: (user) => {
          // Display the username
          this.employeeName = user.username;
        },
        error: (err) => {
          console.error('Failed to fetch username:', err);
          this.employeeName = 'Employee';
        }
      });
  }


  toggleProfileMenu(): void {
    this.isProfileMenuOpen = !this.isProfileMenuOpen;
  }

  viewProfile(): void {
    console.log('Navigating to profile...');
    this.router.navigate(['/user-dashboard/profile']);
    this.isProfileMenuOpen = false;
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  trackByCommentId(index: number, comment: UserComment): number {
    return comment.id!;
  }

  cancelEdit(): void {
    this.editingComment = null;
    this.regulations.forEach(reg => {
      if (reg.myComment) {
        reg.newCommentText = reg.myComment.commentText;
      } else {
        reg.newCommentText = '';
      }
    });
  }

  getRegulations(): void {
    this.loading = true;
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      this.loading = false;
      return;
    }
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<Regulation[]>('http://localhost:8080/users/dashboard', { headers })
      .pipe(finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      }))
      .subscribe({
        next: (data) => {
          this.regulations = data.map(reg => ({
            ...reg,
            comments: [],
            showComments: false,
            newCommentText: ''
          }));

          if (this.regulations.length > 0) {
            this.departmentName = this.regulations[0].department.name;
          } else {
            this.departmentName = 'N/A';
          }
        },
        error: (error) => {
          console.error('Error fetching regulations:', error);
          this.regulations = [];
        }
      });
  }

  toggleComments(regulation: any): void {
    regulation.showComments = !regulation.showComments;
    if (regulation.showComments) {
      this.fetchCommentsForRegulation(regulation);
    }
  }

  fetchCommentsForRegulation(regulation: any): void {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<UserComment[]>(`http://localhost:8080/comments/byRegulation/${regulation.id}`, { headers })
      .subscribe({
        next: (comments) => {
          regulation.comments = comments.map(comment => ({
            ...comment,
            isEditable: comment.employee.id === this.currentEmployeeId
          }));

          // Check if the current user has already commented on this regulation
          const myComment = regulation.comments.find((comment: UserComment) => comment.employee.id === this.currentEmployeeId);
          regulation.myComment = myComment;
          if (myComment) {
            regulation.newCommentText = myComment.commentText;
          } else {
            regulation.newCommentText = '';
          }

          this.cdr.detectChanges();
        },
        error: (error) => console.error('Error fetching comments:', error)
      });
  }



  saveComment(regulationId: number): void {
    const regulation = this.regulations.find(r => r.id === regulationId);
    if (!regulation) {
      console.error('Regulation object not found. Cannot save comment.');
      return;
    }

    if (!regulation.newCommentText || !regulation.newCommentText.trim()) {
      return;
    }

    this.isSubmittingComment = true;
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    const payload = {
      commentText: regulation.newCommentText,
      commentDate: new Date().toISOString().slice(0, 10),
      regulation: { id: regulationId },
      employee: { id: this.currentEmployeeId }
    };

    if (regulation.myComment) {
      this.http.put<UserComment>(`http://localhost:8080/comments/update/${regulation.myComment.id}`, payload, { headers })
        .pipe(finalize(() => this.isSubmittingComment = false))
        .subscribe({
          next: (updatedComment) => {
            const targetRegulation = this.regulations.find(r => r.id === updatedComment.regulation.id);
            if (targetRegulation) {
              const commentIndex = targetRegulation.comments.findIndex(c => c.id === updatedComment.id);
              if (commentIndex > -1) {
                targetRegulation.comments[commentIndex] = {
                  ...updatedComment,
                  isEditable: updatedComment.employee?.id === this.currentEmployeeId
                };
              }
            }
            this.editingComment = null;
            regulation.newCommentText = updatedComment.commentText;
            setTimeout(() => this.isSubmittingComment = false, 0);
            this.cdr.detectChanges();
          },
          error: (err) => console.error('Failed to update comment:', err)
        });
    } else {
      this.http.post<UserComment>('http://localhost:8080/comments/add', payload, { headers })
        .pipe(finalize(() => this.isSubmittingComment = false))
        .subscribe({
          next: (savedComment) => {
            let newComment = {
              ...savedComment,
              isEditable: savedComment.employee?.id === this.currentEmployeeId
            };

            const targetRegulation = this.regulations.find(r => r.id === regulationId);
            if (targetRegulation) {
              targetRegulation.comments.push(newComment);
              targetRegulation.myComment = newComment;
            }

            regulation.newCommentText = newComment.commentText;
            setTimeout(() => this.isSubmittingComment = false, 0);
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('Failed to save comment:', err);
            setTimeout(() => this.isSubmittingComment = false, 0);
          }

        });
    }
  }


  editComment(comment: UserComment, regulation: any): void {
    if (regulation) {
      this.editingComment = comment;
      regulation.newCommentText = comment.commentText;
    }
  }
}
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // Optional, but good practice
import { RouterModule, RouterOutlet } from '@angular/router'; // <-- Import the module here

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
   imports: [CommonModule, RouterOutlet, RouterModule],
  template: `
    <router-outlet></router-outlet>
  `,
  styleUrl: './app.css'
})
export class AppComponent {
//   protected readonly title = signal('ems-frontend');
}



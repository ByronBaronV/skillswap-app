import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { UserService } from '../../../core/services/user.service';
import { AuthService } from '../../../core/services/auth.service';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-my-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-profile.component.html',
})
export class MyProfileComponent implements OnInit {
  // This object will hold the user data returned from the API
  user: any = null;

  errorMessage: string = '';

  private userService = inject(UserService);

  private authService = inject(AuthService);

  private router = inject(Router);

  ngOnInit(): void {
    this.userService.getMe().subscribe({
      next: (data) => {
        this.user = data;
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || 'Something went wrong loading your profile.';
      },
    });
  }

  logout(): void {
    this.authService.logout();
  }

  getSkillsDisplay(skills: any): string {
    if (!skills || !Array.isArray(skills)) return '';
    return skills.join(', ');
  }
}
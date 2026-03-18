import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-public-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './public-profile.component.html',
})
export class PublicProfileComponent {
  user: any = null;

  errorMessage: string = '';

  private route = inject(ActivatedRoute);

  private userService = inject(UserService);

  private router = inject(Router);

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const username = params['username'];
      if (!username) return;

      this.userService.getByUsername(username).subscribe({
        next: (data) => {
          this.user = data;
        },
        error: (err) => {
          this.errorMessage = err?.error?.error || 'User not found.';
        },
      });
    });
  }

  viewReviews(): void {
    if (!this.user?.id) return;
    this.router.navigate(['/users', this.user.id, 'reviews']);
  }

  getSkillsDisplay(skills: any): string {
    if (!skills || !Array.isArray(skills)) return '';
    return skills.join(', ');
  }
}
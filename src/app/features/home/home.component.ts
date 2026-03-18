import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { PlatformService } from '../../core/services/platform.service';
import { AuthService } from '../../core/services/auth.service';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  stats = {
    total_users: 0,
    active_jobs: 0,
    total_value_moved: 0,
  };

  errorMessage: string = '';

  private platformService = inject(PlatformService);

  private authService = inject(AuthService);

  private router = inject(Router);

  ngOnInit(): void {
    this.platformService.getStats().subscribe({
      next: (data) => {
        this.stats.total_users = data?.total_users ?? 0;
        this.stats.active_jobs = data?.active_jobs ?? 0;
        this.stats.total_value_moved = data?.total_value_moved ?? 0;
      },
      // This function runs if the API call fails with an error
      error: (err) => {
        // We store a readable error message so we can show it in the template
        this.errorMessage = err?.error?.error || 'Something went wrong while loading stats.';
      },
    });
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  // This method navigates to /jobs when the "Browse Jobs" button is clicked
  goToJobs(): void {
    this.router.navigate(['/jobs']);
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}